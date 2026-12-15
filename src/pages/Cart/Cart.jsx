
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from './../../context/useCart';
import EmptyState from '../../components/Common/EmptyState';
import CartItem from '../../components/Card/CartItem';
const Cart = () => {
    const {groupedItems} = useCart();
    if(!Object.keys(groupedItems).length){
        return (
            <div className="section">
                <EmptyState
                title ="Your cart is Empty"
                text="Add somethign delicious from a outlets."
                emptybag
                >
                    <div className='empty-actions'>
                        <Link className="primary-btn" to="/outlets">Browse outlet</Link>
                        <Link className="primary-btn" to="/menu">Browse Items</Link>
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
            <h1 className="section-title">Your Shopping Cart</h1>
            <p className="section-description">
                Review your selected items and get ready to enjoy your favourite food.
            </p>
        </div>
    </div>

    {
        Object.values(groupedItems).map(
            (group) => {
                const deliveryFee = group.subTotal > 0 ? 40 : 0;
                const total = group.subTotal + deliveryFee;
                const outletId = typeof group.outlet === "object"
                    ? group.outlet._id
                    : group.outlet;
                const outletName = typeof group.outlet === "object"
                    ? group.outlet.name
                    : "Outlet";

                return (
                    <div className="cart" key={outletId}>
                        <div className="section-heading">
                            <div>
                                <p className="section-eyebrow">ORDER FROM</p>
                                <h2 className="section-title">{outletName}</h2>
                                <p className="section-description">
                                    Review your items from this outlet.
                                </p>
                            </div>
                        </div>

                        <div className="cart-layout">
                            <div>
                                {
                                    group.items.map(
                                        (item) => (
                                            <CartItem
                                                key={item._id}
                                                item={item}
                                            />
                                        )
                                    )
                                }
                            </div>

                            <div className="summary">
                                <h2>Bill Details</h2>

                                <div>
                                    <span>Subtotal</span>
                                    <b>₹{group.subTotal.toFixed(2)}</b>
                                </div>

                                <div>
                                    <span>Delivery Fee</span>
                                    <b>₹{deliveryFee.toFixed(2)}</b>
                                </div>

                                <div>
                                    <span>Total Amount</span>
                                    <b>₹{total.toFixed(2)}</b>
                                </div>

                                <Link
                                    className="button primary full"
                                    to={`/checkout/${outletId}`}
                                >
                                    Proceed to Checkout
                                    <ArrowRight />
                                </Link>
                            </div>
                        </div>
                    </div>
                );
            }
        )
    }
</section>
  )
}

export default Cart