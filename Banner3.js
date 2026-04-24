import React from "react";
import "./Banner3.css";
import Banner3 from "./images/banner3.webp";
import b3image1 from "./images/b3-img1.webp";
import b3image2 from "./images/b3-img2.webp";
import b3image3 from "./images/b3-img3.webp";
import b3image4 from "./images/b3-img4.webp";
import ban3Btn from "./ban3Btn";

const banner3 = () => {
  return (
    <div className="banner3">
      <div className="banner3-box">
        <div className="banner3-img">
          <img src={Banner3} alt=''/>
        </div>
        <div className="banner3-btn">
          <button onClick={ban3Btn}>Download Now </button>
        </div>

        <div className="banner3-left">
          <div className="banner3-box">
            <a href="https://www.meesho.com/dupatta-sets/clp/689e">
              <img src={b3image1} alt=''/>
              <span>Trending Now</span>
            </a>
          </div>
          <div className="banner3-box">
            <a href="https://www.meesho.com/dupatta-sets/clp/689e">
              <img src={b3image2} alt='' />
              <span>Budget Buys</span>
            </a>
          </div>
          <div className="banner3-box">
            <a href="https://www.meesho.com/dupatta-sets/clp/689e">
              <img src={b3image3} alt=''/>
              <span>Top Rated Picks</span>
            </a>
          </div>
          <div className="banner3-box">
            <a href="https://www.meesho.com/dupatta-sets/clp/689e">
              <img src={b3image4} alt=''/>
              <span>Daily Essentials</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default banner3;
