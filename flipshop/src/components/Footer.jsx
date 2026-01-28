import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Footer.css";

const Footer = () => {
  const navigate = useNavigate();

  // Define categories array locally
  const categories = [
    { label: "Kilos", key: "grocery" },
    { label: "Mobiles", key: "mobiles" },
    { label: "Fashion", key: "fashion" },
    { label: "Electronics", key: "electronics" },
    { label: "Home & Furniture", key: "home" },
    { label: "Appliances", key: "appliances" },
    { label: "Beauty, Toys & More", key: "beauty" },
  ];

  const handleCategoryClick = (key) => {
    navigate(`/products?category=${key}`);
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-section">
          <h4>About Us</h4>
          <p>We provide the best products at the best prices.</p>
        </div>

        <div className="footer-section">
          <h4>Categories</h4>
          <ul>
            {categories.map((cat, idx) => (
              <li
                key={idx}
                className="clickable-category"
                onClick={() => handleCategoryClick(cat.key)}
              >
                {cat.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-section">
          <h4>Customer Service</h4>
          <ul>
            <li>Help Center</li>
            <li onClick={()=>navigate("/orders")}>Orders </li>
            <li>+91 7028990343</li>
            <li>shubhamw0343@gmail.com</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <ul className="socials">
            <li>Facebook</li>
            <li>Instagram</li>
            <li>Twitter</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p> 2026 FlipShop. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
