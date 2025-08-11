import React from 'react'
import "./Footer.css"
import underline from "../assets/underline.png"
import coma from "../assets/coma.png"
import right from "../assets/leftar.png"
import left from "../assets/right.png"
import card1 from "../assets/card1.png"
import card2 from "../assets/card2.png"
import card3 from "../assets/card3.png"
import blue from "../assets/bluenotes.png"  
import phillips from "../assets/phillips-.png"
import Singer from "../assets/Singer.png"
import HP from "../assets/HP.png"
import oral from "../assets/oral-b-.png"
import gear from "../assets/gear-.png"
import img from "../assets/image.png"
import backimg from "../assets/backimg.png"
import 'bootstrap/dist/css/bootstrap.min.css';
import colourlogo  from "../assets/colourlogo.png"
import logotext  from "../assets/logotext.png"





export default function Footer() {
  return (
    <div>
   <div className='customer'>
  <p className='customerh4'> Customer Reviews</p>
  <h2 className='clienth2'>Client Testimonials</h2>
  <img className='underline' src={underline} alt="" />

  <div className='cardContainer'> {/* New wrapper for Flex */}
     <div className='sidecard'>
      <div className='cardsi'>
        <img className='textimg' src={coma} alt="" />
        <h2></h2>
        <p className='textp'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex.</p>
        <p>-----------------------------------------------------------</p>
                <div className="profile-container">
  <img className="profile-img" src={img} alt="" />
  <h2 className="profile-name">Brian J. Silverman</h2>
    <p className="review-text">Customer Review</p>
</div>
      </div>
    </div>

      <div className='sidecard'>
      <div className='cardsi'>
        <img className='textimg' src={coma} alt="" />
        <h2></h2>
        <p className='textp'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex.</p>
           <p>-----------------------------------------------------------</p>
                    <div className="profile-container">
  <img className="profile-img" src={img} alt="" />
  <h2 className="profile-name">Brian J. Silverman</h2>
    <p className="review-text">Customer Review</p>
</div>
      </div>
    </div>

    <div className='sidecard'>
      <div className='cardsi'>
        <img className='textimg' src={coma} alt="" />
          <div className='textdiv'>
       
        <p className='textp'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eligendi, excepturi inventore earum ipsam rem rerum expedita porro quo enim. Minus saepe, commodi quas blanditiis nostrum quaerat sequi tenetur labore hic! </p>
           <p>-----------------------------------------------------------</p>
           <div className="profile-container">
  <img className="profile-img" src={img} alt="" />
  <h2 className="profile-name">Brian J. Silverman</h2>
    <p className="review-text">Customer Review</p>
</div>


          </div>
      </div>
    </div>

  </div>

<div className='btndiv'>
<button className='leftbtn'><img src={left} alt="" /></button>
<button className='rightbtn'><img src={right} alt="" /></button>
</div>
</div>
<div className='cardsec'>
<div className='blogbox'>
<h3 className='blogh3'> Check Out Our News</h3>

<h4  className='clienth2'>Latest
<span className='bolgtext'>Blog & Articles</span>
</h4>
<div className='btndiv'>
<button className='leftbtn'><img src={left} alt="" /></button>
<button className='rightbtn'><img src={right} alt="" /></button>
</div>

</div>
<div class=" card" >
<img className='cardimg' src={card1} alt="card1" />

  <div className="card-body">
    <h5 className="card-title">How to Sell Used Items on Amazon in 2025.</h5>
    <p className="card-text">Selling second-hand products on Amazon in the USA is among the most profitable but often overlooked methods to access the extensive e-commerce market.</p>
    <div> <button className='cardbtn'>ReadMore</button>
    <p>January 17, 2025 | No Comments</p>
    </div>
   </div>

  </div>
  
  <div class=" card " >
<img className='cardimg' src={card2} alt="card2" />

  <div className="card-body">
    <h5 className="card-title">How to Sell Used Items on Amazon in 2025.</h5>
    <p className="card-text">Selling second-hand products on Amazon in the USA is among the most profitable but often overlooked methods to access the extensive e-commerce market.</p>
    <div> <button className='cardbtn'>ReadMore</button>
    <p>January 17, 2025 | No Comments</p>
    </div>
   </div>

  </div>
  <div class=" card " >
<img className='cardimg' src={card3} alt="card3" />

  <div className="card-body">
    <h5 className="card-title">How to Sell Used Items on Amazon in 2025.</h5>
    <p className="card-text">Selling second-hand products on Amazon in the USA is among the most profitable but often overlooked methods to access the extensive e-commerce market.</p>
    <div> <button className='cardbtn'>ReadMore</button>
    <p>January 17, 2025 | No Comments</p>
    </div>
   </div>

  </div>

</div>
   
   <div className="logo-slider">
  <div className="logo-track">
    <img className="logo" src={blue} alt="" />
    <img className="logo" src={phillips} alt="" />
    <img className="logo" src={HP} alt="" />
    <img className="logo" src={Singer} alt="" />
    <img className="logo" src={oral} alt="" />
    <img className="logo" src={gear} alt="" />

    {/* Duplicate for seamless loop */}
    <img className="logo" src={blue} alt="" />
    <img className="logo" src={phillips} alt="" />
    <img className="logo" src={HP} alt="" />
    <img className="logo" src={Singer} alt="" />
    <img className="logo" src={oral} alt="" />
    <img className="logo" src={gear} alt="" />
  </div>
</div>

<div className='signupsection'>

  <div className="content-wrapper">
    <div className='texdiv'>
      <p>Free quote</p>
      <h3>
        Ready to Grow Your <span className='highlight'> Amazon Store</span>
      </h3>
      <p>Let’s talk about how we can improve your store and increase sales.</p>
    </div>
    
<form className="custom-contact-form">
  <div className="form-row">
    <div className="form-group">
      <label htmlFor="firstName">First Name</label>
      <input type="text" id="firstName" placeholder="First Name" required />
    </div>

    <div className="form-group">
      <label htmlFor="lastName">Last Name</label>
      <input type="text" id="lastName" placeholder="Last Name" required />
    </div>
  </div>

  <div className="form-group">
    <label htmlFor="email">Email</label>
    <input type="email" id="email" placeholder="Email" required />
  </div>

  <div className="form-group">
    <label htmlFor="phone">Phone</label>
    <input type="tel" id="phone" placeholder="Phone Number" required />
  </div>

  <div className="form-group">
    <label htmlFor="message">Message</label>
    <textarea id="message" rows="5" placeholder="Write your message..." required></textarea>
  </div>

  <button type="submit">Submit</button>
</form>

   

    {/* <div className="img-wrapper">
      <img className="backimg" src={backimg} alt="" />
    </div> */}
  </div>
</div>

<div className="footer-container">

  <div className="footer-column logosection">
     <div className="logo-row">
    <img src={colourlogo} alt="" />
    <img src={logotext} alt="" />
  </div>
    <p>
      Partner with us for setting up your Amazon Store from scratch and FBA automation services...
    </p>
  </div>

  <div className="footer-column">
    <h5>Services</h5>
    <p>
      Store Design Services, Enhanced Brand Content, Amazon 3D Rendering, SEO, PPC Services
    </p>
  </div>

  <div className="footer-column">
    <h5>Utility Pages</h5>
    <ul>
      <li>Home</li>
      <li>About</li>
      <li>Contact Us</li>
      <li>Blog</li>
    </ul>
  </div>

  <div className="footer-column">
    <h5>Subscribe to our newsletter</h5>
    <label htmlFor="email">Email</label>
    <input type="email" id="email" placeholder="Email" required />
    <button type="submit">Submit</button>
  </div>

</div>
<div className="footer-bottom">
  <p>©2025 Copyright – Manage Amazon</p>
</div>

</div>







    
  )
}
