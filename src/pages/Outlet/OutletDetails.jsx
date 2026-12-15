import { useEffect, useState } from "react";
import { useParams,Link} from "react-router-dom"
import outletService from "../../services/outletService";
import { getErrorMessage } from "../../utils/api";
import Loader from "../../components/Common/Loader";
import { ArrowLeft, Clock3, MapPin, Star } from "lucide-react";
import {toast} from "sonner"
import { ArrowRight } from "lucide-react";


const OutletDetails = () => {
    const {id} = useParams();
    const [outlet,setOutlet] = useState(null);
    const [busy,setBusy] = useState(true);

    useEffect(
        ()=>{
            (async()=>{
                try {
                    const response = await outletService.getOne(id);
                    setOutlet(response.outlet)
                } catch (error) {
                    toast.error(getErrorMessage(error))
                }finally{
                    setBusy(false);
                }
            })();
        },[id]
    )
    if(busy) return <Loader label="Getting outlet"/>
    const image = outlet.image?.url
  return (
<section className="section">
    <Link to="/outlets" className="back-link">
        <ArrowLeft size={17} />
        Outlets
    </Link>

    <div className="outlet-detail">
        {
            image ? (
                <img src={image} alt={outlet.name} />
            ) : (
                <div className="detail-placeholder">🍽️</div>
            )
        }

        <div>
            <div className="section-heading">
                <div>
                    <p className="section-eyebrow">EXPLORE OUTLET</p>
                    <h1 className="section-title">{outlet.name}</h1>
                    <p className="section-description">
                        {outlet.description || "Great food, freshly prepared with care."}
                    </p>
                </div>
            </div>

            <div className="detail-meta">
                <span>
                    <Star size={16} />
                    {outlet.rating || "4.2"}
                </span>

                <span>
                    <Clock3 size={16} />
                    {outlet.deliveryTime || "25-35 min"}
                </span>

                <span>
                    <MapPin size={16} />
                    {outlet.city || "Nearby"}
                </span>
            </div>

            <Link className="primary-btn" to={`/menu?outlet=${id}`}>
                Explore Menu
                <ArrowRight size={17} />
            </Link>
        </div>
    </div>
</section>
  )
}

export default OutletDetails