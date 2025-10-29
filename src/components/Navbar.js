import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <h2>🧭 MyToDo</h2>
      <div className="nav-links">
        <Link className={location.pathname === '/' ? 'active' : ''} to="/">Home</Link>
        <Link className={location.pathname === '/about' ? 'active' : ''} to="/about">About</Link>
        <Link className={location.pathname === '/settings' ? 'active' : ''} to="/settings">Settings</Link>
      </div>
    </nav>
  );
}

export default Navbar;
