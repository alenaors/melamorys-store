import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import cartIcon from "../photo/icon-cart.png"
import { getTotalQuantity } from "../redux/cartSlice";
import { useSelector } from "react-redux";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };
  const totalQuantity = useSelector(getTotalQuantity);
  
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <nav className="navbar">
       
      {/* Левая часть — логотип */}
      <div className="logo-container">
        
        <p className="logoName">Melamori’s Corner</p>
      </div>

      {/* Правая часть — ссылки и бургер */}
      <div className="links-container">
        <div ref={menuRef} className={`nav-links ${isOpen ? "open" : ""}`}>
          <Link to="/" onClick={() => setIsOpen(false)} className="shiftDown">Home</Link>
          <Link to="/shop" onClick={() => setIsOpen(false)} className="shiftDown">Shop</Link>
          <Link to="/contacts" onClick={() => setIsOpen(false)} className="shiftDown">Contacts</Link>
          <Link to="/cart" onClick={() => setIsOpen(false)}><img className="cartLink" src={cartIcon} alt="Cart" /> {totalQuantity > 0 && (
              <span className="cart-counter">{totalQuantity}</span>
            )} </Link>
        </div>

        <button className="burger" onClick={toggleMenu}>
          ☰
        </button>
      </div>
      
    </nav>
  );
};

export default Navbar;
