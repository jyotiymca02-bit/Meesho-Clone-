import { useState } from "react";
import arrowbtn from './images/arrow.webp';

function App1() {

const [showSort, setShowSort] = useState(false);

function Arrowbtn1(){
  setShowSort(!showSort);
}

return (
<div className="App1">

<div className='sort'>

<span>Sort by : <b>Relevance</b></span>

<div className='arrow-btn'>
<img src={arrowbtn} alt='' onClick={Arrowbtn1}/>
</div>

{showSort && (
<div className='arrowBtn-dp'>
<a href='#'><p>Relevance</p></a>
<a href='#'><p>New Arrivals</p></a>
<a href='#'><p>Price (High to Low)</p></a>
<a href='#'><p>Price (Low to High)</p></a>
<a href='#'><p>Ratings</p></a>
<a href='#'><p>Discount</p></a>
</div>
)}

</div>

</div>
);
}

export default App1;