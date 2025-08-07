import './Navbar.css';
import { NavLink, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className='nav' style={{ backgroundColor: isHomePage ? 'transparent' : '#0d0d0d' }}>
      <div className='nav-logo'>Ev-olution</div>
      <ul className="nav-menu">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/explore">Explore</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li className="nav-contact"><NavLink to="/contact">Contact</NavLink></li>
      </ul>
    </div>
  );
};

export default Navbar;
