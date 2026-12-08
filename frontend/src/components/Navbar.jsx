import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <Link className="navbar-brand" to="/">Live Reviews</Link>
    </header>
  );
}

export default Navbar;
