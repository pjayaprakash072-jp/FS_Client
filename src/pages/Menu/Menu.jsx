import { useEffect, useState } from "react";
import {  useSearchParams } from "react-router-dom"
import menuItemService from "../../services/menuItemService";
import { getErrorMessage } from "../../utils/api";
import Loader from "../../components/Common/Loader"
import MenuItemCard from "../../components/Card/MenuItemCard";
import EmptyState from "../../components/Common/EmptyState";
import {toast} from "sonner"
const Menu = () => {
    const [params] = useSearchParams();
    const outletId = params.get("outlet")
    const [items,setItems] = useState([]);
    const [busy,setBusy] = useState(true);
    useEffect(
        ()=>{
            (async ()=>{
                try {
                    const response = outletId?  await menuItemService.byOutlet(outletId): await menuItemService.getAll();
                    console.log(response)
                    setItems(response.menuItems)
                } catch (error) {
                    toast.error(getErrorMessage(error));
                }finally{
                    setBusy(false)
                }
            })();
        },[outletId]
    )

    if(busy) return <Loader label = "Loading Menu"/>
  return (
<section className="section">
    <div className="section-heading">
        <div>
            <p className="section-eyebrow">EXPLORE MENU</p>
            <h1 className="section-title">What Would You Like?</h1>
            <p className="section-description">
                Explore our delicious menu and find something you love.
            </p>
        </div>
    </div>

    {
        items.length ? (
            <div className="menuItem-grid">
                {
                    items.map(
                        (x) => (
                            <MenuItemCard key={x._id} menuItem={x} />
                        )
                    )
                }
            </div>
        ) : (
            <EmptyState
                title="Menu is Empty"
                text="This outlet has not added any menu items yet."
            />
        )
    }
</section>
  )
}

export default Menu