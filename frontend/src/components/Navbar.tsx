import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container">
        <NavLink to="/" className="navbar-brand">
          Job<span>Portal</span>
        </NavLink>
        <ul className={`navbar-links ${open ? 'open' : ''}`}>
          <li><NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink></li>
          <li><NavLink to="/jobs" onClick={() => setOpen(false)}>Find Jobs</NavLink></li>
          <li><NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink></li>
          <li><NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink></li>
          <li><NavLink to="/jobs" className="navbar-cta" onClick={() => setOpen(false)}>Post a Job</NavLink></li>
        </ul>
        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
