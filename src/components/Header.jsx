import React from 'react';
import logo from '../assets/images/logo.png.png';

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        <a href="#" className="navbar-brand">
          <img src={logo} alt="Logo" height="70" />
        </a>
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarExpand">Menu</button>
        <div className="collapse navbar-collapse" id="navbarExpand">
          <div className="navbar-nav">
            <a href="#" className="nav-link text-white">Home</a>
            <a href="#" className="nav-link text-white">Blog</a>
            <a href="#" className="nav-link text-white">Contact Us</a>
            <a href="#" className="nav-link text-white">Services</a>
          </div>
        </div>
      </div>
    </nav>
  );
}
