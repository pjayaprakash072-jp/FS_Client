import { useEffect, useState } from 'react';
import OrderStatus from './../../components/OrderStatus/OrderStatus';
import { Link, useParams } from 'react-router-dom';
import orderService from '../../services/orderService';
import { getErrorMessage } from '../../utils/api';
import Loader from '../../components/Common/Loader';
import socket from './../../services/socket';
const TrackOrder = () => {
    const {orderId} = useParams();
    const [order,setOrder] = useState(null);
    const [error,setError] = useState("");
    const [busy,setBusy] = useState(true);
    useEffect(
        ()=>{
            (async()=>{
                try {
                    const response = await orderService.getOne(orderId);
                    console.log("order Details:",response);
                    const currentOrder = response.order
                    setOrder(currentOrder)
                    if(!socket.connected) {
                        socket.connect();
                    }
                    socket.emit("join-order",orderId);
                    socket.on("order-status-updated",(data)=>{
                        console.log(data)
                        if(String(data.orderId )=== String(orderId)){
                            setOrder(
                                (prev)=>(
                                    {
                                        ...prev,
                                        orderStatus:data.orderStatus
                                        //paymentStatus:data.paymentStatus
                                    }
                                )
                            )
                        }
                    })
                } catch (error) {
                    setError(getErrorMessage(error));
                }finally{
                    setBusy(false);
                }
            })()
            return ()=>{
                socket.off("order-status-updated");
                socket.emit("leave-order",orderId)
                socket.disconnect();
            }
        },[orderId]
    )
    if(busy) return <Loader label='Tracking the order'/>
  return (
<section className="section">
    <div className="section-heading">
        <div>
            <p className="section-eyebrow">LIVE ORDER TRACKING</p>
            <h1 className="section-title">Track Your Order</h1>
            <p className="section-description">
                Order #{String(orderId).slice(-8)}
            </p>
        </div>
    </div>

    {error && <div className="error">{error}</div>}

    {order && (
        <div className="order-tracking-layout">

            {/* LEFT SIDE - ORDER DETAILS */}
            <div className="order-details">

                <div className="tracking-card">
                    <div>
                        <p className="section-eyebrow">ORDER INFORMATION</p>
                        <h2>{order.outlet?.name || "Outlet"}</h2>
                        <p>
                            Placed on{" "}
                            {new Date(order.createdAt).toLocaleString("en-IN")}
                        </p>
                    </div>

                    <div>
                        <span>Order Status</span>
                        <strong>{order.orderStatus}</strong>
                    </div>
                </div>

                {/* ORDERED ITEMS */}
                <div className="tracking-card">
                    <h2>Ordered Items</h2>

                    <div className="order-items">
                        {order.items?.map((item) => (
                            <div className="order-item" key={item._id}>
                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div>
                                    <h3>{item.name}</h3>
                                    <p>Quantity: {item.quantity}</p>
                                </div>

                                <strong>
                                    ₹{(item.price * item.quantity).toFixed(2)}
                                </strong>
                            </div>
                        ))}
                    </div>
                </div>

                {/* DELIVERY ADDRESS */}
                <div className="tracking-card">
                    <h2>Delivery Address</h2>
                    <p>{order.deliveryAddress}</p>
                </div>

                {/* PAYMENT INFORMATION */}
                <div className="tracking-card">
                    <h2>Payment Information</h2>

                    <div>
                        <span>Payment Method</span>
                        <strong>{order.paymentMethod}</strong>
                    </div>

                    <div>
                        <span>Payment Status</span>
                        <strong>{order.paymentStatus}</strong>
                    </div>
                </div>

            </div>

            {/* RIGHT SIDE - TRACKING AND BILL */}
            <aside className="order-tracking-sidebar">

                <div className="tracking-card">
                    <p className="section-eyebrow">LIVE STATUS</p>
                    <h2>Track Your Order</h2>

                    <OrderStatus status={order.orderStatus} />

                    <p>
                        Your order is currently {order.orderStatus}.
                    </p>
                </div>

                <div className="summary">
                    <h2>Bill Details</h2>

                    <div>
                        <span>Subtotal</span>
                        <b>₹{order.subTotal?.toFixed(2)}</b>
                    </div>

                    <div>
                        <span>Delivery Fee</span>
                        <b>₹{order.deliveryFee?.toFixed(2)}</b>
                    </div>

                    <div>
                        <span>Discount</span>
                        <b>₹{order.discount?.toFixed(2)}</b>
                    </div>

                    <div>
                        <span>Total Amount</span>
                        <b>₹{order.totalAmount?.toFixed(2)}</b>
                    </div>
                </div>

                <Link to="/orders" className="button primary full">
                    Order History
                </Link>

            </aside>

        </div>
    )}
</section>
  )
}

export default TrackOrder