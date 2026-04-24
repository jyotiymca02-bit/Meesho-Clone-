
import React, { useState } from "react";
import "./sortDropdown.css";
import upArrow from './images/arrowUp.jpg';
import downArrow from './images/arrowtdown.jpg'

function SortDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("Relevance");

  const options = [
    "Relevance",
    "New Arrivals",
    "Price (High to Low)",
    "Price (Low to High)",
    "Ratings",
    "Discount",
  ];

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const selectOption = (option) => {
    setSelected(option);
    setIsOpen(false);
  };

  return (
    <div className="sortdropdown">
      <div className="sortdropdown-header" onClick={toggleDropdown}>
        <span>
          Sort by : <b>{selected}</b>
        </span>

        <span className="arrow">
         {isOpen ? <img src={upArrow}/> :  <img src={downArrow}/>}
        </span>
      </div>

      {isOpen && (
        <div className="sortdropdown-list">
          {options.map((option, index) => (
            <div
              key={index}
              className={`sortdropdown-item ${selected === option ? "active" : ""}`}
              onClick={() => selectOption(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SortDropdown;