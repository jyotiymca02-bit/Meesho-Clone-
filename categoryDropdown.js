import React, { useState } from "react";
import upArrow from "./images/arrowUp.jpg";
import downArrow from "./images/arrowtdown.jpg";
import search from "./images/s.jpg";
import "./categoryDropdown.css";

const categories = [
  "Women T-shirts",
  "Women Tops And Tunics",
  "Analog Watches",
  "Bakeware",
  "Bangles & Bracelets",
  "Bike Covers",
  "Blouses",
  "Bluetooth Headphones",
  "Boxes, Baskets & Bins",
  "Dresses",
  "Dupatta Sets",
  "Earrings & Studs",

  // Hidden initially
  "First Aid kits",
  "Flipflops & Slippers",
  "Gowns",
  "Hair Accessories",
  "Heels & Sandals",
  "Jars & Containers",
  "Jewellery Set",
  "Kids Toys",
  "Kitchen Storage",
  "Kitchen Tools",
  "Kurta Sets",
  "Kurtis",
  "Lunchbox & Bottles",
  "Mangalsutras",
  "Men Jewellery",
];

const GenderDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const visibleItems = showMore ? categories : categories.slice(0, 12);

  return (
    <div className="dropdown-cont-box">
      
      {/* HEADER */}
      <div className="dropdown-head-box" onClick={toggleDropdown}>
        <span>Category</span>
        <img
          src={isOpen ? upArrow : downArrow}
          alt="arrow"
          className="arrow"
        />
      </div>

      {/* DROPDOWN */}
      {isOpen && (
        <div className="dropdown-content-box">
          
          {/* SEARCH */}
          <div className="Ca-search">
            <img src={search} alt="search" />
            <input type="text" placeholder="Search" />
          </div>

          {/* ITEMS */}
          <div className="items-box">
            {visibleItems.map((item, index) => (
              <div className="items-div" key={index}>
                <div className="item">
                  <p></p>
                  <span>{item}</span>
                </div>
              </div>
            ))}

            {/* SHOW MORE BUTTON */}
            {!showMore && (
              <button onClick={() => setShowMore(true)}>
                Show More
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default GenderDropdown;