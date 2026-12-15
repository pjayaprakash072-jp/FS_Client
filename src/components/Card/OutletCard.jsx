import { Clock3, Star } from "lucide-react"
import { Link } from "react-router-dom"

const OutletCard = ({outlet}) => {
    const id = outlet._id
  return (
    <Link className="outlet-container" to={`/outlet/${id}`}>
    {
        <div className="outlet-image">
            {
                outlet.image?.url ? (
                <img
                    src={outlet.image.url}
                    alt={outlet.name}
                />
                ) :(
                    <span>{(outlet.name || 'O').slice(0,1).toUpperCase()}</span>
                )
            }
        </div>
    }
    <div className="outlet-content">
        <div className="row-between">
            <h3>{outlet.name || "Outlet"}</h3>
            <span className="rating">
                <Star size={15} fill="currentColor"/>{outlet.rating ?? "4.2"}
            </span>
        </div>
        <p>{outlet.description || "Delicious food and quick delivery"}</p>
        <small>
            <Clock3 size={15}/> {outlet.deliveryTime ||"25-35(Default)min"}
        </small>
    </div>
    </Link>
  )
}

export default OutletCard