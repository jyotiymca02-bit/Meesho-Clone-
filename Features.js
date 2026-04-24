// import React from 'react'
// import './Features.css';
// import Return from './images/return.jpg';
// import cash from './images/cash (2).jpg';
// import Price from './images/lower-price.png';
// import img1 from './images/sec1.img1.webp';
// import img2 from './images/sec1.img2.webp';
// import img3 from './images/sec1.img3.webp';
// import img4 from './images/sec1.img4.webp';
// import img5 from './images/sec1.img5.webp';
// import img6 from './images/sec1.img6.webp';
// import img7 from './images/sec1.img7.webp';
// import img8 from './images/sec1.img8.webp';
// import arrowRight from './images/arrowleft.jpg';
// import arrowLeft from './images/arrowright.jpg';
// const Features = () => {
  
//   var right = 0;
// var maxMargin;
// var jumpMargin = 150;

// function setWidth(){
//   var boxwidth = document.querySelector(".container").offsetWidth;
//   var displaywidth = document.querySelector(".row").offsetWidth;
//   var displayheight = document.querySelector(".row").offsetHeight;
//   var children = document.querySelectorAll(".row-container > .container").length;
//   var outerboxwidth = children * boxwidth + (children*10);
//   document.querySelector(".row-container").style.width = outerboxwidth+"px";
//   document.querySelectorAll("button")[0].style.height = displayheight+"px";
//   document.querySelectorAll("button")[1].style.height = displayheight+"px";
//   maxMargin = outerboxwidth - displaywidth;
// }

// function slideLeft(event){
//   var rowcont = document.querySelector(".row-container");
//   if(right <= -maxMargin){
//     event.preventDefault();
//   }
//   else{
//     right -= jumpMargin;
//   }
//    rowcont.style.marginLeft = right+"px";
// }

// function slideRight(event){
//   var rowcont = document.querySelector(".row-container");
//   if(right==0){
//     event.preventDefault();
//   }
//   else if(right >= maxMargin){
//     event.preventDefault();
//   }
//   else{
//      right += jumpMargin;
//   }
//   rowcont.style.marginLeft = right+"px";
// }

// window.onload=setWidth;

//   return (
//     <div>
//             <div className='features'>
//           <div className='box'>
//             <div className='return'>
//               <img src={Return}/>
//               <p>7 Days Easy Return</p>
//             </div>
//             <div className='cash'>
//               <img src={cash}/>
//               <p>Cash on Delivery</p>
//             </div>
//             <div className='price'>
//               <img src={Price}/>
//               <p>Lowest Prices</p>
//             </div>
//             </div>
//             </div>
//             <div className='section1'>

//   <div className="carousel">
//   {/* <button className='flt-left' onClick="slideRight(this);"><img src={arrowLeft} alt='' aria-hidden="true"/></button> */}
//   <div className="row flt-left">
    
//  <div className='sec-box'>
//       <div className='category'>
//           <a href='#'>
//           <img src={img1} alt=''/>
//           <span>Ethnic Wear</span>
//       </a>
//       </div>
//       <div className='category'>
//           <a href='#'>
//           <img src={img2} alt=''/>
//           <span>Western Dresses</span>
//       </a>
//       </div>
//       <div className='category'>
//           <a href='#'>
//           <img src={img3} alt=''/>
//           <span>Menswear</span>
//       </a>
//       </div>
//       <div className='category'>
//           <a href='#'>
//           <img src={img4} alt=''/>
//           <span>Footwear</span>
//       </a>
//       </div>
//       <div className='category'>
//           <a href='#'>
//           <img src={img5} alt=''/>
//           <span>Home Decor</span>
//       </a>
//       </div>
//       <div className='category'>
//           <a href='#'>
//           <img src={img6} alt=''/>
//           <span>Beauty</span>
//       </a>
//       </div>
//       <div className='category'>
//           <a href='#'>
//           <img src={img7} alt=''/>
//           <span>Accessories</span>
//       </a>
//       </div>
//       <div className='category'>
//           <a href='#'>
//           <img src={img8} alt=''/>
//           <span>Grocery</span>
//       </a>
//       </div>
//         <div className="clear"></div>
//       </div>

  
   
//     </div>
  
//     <div className="clear"></div>
// </div>

    
//             </div>
//     </div>
//   )
// }

// export default Features



import React, { useRef, useState, useEffect } from "react";
import "./Features.css";

import Return from "./images/return.jpg";
import cash from "./images/cash (2).jpg";
import Price from "./images/lower-price.png";

import img1 from "./images/sec1.img1.webp";
import img2 from "./images/sec1.img2.webp";
import img3 from "./images/sec1.img3.webp";
import img4 from "./images/sec1.img4.webp";
import img5 from "./images/sec1.img5.webp";
import img6 from "./images/sec1.img6.webp";
import img7 from "./images/sec1.img7.webp";
import img8 from "./images/sec1.img8.webp";

const Features = () => {
  const rowRef = useRef(null);

  const [scrollX, setScrollX] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);

  const jump = 200;

  useEffect(() => {
    const container = rowRef.current;
    if (container) {
      const max = container.scrollWidth - container.clientWidth;
      setMaxScroll(max);
    }
  }, []);

  const slideLeft = () => {
    setScrollX((prev) => Math.max(prev - jump, 0));
  };

  const slideRight = () => {
    setScrollX((prev) => Math.min(prev + jump, maxScroll));
  };

  useEffect(() => {
    if (rowRef.current) {
      rowRef.current.scrollTo({
        left: scrollX,
        behavior: "smooth",
      });
    }
  }, [scrollX]);

  const categories = [
    { img: img1, name: "Ethnic Wear" },
    { img: img2, name: "Western Dresses" },
    { img: img3, name: "Menswear" },
    { img: img4, name: "Footwear" },
    { img: img5, name: "Home Decor" },
    { img: img6, name: "Beauty" },
    { img: img7, name: "Accessories" },
    { img: img8, name: "Grocery" },
  ];

  return (
    <div>
      {/* FEATURES */}
      <div className="features">
        <div className="box">
          <div className="return">
            <img src={Return} alt="" />
            <p>7 Days Easy Return</p>
          </div>
          <div className="cash">
            <img src={cash} alt="" />
            <p>Cash on Delivery</p>
          </div>
          <div className="price">
            <img src={Price} alt="" />
            <p>Lowest Prices</p>
          </div>
        </div>
      </div>

      {/* CAROUSEL */}
      <div className="section1">
        <button onClick={slideLeft}>⬅</button>

        <div className="carousel" ref={rowRef}>
          {categories.map((item, index) => (
            <div className="category" key={index}>
              <img src={item.img} alt="" />
              <span>{item.name}</span>
            </div>
          ))}
        </div>

        <button onClick={slideRight}>➡</button>
      </div>
    </div>
  );
};

export default Features;