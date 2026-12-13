import { createContext, useCallback, useEffect, useMemo, useReducer } from "react";
import { useAuth } from './useAuth';
import cartService from "../services/cartService";

import {
    cartReducer,
    initialState
} from "./cartReducer";


export const CartContext = createContext(null);

export const CartProvider = ({children})=>{
    const {isAuthenticated} = useAuth();
    const [cartState,dispatch] = useReducer(
        cartReducer,
        initialState
    )
    const {items,Loading}= cartState;

    const formatCartItems = useCallback((cartItems=[])=>{
        return cartItems.filter((x)=>x?.item).map(
            (x)=>(
                {
                    ...x.item,
                    quantity:x.quantity
                }
            )
        )
    },[])

    const loadCart = async(cancelled)=>{


        if(!isAuthenticated){
            try{
                const guestCart = JSON.parse(localStorage.getItem("foodstack_cart") || "[]");
                if(!cancelled){
                    dispatch(
                        {
                            type:"SET_CART",
                            payload:Array.isArray(guestCart)? guestCart:[]
                        }
                    );
                }
            }catch(error){
                console.log("Failed to load gurst cart",error);
                if(!cancelled){
                    dispatch(
                        {
                            type:"SET_CART",
                            payload:[]
                        }
                    );
                }
            }
            return;
        }
        dispatch(
            {
                type:"SET_LOADING",
                payload:true
            }
        );
        try {
            const guestCart = JSON.parse(localStorage.getItem("foodstack_cart") || "[]");
            let data;
            if(Array.isArray(guestCart) && guestCart.length >0){
                data = await cartService.merge(guestCart);
                localStorage.removeItem("foodstack_cart");
            }else{
                data = await cartService.getall();
            }
            if(!cancelled){
                dispatch(
                    {
                        type:"SET_CART",
                        payload:formatCartItems(data.cartItems)
                    }
                )
            }
        } catch (error) {
            console.log("Failed to load cart",error)
            
        }finally{
            if(!cancelled){
                dispatch(
                    {
                        type:"SET_LOADING",
                        payload:false
                    }
                );
            }
        }
    };
    useEffect(
        ()=>{
            let cancelled = false;

            loadCart(cancelled);

            return ()=>{
                cancelled = true;
            }
        },[isAuthenticated,formatCartItems]
    )
    useEffect(
        ()=>{
            if(!isAuthenticated){
                localStorage.setItem("foodstack_cart",JSON.stringify(items));
            }
        },
        [items,isAuthenticated]
    )
    const addItem = useCallback(async(item)=>{

        const previousItems = items;
        dispatch(
            {
                type:"ADD_ITEM",
                payload:item
            }
        )
        if(!isAuthenticated){
            return;
        }
        try{
            const data = await cartService.add(item._id);
            dispatch(
                {
                    type:"SET_CART",
                    payload:formatCartItems(data.cartItems)
                }
            )
        }catch(error){
            dispatch(
                {
                    type:"RESTORE_CART",
                    payload:previousItems
                }
            )
            console.log("Failed to add item",
                error
            )
        }
    },[isAuthenticated,formatCartItems]
    )


    // addItem(item)
    //      ↓
    // get item's _id
    //      ↓
    // Does _id already exist in current?
    //      ↓
    //  ┌───────────────┐
    //  │               │
    // YES             NO
    //  │               │
    //  ↓               ↓
    // map()           add item
    //  │               │
    //  ↓               ↓
    // quantity + 1    quantity: 1


    const removeItem =useCallback(
        async(id)=>{
            const previousItems = items;
            dispatch(
                {
                    type:"REMOVE_ITEM",
                    payload:id
                }
            )
            if(!isAuthenticated){
                return;
            }
            try {
                const data = await cartService.remove(id);
                dispatch(
                    {
                        type:"SET_CART",
                        payload:formatCartItems(data.cartItems)
                    }
                );
            } catch (error) {
                dispatch(
                    {
                        type:"RESTORE_CART",
                        payload:previousItems
                    }
                )
                console.log(
                    "Failed to remove item",
                    error
                )
            }
        },[isAuthenticated,formatCartItems]
    )

    const updateQuantity = useCallback(
        async(id,quantity)=>{
            if(quantity <=0){
                await removeItem(id);
                return;
            } 
            const previousItems = items;
            dispatch(
                {
                    type:"UPDATE_QUANTITY",
                    payload:{id,quantity}
                }
            )
            if(!isAuthenticated){
                return;
            }
            try {
                const data = await cartService.update(id,quantity);
                dispatch(
                    {
                        type:"SET_CART",
                        payload:formatCartItems(data.cartItems)
                    }
                )
            } catch (error) {
                dispatch(
                    {
                        type:"RESTORE_CART",
                        payload:previousItems
                    }
                )
                console.log(
                    "Failed to update quality",
                    error
                    )
                }
        },[isAuthenticated,formatCartItems,removeItem]
    );

    const clearCart = useCallback(
        async()=>{
            const previousItems = items;
            if(!isAuthenticated){
                dispatch(
                    {
                        type:"CLEAR_CART"
                    }
                )
                return;
            }
            try{
                await cartService.clear();
                dispatch(
                    {
                        type:"CLEAR_CART"
                    }
                )
            }catch(error){
                dispatch(
                    {
                        type:"RESTORE_CART",
                        payload:previousItems
                    }
                )
                console.log(
                    "Failed to clear cart",
                    error
                )
            }
        },[isAuthenticated]
    )
    // TOTAL ITEMS
    const groupedItems = useMemo(
        ()=>{
            return items.reduce(
                (groups,item)=>{
                    const outletId = item.outlet &&  typeof item.outlet === "object" ? item.outlet._id : item.outlet;
                    if(!outletId){
                        return groups;
                    }
                    if(!groups[outletId]){
                        groups[outletId] = {
                            outlet: item.outlet,
                            items:[],
                            subTotal:0
                        }
                    }
                    groups[outletId].items.push(item);
                    groups[outletId].subTotal += Number(item.price)* item.quantity;
                    return groups;
                },
                {}
            )
        },[items]
    )
    const getItemsByOutlet =useCallback (
        (outletId) =>{
            return items.filter(
                (item)=>{
                    const itemOutletId = item.outlet &&  typeof item.outlet === "object" ? item.outlet._id: item.outlet;
                    return String(itemOutletId) === String(outletId)
                }
            )
        },[items]
    )
    const clearOutletcart = useCallback(
        async(outletId)=>{
            const outletItems = getItemsByOutlet(outletId);
            const previousItems = items;
            dispatch(
                {
                type:"CLEAR_OUTLET_CART",
                payload:outletId
                }
            )
            if(!isAuthenticated){
                return;
            }
            try {
                await Promise.all(
                    outletItems.map(
                        item => cartService.remove(item._id)
                    )
                )
            } catch (error) {
                
                dispatch(
                    {
                        type:"RESTORE_CART",
                        payload:previousItems
                    }
                )
                console.log("Failed to clear Outlet cart",error)
            }
        },[isAuthenticated,getItemsByOutlet]
    )

    const totalItems = useMemo(
        ()=>{

            return    items.reduce((sum,item)=>sum+item.quantity, 0)
        },[items]
    )
    const totalSubTotal = useMemo(
        ()=>{
            return items.reduce(
                (sum,item)=> sum+ Number(item.price) *Number(item.quantity),0
            )
        },[items]
    )
    const value = useMemo(
        ()=>({
            Loading,
            items,
            groupedItems,
            getItemsByOutlet,
            addItem,
            updateQuantity,
            removeItem,
            clearCart,
            clearOutletcart,
            totalItems,
            totalSubTotal
        }),
        [
            Loading,
            items,
            groupedItems,
            getItemsByOutlet,
            addItem,
            updateQuantity,
            removeItem,
            clearCart,
            clearOutletcart,
            totalItems,
            totalSubTotal
        ]
    )
    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}


