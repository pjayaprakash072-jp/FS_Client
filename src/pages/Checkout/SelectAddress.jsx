import { useEffect, useState } from "react"
import addressService from "../../services/addressService";
import { getErrorMessage } from "../../utils/api";
import Loader from "../../components/Common/Loader";
import AddressCard from "../../components/Card/AddressCard";
import EmptyState from "../../components/Common/EmptyState";
import { Link } from "react-router-dom";

const SelectAdderss = () => {
    const [addresses,setAddresses] = useState([]);
    const [busy,setbusy] = useState(true);
    const [error,setError] = useState("");
    useEffect(
        ()=>{
            (async()=>{
                try {
                    const respose = await addressService.getall();
                    setAddresses(respose.addresses);
                } catch (error) {
                    setError(getErrorMessage(error))
                }finally{
                    setbusy(false)
                }
            })()
        },[]
    )
if(busy) return <Loader label="Loading Addresses"/>
  return (
    <section className="section">
        <div className="section-heading">
            <div>
                <p className="section-eyebrow">DELIVERY</p>
                <h1 className="section-title">Select Delivery Address</h1>
                <p className="section-description">
                    Choose where you would like your order to be delivered.
                </p>
            </div>
        </div>

        {error && <div className="error">{error}</div>}

        {
            addresses.length ? (
                <div className="address-list">
                    {
                        addresses.map(
                            (a) => (
                                <AddressCard key={a._id} a={a} select />
                            )
                        )
                    }
                </div>
            ) : (
                <EmptyState
                    title="No Saved Addresses"
                    text="Add an address from your profile before placing an order."
                />
            )
        }

        <div className="empty-actions">
            <Link className="primary-btn" to="/profile/addaddress">
                Add Address
            </Link>
        </div>
    </section>
  )
}

export default SelectAdderss