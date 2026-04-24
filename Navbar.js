import React from 'react'
import './Navbar.css';
import logo from './images/logo.jpg';
import search from './images/s.jpg';
import user from './images/user.jpg';
import cart from './images/cart.jpg';
import order from './images/order.jpg';

const Navbar = () => {
  return (
    <div className='App'>
           <div className='navbar'>
             <a href='https://www.meesho.com/'>  <img src={logo} alt='meesho' /></a>
                <div className='left'>
               <div className='search'>
                <img src={search} alt='search'/>
      <input type='text' placeholder='Try Saree,Kurti or Search by Product Code'/>
               </div>
             </div>
             <div className='right'>
              <div className='right-box'>
       <a href='https://supplier.meesho.com/?utm_source=meesho&utm_medium=website&utm_campaign=header'>Become a Supplier</a>
      <span className='line'></span>
      
        <a href='https://investor.meesho.com/'> Investor Relations</a>
       <span className='line'></span>
              </div>
         </div>
      <div className='profile-box'>
      <div className='profile-btn' >
         <img src={user} alt=''/>
       <a href='#'>Profile</a>
      </div>
      <div className='dropdown'>
      <div className='profile_dropdown'>
      <div className='top_profile_dropdown'>
      <span>Hello User</span>
      <p>To access your Meesho account</p>
      </div>
      <div className='btn_dropdown'>
      <button>Sign Up</button>
      </div>
      <div className='bottom_profile_dropdown'>
      <div className='profile_icon_item'>
        <a href='https://www.meesho.com/auth?redirect=https://www.meesho.com/orders'>
        <img src={order} alt=''/>
        <span>My Orders</span>
      </a>
      </div>
      <div className='profile_icon_item'>
       <p><a href='https://www.meesho.com/account/delete'>Delete Account</a></p> 
      </div>
      </div>
      </div>
      </div>
      </div>
      
      <div className='cart'>
        <img src={cart} alt=''/>
      <a href='https://www.meesho.com/auth?redirect=https%3A%2F%2Fwww.meesho.com%2Fmcheckout%2Fcart&source=cart-icon&screen=HP'> Cart</a>
      </div>
             </div>
    </div>
  )
}

export default Navbar
