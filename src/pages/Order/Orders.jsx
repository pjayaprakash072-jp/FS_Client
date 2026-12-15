import { useEffect, useState } from "react"
import orderService from './../../services/orderService';
import { getErrorMessage } from "../../utils/api";
import Loader from '../../components/Common/Loader'
import { Link } from "react-router-dom";
import EmptyState from './../../components/Common/EmptyState';
import {toast} from "sonner"

const Orders = () => {
    const [orders,setOrders] = useState([]);
    const [busy,setBusy] = useState(true);
    useEffect(
        ()=>{
            (async ()=>{
                try {
                    const response = await orderService.getall();
                    setOrders(response.orders)
                } catch (error) {
                    toast.error(getErrorMessage(error));
                }finally{
                    setBusy(false)
                }
            })();
        },[]
    )
    if(busy) return <Loader label="Loading orders"/>
  return (
<section className="section">
    <div className="section-heading">
        <div>
            <p className="section-eyebrow">ORDER HISTORY</p>
            <h1 className="section-title">Your Orders</h1>
            <p className="section-description">
                Track your orders and view your previous purchases.
            </p>
        </div>
    </div>

    {
        orders.length ? (
            <div className="order-list">
                {
                    orders.map(
                        (o) => (
                            <Link
                                className="order-card"
                                to={`/trackorder/${o._id}`}
                                key={o._id}
                            >
                                <div>
                                    <b>Order #{String(o._id).slice(-6)}</b>
                                    <p>{o.orderStatus || "placed"}</p>
                                </div>

                                <strong>₹{o.totalAmount.toFixed(2)}</strong>
                            </Link>
                        )
                    )
                }
            </div>
        ) : (
            <EmptyState
                title="No Orders Yet"
                text="Your orders will appear here once you place your first order."
            />
        )
    }
</section>
  )
}

export default Orders