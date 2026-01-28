import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CategoryBar.css";

const categories = [
  {
    label: "Kilos",
    key: "grocery",
    image:
      "https://rukminim2.flixcart.com/flap/64/64/image/29327f40e9c4d26b.png",
  },
  {
    label: "Mobiles",
    key: "mobiles",
    image:
      "https://rukminim2.flixcart.com/flap/64/64/image/22fddf3c7da4c4f4.png",
  },
  {
    label: "Fashion",
    key: "fashion",
    image:
      "https://rukminim2.flixcart.com/flap/64/64/image/0d75b34f7d8fbcb3.png",
  },
  {
    label: "Electronics",
    key: "electronics",
    image:
      "https://rukminim2.flixcart.com/flap/64/64/image/69c6589653afdb9a.png",
  },
  {
    label: "Home & Furniture",
    key: "home",
    image:
      "https://rukminim2.flixcart.com/flap/64/64/image/ab7e2b022a4587dd.jpg",
  },
  {
    label: "Appliances",
    key: "appliances",
    image:
      "https://rukminim2.flixcart.com/flap/64/64/image/0ff199d1bd27eb98.png",
  },
  {
    label: "Beauty, Toys & More",
    key: "beauty",
    image:
      "https://rukminim2.flixcart.com/flap/64/64/image/05d708653beff580.png",
  },
];

function CategoryBar() {
  const navigate = useNavigate();

  // ✅ Correct Navigation
  const handleClick = (category) => {
    navigate(`/product?category=${category}`);
  };

  return (
    <div className="category-bar">
      {categories.map((cat, idx) => (
        <div
          key={idx}
          className="category-item"
          onClick={() => handleClick(cat.key)}
        >
          <img src={cat.image} alt={cat.label} />
          <p>{cat.label}</p>
        </div>
      ))}
    </div>
  );
}

export default CategoryBar;
