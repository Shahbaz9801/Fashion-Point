// src/components/Header/Header.jsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import CartIcon from './CartIcon';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
  };

  const navLinks = [
    { path: '/', text: 'Home' },
    { path: '/products', text: 'Products' },
    { path: '/wholesale', text: 'Wholesale' },
    { path: '/about', text: 'About' },
    { path: '/contact', text: 'Contact' }
  ];

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <NavLink to="/">
            <span className="logo-text">FASHION<span className="logo-point">POINT</span></span>
          </NavLink>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink 
                  to={link.path} 
                  className={({ isActive }) => isActive ? 'active' : ''}
                  onClick={closeMenu}
                >
                  {link.text}
                </NavLink>
              </li>
            ))}
            
            {user ? (
              <>
                <li className="user-menu">
                  <div className="user-dropdown">
                    <button className="user-btn">
                      <i className="fas fa-user-circle"></i>
                      <span>{user.name.split(' ')[0]}</span>
                    </button>
                    <div className="dropdown-content">
                      <NavLink to="/profile" onClick={closeMenu}>
                        <i className="fas fa-user"></i> Profile
                      </NavLink>
                      <button onClick={handleLogout} className="logout-btn">
                        <i className="fas fa-sign-out-alt"></i> Logout
                      </button>
                    </div>
                  </div>
                </li>
              </>
            ) : (
              <>
                <li>
                  <NavLink to="/login" onClick={closeMenu}>
                    <i className="fas fa-sign-in-alt"></i> Login
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/signup" onClick={closeMenu}>
                    <i className="fas fa-user-plus"></i> Signup
                  </NavLink>
                </li>
              </>
            )}
            
            <li>
              <NavLink to="/cart" onClick={closeMenu}>
                <CartIcon />
              </NavLink>
            </li>
          </ul>
        </nav>
        
        <div className="mobile-toggle" onClick={toggleMenu}>
          <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </div>
      </div>
    </header>
  );
};

export default Header;