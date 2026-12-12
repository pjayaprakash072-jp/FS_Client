export const initialState = {
  items:[],
  Loading:false
}

export const cartReducer = (state,action)=>{
  
  switch(action.type){
    case "SET_CART":
      return{
        ...state,
        itmes: action.payload
      }
    case "SET_LOADING":
      return{
        ...state,
        Loading: action.payload
      }
    case "ADD_ITEM":{
      const existingItem = state.items.find(
        item => item._id == action.payload._id 
      );
      if(existingItem){
        return{
          ...state,
          items: state.items.map(
            item => item._id === action.payload._id ?
            {
              ...item,
              quantity: item.quantity+1 
            }:
            item
          )
        }
      }

      return{
        ...state,
        items:[
          ...state.items,
          {
            ...action.payload,
            quantity:1
          }
        ]
      }
    }

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter(
          item => item._id !== action.payload
        )
      }

      case "UPDATE_QUANTITY":
        return{
          ...state,
          items: state.items.map(
            item => item._id === action.payload.id ?
            {
              ...item,
              quantity: action.payload.quantity
            }:
            item
          )
        }
      case "CLEAR_CART":
        return{
          ...state,
          items:[]
        };
      case "CLEAR_OUTLET_CART":
        return{
          ...state,
          items: state.items.filter(
            item => {
              const itemOutletId = typeof item.outlet === "object" ? item.outlet?._id : item.outlet;
              return String(itemOutletId) !== String(action.payload)
            }
          )
        }
      case "ROLLBACK_ADD_ITEM":{
        const id = action.payload;
        return{
          ...state,
          items: state.items.map(
            item => item._id === id ? 
            {
              ...item,
              quantity : item.quantity -1 
            }:
            item
          ).filter(
            item => item.quantity >0
          )
        }
      }
    default:
      return state;
  }
}