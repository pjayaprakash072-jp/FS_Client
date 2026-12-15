import { Menu, UserCircle, ShoppingBag } from "lucide-react";
// import SearchBar from "../Common/SearchBar";
import { useAuth } from "../../context/useAuth";
import { NavLink } from "react-router-dom";
import { useCart } from "../../context/useCart";
import Modal from "../Common/Modal";
import Login from "../../pages/Auth/Login";
import Register from "../../pages/Auth/Register";
import useOpenModal from './../../context/useOpenModal';

  const userLinks = [
    {to:"/",label:"Dashboard"},
    {to:"/outlets",label:"Outlets"},
    {to:"/menu",label:"Menu Items"},
    {to:"/cart",label:"Cart"},
    // {to:"/orders",label:"Orders"}
  ]
const Navbar = ({ openSidebar,dark,setDark }) => {
  const { token } = useAuth();
  const { totalItems } = useCart();
  const {openLogin,openRegister,setOpenLogin,setOpenRegister,loginPage,registerPage} = useOpenModal();


  return (

<header className="navbar">
  <div className="navbar-body">

    {/* LEFT SECTION */}
    <div className="navbar-start">
      {token ? (
        <button className="button primary" onClick={openSidebar}>
          <Menu size={19} />
        </button>
      ) : (
        <NavLink to="/">
          <img src="/FS1.png" className="navbar-logo" alt="FoodStack" />
        </NavLink>
      )}

      <strong className="navbar-title">FoodStack</strong>
    </div>

    {/* CENTER NAVIGATION */}
    <div className="navbar-links">
      {userLinks
        .filter(({ label }) => label !== "Cart")
        .map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `navbar-link ${isActive ? "navbar-link-active" : ""}`
            }
          >
            {label}
          </NavLink>
        ))}
    </div>

    {/* RIGHT ACTIONS */}
    <div className="navbar-actions">

        {
          !token && 
            <button
              onClick={() => setDark(!dark)}
              className="button theme-toggle"
              aria-label="Toggle theme"
            >
              {dark ? "☀️" : "🌙"}
            </button>
        }

      <NavLink to="/cart" className="navbar-cart">
        <ShoppingBag size={21} />
        <span className="cart-text">Cart</span>

        {totalItems > 0 && (
          <b className="cart-count">{totalItems}</b>
        )}
      </NavLink>

      {/* AUTHENTICATION ACTIONS */}
      {token ? (
        <NavLink to="/profile" className="navbar-user">
          <UserCircle size={29} />
        </NavLink>
      ) : (
        <>
          <button className="btn btn-login" onClick={loginPage}>
            Login
          </button>

          <button className="btn btn-reg" onClick={registerPage}>
            Register
          </button>
        </>
      )}
    </div>

    {/* MOBILE NAVIGATION */}
    <div className="mobile-navbar">

      {userLinks
        .filter(({ label }) => label !== "Cart")
        .map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            {label}
          </NavLink>
        ))}
    </div>

  </div>

  {/* MODALS */}
  <Modal
    open={openLogin}
    close={() => setOpenLogin(false)}
    title="Login"
  >
    <Login openReg={registerPage} />
  </Modal>

  <Modal
    open={openRegister}
    close={() => setOpenRegister(false)}
    title="Register"
  >
    <Register openLog={loginPage} />
  </Modal>
</header>


  );
};

export default Navbar;
