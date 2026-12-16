import {  LayoutDashboard, ListOrdered, LogOut, ShoppingBag, Store, Utensils, X } from "lucide-react"
import { NavLink } from "react-router-dom"
import { useCart } from "../../context/useCart"
import { useAuth } from "../../context/useAuth"
const Sidebar = ({open,CloseSidebar,dark,setDark}) => {
  const {logout} = useAuth();
  const {totalItems} = useCart();
  const userLinks = [
    {id:"dashboard",to:"/",label:"Dashboard",icon:LayoutDashboard},
    {id:"outlets",to:"/outlets",label:"Outlets",icon:Store},
    {id:"items",to:"/menu",label:"Menu Items",icon:Utensils},
    {id:"cart",to:"/cart",label:"Cart",icon:ShoppingBag},
    {id:"orders",to:"/orders",label:"Orders",icon:ListOrdered},
  ]
  return ( // controling with css 
    <>
        <div x
          className={`sidebar-overlay ${open ? "visible":"invisible"}`} 
          onClick={CloseSidebar}
          />  
        <aside className={`sidebar ${open ? "translate-x-0" : "-translate-x-full "}`}>
            <div className="sidebar-heading">
              <NavLink
                to="/"
                className="sidebar-brand"
                onClick={CloseSidebar}
              >
                  <img src="/FS1.png" alt="FS" className="sidebar-logo"/>
                  <strong>FoodStack</strong>
              </NavLink>
              <button 
                type="button"
                className="sidebar-close" 
                onClick={CloseSidebar}
                >
                  <X size={19}/>
              </button>
            </div>
            <nav className="sidebar-links"
            >
              {
                userLinks.map(
                  ({id,to,label,icon:Icon})=>(
                    <NavLink 
                    key={id}
                    to={to}
                    className = {({isActive})=>`sidebar-link ${isActive?"sidebar-link-active":""}`}
                    onClick={CloseSidebar}
                    >
                      <Icon size={19}/>
                      <span>{label}</span>
                      {
                        id == "cart" && totalItems >0 &&(
                          <b className="sidebar-cart-count">{totalItems}</b>
                        )
                      }
                    </NavLink>
                  )
                )
              }
              <button 
              className="sidebar-link"
              onClick={()=>setDark(!dark)}
              >
                <span>{dark? "☀️":"🌙"}</span>
                <span>{dark ?"Ligit Mode":"Dark Mode"}</span>
              </button>
            </nav>
            <div className="sidebar-footer">
              <button 
                type="button"
                className="sidebar-logout"
                onClick={()=>{logout(),CloseSidebar()}}
                
              >
                <LogOut size={18}/>
                <span>Logout</span>
              </button>
            </div>
        </aside>
    </>
  )
}

export default Sidebar