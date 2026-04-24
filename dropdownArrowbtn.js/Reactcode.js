import React, { useState } from "react";
import "./Dropdown.css";

function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="dropdown">
      <button className="dropdown-btn" onClick={toggleDropdown}>
        Categories <span className="arrow">{isOpen ? "▲" : "▼"}</span>
      </button>

      {isOpen && (
        <div className="dropdown-content">
          <a href="#">Electronics</a>
          <a href="#">Fashion</a>
          <a href="#">Home & Kitchen</a>
          <a href="#">Books</a>
        </div>
      )}
    </div>
  );
}

export default Dropdown;