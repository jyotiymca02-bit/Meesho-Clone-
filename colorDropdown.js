import React, { useState } from "react";
import upArrow from "./images/arrowUp.jpg";
import downArrow from "./images/arrowtdown.jpg";

import "./colorDropdown.css";

const ColorDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="color-container">
      
      {/* Header */}
      <div className="color-header" onClick={() => setIsOpen(!isOpen)}>
        <span>Color</span>
        {isOpen ? <img src={upArrow} alt="up" /> : <img src={downArrow} alt="down" />}
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="color-content">

          {/* First List */}
          <div className="color-list">
            <button>Beige</button>
            <button>Beige Men Jeans</button>
            <button>Black</button>
            <button>Brown</button>
            <button>Combo Of Different Color</button>
            <button>Combo Of Maroon Shade</button>
            <button>Gold</button>
            <button>Grey</button>
            <button>Khaki</button>
            <button>Light Pink</button>
            <button>Maroon</button>
          </div>
          {/* Show More */}
          {!showMore && (
            <div className="show">
            <span className="show-button" onClick={() => setShowMore(true)}>
              Show More
            </span>
            </div>
          )}

          {/* Extra List */}
          {showMore && (
            <div className="color-list">
              <button>Multicolor</button>
              <button>Nude</button>
              <button>Olive</button>
              <button>Orange</button>
              <button>Peach</button>
              <button>Pink</button>
              <button>Purple</button>
              <button>Red</button>
              <button>Rose Gold</button>
              <button>Silver</button>
              <button>Sky Blue</button>
              <button>White</button>
            </div>
          )}
</div>
      )}
    </div>
  );
};

export default ColorDropdown;