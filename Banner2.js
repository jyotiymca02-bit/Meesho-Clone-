import React from 'react'
import './Banner2.css';
import banner2 from './images/banner2.webp';
import b2image1 from './images/b2-img1.webp';
import b2image2 from './images/b2-img2.webp';
import b2image3 from './images/b2-img3.webp';
import b2image4 from './images/b2-img4.webp';

const Banner2 = () => {
  return (
    <div>
        <div className='banner2'>
          <div className='banner2-box'>
            <div className='banner2-img'>
<img src={banner2} alt=''/>
            </div>
            <div className='banner2-btn'>
<a href='https://www.meesho.com/gold/clp/2R2G'><p>Shop Now</p></a>
            </div>

      <div className='banner2-left'>
<a href='https://www.meesho.com/lehengas-gold/clp/3OZZ'><img src={b2image1}alt='' /></a>
<a href='https://www.meesho.com/menwear-gold/clp/3T58'><img src={b2image2} alt=''/></a>
 </div>
  <div className='banner2-left'>
<a href='https://www.meesho.com/sarees/clp/44F1'><img src={b2image3} alt=''/></a>
<a href='https://www.meesho.com/jewellery-gold/clp/3T56'><img src={b2image4} alt=''/></a>
     </div>
          </div>
            </div>
     </div>
  )
}

export default Banner2
