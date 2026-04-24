import React, { useState } from "react";
import upArrow from './images/arrowUp.jpg';
import downArrow from './images/arrowtdown.jpg'

import "./genderDropdown.css";

const GenderDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="dropdown-container">
      <div className="dropdown-header" onClick={toggleDropdown}>
        <span>Gender</span>
          {isOpen ? <img src={upArrow}/> :  <img src={downArrow}/>}
      </div>

      {isOpen && (
        <div className="dropdown-content">
            <a href="https://www.meesho.com/?srsltid=AfmBOoqWYFCEtkZrNxbCITkwCfix7WQR-QH2_IL3-P4UfS27d8fhfHRB&Gender[0][id]=446&Gender[0][label]=Boys&Gender[0][payload]=eyJmaWVsZCI6ImxhYmVscy45Iiwib3AiOiJpbiIsInZhbHVlIjoiNDQ2In0%3D">
          <button>Boys</button>
          </a>
          <a href="https://www.meesho.com/?srsltid=AfmBOoqWYFCEtkZrNxbCITkwCfix7WQR-QH2_IL3-P4UfS27d8fhfHRB&Gender[0][id]=445&Gender[0][label]=Girls&Gender[0][payload]=eyJmaWVsZCI6ImxhYmVscy45Iiwib3AiOiJpbiIsInZhbHVlIjoiNDQ1In0%3D">
          <button>Girls</button>
          </a>
          <a href="https://www.meesho.com/?srsltid=AfmBOoqWYFCEtkZrNxbCITkwCfix7WQR-QH2_IL3-P4UfS27d8fhfHRB&Gender[0][id]=444&Gender[0][label]=Men&Gender[0][payload]=eyJmaWVsZCI6ImxhYmVscy45Iiwib3AiOiJpbiIsInZhbHVlIjoiNDQ0In0%3D">
          <button>Men</button>
          </a>
          <a href="https://www.meesho.com/?srsltid=AfmBOoqWYFCEtkZrNxbCITkwCfix7WQR-QH2_IL3-P4UfS27d8fhfHRB&Gender[0][id]=444&Gender[0][label]=Men&Gender[0][payload]=eyJmaWVsZCI6ImxhYmVscy45Iiwib3AiOiJpbiIsInZhbHVlIjoiNDQ0In0%3D&Gender[1][id]=443&Gender[1][label]=Women&Gender[1][payload]=eyJmaWVsZCI6ImxhYmVscy45Iiwib3AiOiJpbiIsInZhbHVlIjoiNDQzIn0%3D">
          <button>Women</button>
          </a>
        </div>
      )}
    </div>
  );
};

export default GenderDropdown;