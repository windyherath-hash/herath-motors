import { useState } from "react";
import "../styles/navbar.css";
import logo from "../assets/images/logo.jpeg";

function Navbar({cartCount}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (

    <header> 
<nav className="navbar" id="home">
   

      
<div className="logo">
    <img src={logo} alt="Herath Motors Logo" />

      <div className="logo-section">
        <h2>Herath Motors</h2>
        <p>The standard in motion.</p>
      </div>
</div>
<div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
    <ul className={`navlinks ${menuOpen ? "active" : ""}`}>
        <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#products">Products</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><div className="cart">
        <p className="logo">My Shop</p>
        
      </div></li>
      <li> <span className="cart">🛒{cartCount}</span></li>
    </ul>
    
    
</nav>

  </header>
  );
}

export default Navbar;