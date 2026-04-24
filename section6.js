// import React from 'react'
// import tick from './images/tick-icon.png';
// import viewarr from './images/ViewArrow.png';
// import img1 from './images/img1.webp';
// import img2 from './images/img2.webp';
// import img3 from './images/img3.webp';
// import img4 from './images/img4.webp';
// import img5 from './images/img5.webp';
// import img6 from './images/img6.webp';
// import img7 from './images/img7.webp';
// import img8 from './images/img8.webp';
// import arrowLeft from './images/arrowleft.jpg';
// import arrowright from './images/arrowright.jpg';

// const Section6 = () => {
  
//     var right = 0;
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
    
// <div className='section6'>
//         <div className='Ori-Brands'>
//         <div className='Ori-top'>
// <h1>Original Brands<img src={tick} alt=''/></h1>
// <a href='https://www.meesho.com/mall/clp/2uoh'>View<img src={viewarr} alt=''/></a>
//         </div>
//         <div>
//   <div class="carousel">
//   <button class='flt-left' onclick="slideRight(this);"><img src={arrowLeft} alt=''/></button>
//   <div class="row flt-left">
    
//    <div className='Ori-bottom'>
//         <div className='O-brands'>
//       <a href='#'><img src={img1} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img1} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img2} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img3} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img4} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img5} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img6} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img7} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img8} alt=''/></a>
//       </div>
//     <div class="clear"></div>
//     </div>
   
//     </div>
//    <button className='flt-left'  onClick="slideLeft(this);"><img src={arrowright} alt=''/></button>
//     <div className="clear"></div>
// </div>

//         </div>
//         {/* <div className='Ori-bottom'>
//         <div className='O-brands'>
//       <a href='#'><img src={img1} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img1} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img2} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img3} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img4} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img5} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img6} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img7} alt=''/></a>
//       </div>
//        <div className='O-brands'>
//       <a href='#'><img src={img8} alt=''/></a>
//       </div>

//       </div> */}
//       </div>
//     </div> 
//   )
// }

// export default Section6
