
import { ShoppingBag,ArrowRight,UtensilsCrossed } from 'lucide-react';
import SearchBar from './../../components/Common/SearchBar';
import OutletList from '../Outlet/OutletList';
import { Link } from 'react-router-dom';
import { useState } from 'react';
const Dashboard = () => {
  const [search,setSearch] = useState("");
  return (
    <div className='section'>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">FoodStack Delivery</span>
          <h1>Your favorite food,
            <br />
            <span>delivered</span>
          </h1>
          <p>
            Discover Outlets, explore menus, and get delicious meals delivered to your door.
          </p>
          <div className="hero-search">
            <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search Outlets"
            />
            <Link to={`/outlets${search? `?search=${encodeURIComponent(search)}`:""}`} >Search</Link>
          </div>
          <div className="hero-actions">
            <Link className="button primary" to="/outlets">
            Explore more<ArrowRight/>
            </Link>
            <Link className="button primary" to="/cart">
            Explore Cart<ShoppingBag/>
            </Link>
            
          </div>
        </div>
        <div className="hero-art">
          <UtensilsCrossed className='art-symbol' size={100}/>
          <span>🍕</span>
          <span>🍔</span>
          <span>🥗</span>
        </div>
      </section>
      <section className="home-outlets">
        <header className="section-header">
          <div>
            <p className="section-eyebrow">Discover</p>
            <div className="section-link">
              <h2 className='section-title'> Popular Outlets</h2>
              <Link className='view-link' to="/outlets">View all<ArrowRight/></Link>
            </div>
          </div>
        </header>
        <OutletList compact/>
      </section>
    </div>
  )
}

export default Dashboard