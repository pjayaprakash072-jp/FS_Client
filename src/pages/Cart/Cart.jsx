
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from './../../context/useCart';
import EmptyState from '../../components/Common/EmptyState';
import CartItem from '../../components/Card/CartItem';
const Cart = () => {
    const {groupedItems} = useCart();
    if(!Object.keys(groupedItems).length){
        return (
            <div className="section">
                <div className="empty-icon">
                    <ShoppingBag/>
                </div>
                <EmptyState
                title ="Your cart is Empty"
                text="Add somethign delicious from a outlets."
                >
                    <div className='empty-actions'>
                        <Link className="button primary" to="/outlets">Browse outlet</Link>
                        <Link className="button primary" to="/menu">Browse Items</Link>
                    </div>
                </EmptyState>
            </div>
        )
    }
  return (
    <section className="section">
        <div className="section-heading">
            <div>
                <p className="section-eyebrow">YOUR ORDER</p>
                <h1 className='section-title'>Cart</h1>
                <p className="section-description">Add your favourate itmes to cart</p>
            </div>
        </div>
            {
                Object.values(groupedItems).map(
                    (group)=>{
                        const deliveryFee = group.subTotal > 0 ? 40:0;
                        const total = group.subTotal + deliveryFee;
                        const outletId = typeof group.outlet === "object"?group.outlet._id : group.outlet;
                        const outletName = typeof group.outlet === "object"? group.outlet.name : "Outlet"
                        return (
                            <div className='cart' key={outletId}>
                                <h2>{outletName}</h2>
                                <div className="cart-layout" >
                                    <div>

                                        {
                                            group.items.map(
                                                (item)=>(
                                                    <CartItem key={item._id} item={item}/>
                                                )
                                            )
                                        }
                                    </div>
                                    <div className="summary">
                                        <div>
                                            <span>SubTotal</span>
                                            <b>{group.subTotal.toFixed(2)}</b>
                                        </div>
                                        <div>
                                            <span>Delivery Fee</span>
                                            <b>₹{deliveryFee.toFixed(2)}</b>
                                        </div>
                                        <div>
                                            <span>Total</span>
                                            <b>₹{total.toFixed(2)}</b>
                                        </div>
                                        <Link className="button primary full" to={`/checkout/${outletId}`}>
                                        Proceed to Checkout
                                        <ArrowRight/>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )
                    }
                )
            }
    </section>
  )
}

export default Cart
                {/* <div>
                        {
                            items.map(
                                (x)=>(
                                    <CartItem key={x._id} item={x}/>
                                )
                            )
                        }
                    </div>
                    <aside className="summary">
                        <h2>Bill details</h2>
                        <div>
                            <span>subtotal</span>
                            <b>{subTotal.toFixed(2)}</b>
                        </div>
                        <div>
                            <span>Delivery fee</span>
                            <b>{deliveryFee.toFixed(2)}</b>
                        </div>
                        <hr />
                        <div>
                            <span className='total'>Total</span>
                            <b>{total.toFixed(2)}</b>
                        </div>
                        <button className="button primary full">
                            <Link  to="/checkout" className='link'>
                        Proceed to checkout <ArrowRight size={17}/>
                        </Link>
                        </button>
                    </aside> */}