import { useEffect } from "react";
import { useState } from "react"
import addressService from '../../services/addressService';
import { getErrorMessage } from "../../utils/api";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import EmptyState from '../../components/Common/EmptyState';
import Loader from "../../components/Common/Loader";
import AddressCard from "../../components/Card/AddressCard";
import useCheckout from "../../context/useCheckout";
const Addresses = () => {
    const [items,setItems] = useState([]);
    const [busy,setBusy] = useState(true);
    const [error,setError] = useState("");
    const [params] = useSearchParams();
    const fromCheckout = params.get("form") === "checkout"
    const outletId = params.get("outletId")
    const {setSelectedAddress} = useCheckout();
    const navigate = useNavigate();
    useEffect(
        ()=>{
            (async()=>{
                try {
                    const response = await addressService.getall();
                    setItems(response.addresses);
                } catch (error) {
                    setError(getErrorMessage(error));
                }finally{
                    setBusy(false)
                }
            })();
        },[]
    )

    const remove = async(id)=>{
        await addressService.delete(id);
        setItems(
            (x)=> x.filter((a)=>a._id != id)
        )
    }
    if(busy) return <Loader label="Finding Saved Addresses"/>
  return (
<section className="section">
    <div className="section-heading">
        <div>
            <p className="section-eyebrow">MY ACCOUNT</p>
            <h1 className="section-title">Saved Addresses</h1>
            <p className="section-description">
                Manage your delivery addresses and choose where your orders should be delivered.
            </p>
        </div>

        {!fromCheckout && (
            <Link className="primary-btn" to="/profile/addaddress">
                Add Address
            </Link>
        )}
    </div>

    {error && <div className="error">{error}</div>}

    {
        items.length ? (
            <div className="address-list">
                {
                    items.map(
                        (a) => (
                            <AddressCard
                                key={a._id}
                                a={a}
                                select={fromCheckout}
                                selectThis={
                                    fromCheckout
                                        ? () => {
                                            setSelectedAddress(a);
                                            navigate(`/checkout/${outletId}`);
                                        }
                                        : undefined
                                }
                                remove={remove}
                            />
                        )
                    )
                }
            </div>
        ) : (
            <EmptyState
                title="No Saved Addresses"
                text="You haven't added any delivery addresses yet. Add your first address to make ordering easier."
            >
                <Link className="primary-btn" to="/profile/addaddress">
                    Add Address
                </Link>
            </EmptyState>
        )
    }
</section>
  )
}

export default Addresses