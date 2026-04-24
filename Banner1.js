import React from 'react'
import './Banner1.css';
import banner from './images/banner1.webp'

const Banner1 = () => {
  return (
  <div className='main'>
      <div className='Banner1'>
        <div className='banner1-img'>
 <img src={banner} alt=''/>
 
        <div className='banner1-btn'>
            <p>Smart Shopping</p>
            <p>Trusted by Millions</p>
            <button>Shop Now</button>
        </div>
        </div>
      </div>
      </div>
  )
}

export default Banner1
