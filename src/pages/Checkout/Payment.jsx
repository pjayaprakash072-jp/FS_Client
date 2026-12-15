import { useNavigate, useSearchParams } from "react-router-dom";
import useCheckout from "../../context/useCheckout"
import { ArrowRight } from "lucide-react";
const Payment = () => {
    const navigate = useNavigate();
    const [params] =useSearchParams();
    const outletId = params.get("outletId")
    const {selectedPayment,setSelectedPayment} = useCheckout();
  return (
<section className="section">
    <div className="section-heading">
        <div>
            <p className="section-eyebrow">PAYMENT</p>
            <h1 className="section-title">Choose Payment Method</h1>
            <p className="section-description">
                Select how you would like to pay for your order.
            </p>
        </div>
    </div>

    <div className="payment-layout">
        <div className="payment-options">

            <label className={`choice-card ${
                selectedPayment.method === "COD" ? "selected" : ""
            }`}>
                <input
                    type="radio"
                    name="payment"
                    checked={selectedPayment.method === "COD"}
                    onChange={() => setSelectedPayment(prev => ({
                        ...prev,
                        method: "COD",
                        razorpayOrderId: null,
                        razorpayPaymentId: null,
                        status: "not_required"
                    }))}
                />

                <div>
                    <h3>Cash on Delivery</h3>
                    <p>Pay when your order arrives at your doorstep.</p>
                </div>
            </label>

            <label className={`choice-card ${
                selectedPayment.method === "UPI" ? "selected" : ""
            }`}>
                <input
                    type="radio"
                    name="payment"
                    checked={selectedPayment.method === "UPI"}
                    onChange={() => setSelectedPayment(prev => ({
                        ...prev,
                        method: "UPI",
                        razorpayOrderId: null,
                        razorpayPaymentId: null,
                        status: null
                    }))}
                />

                <div>
                    <h3>UPI / Online Payment</h3>
                    <p>Pay securely online using Razorpay.</p>
                </div>
            </label>

        </div>

        <div className="summary">
            <h2>Payment Summary</h2>

            <div>
                <span>Selected Method</span>
                <b>{selectedPayment.method || "Not selected"}</b>
            </div>

            <button
                className="button primary full"
                type="button"
                disabled={!selectedPayment.method}
                onClick={() => navigate(`/checkout/${outletId}`)}
            >
                Continue
                <ArrowRight />
            </button>
        </div>
    </div>
</section>
  )
}

export default Payment