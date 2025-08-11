import React from 'react'
import topline from '../assets/hometop.png'
import "../index.css"
import img1  from '../assets/Ellipse 23.png'
import img2  from '../assets/Ellipse 26.png'
import img3  from '../assets/Ellipse 27.png'
import img4  from '../assets/Ellipse 28.png'
import img5  from '../assets/Ellipse 29.png'
import img6  from '../assets/Ellipse 24.png'
import box  from '../assets/boxs.png'
import logo155  from '../assets/logo154.png'
import logo156  from '../assets/logo155.png'
import logo157  from '../assets/logo156.png'
import linelft  from '../assets/Vectorleft.png'
import lineright  from '../assets/Vectorright.png'
import amazon1  from '../assets/Mask group3.png'
import  amazon2 from '../assets/Mask group4.png'
import  experience from '../assets/experience.png'
import  singlebox from '../assets/singlebox.png'
import  Group from '../assets/Group120.png'
import Groupimg from "../assets/Group-img.png"







export default function Home() {
  return (
 <div>
      {/* Ye image sirf Home page par hai */}
      <div className="topline-container">
        <img className="topline" src={topline} alt="Topline" />

        <div className='topbox'> 

        <p className='leftbox' >24/7 Customer Support</p>
       <div className='colourbox'>
         <p className='boxblue'></p>
          <p className='orange'></p>
           <p className='bule'></p>
        </div>
        <p className='rightbox' >Quality Inspection For Each Package</p>
      </div>
</div>

    <div className="imgdiv">
  <div className="image-and-heading">
    <div className='headingmain'>
      <h2 className='heading'>
        Manage Amazon Sets The Standard <span>For Growth Delivering A 31% Sales Boost</span>
      </h2>
    </div>

    <div className='text'>
      <p>
        We Help Your Amazon Store Perform Better With Data-Backed Services And Expert Strategy.
      </p>
<button className='Quotebtn'>Get A Quote</button>
</div>
  </div>

<div className='logodiv'>
<img className='logo155' src={logo155} alt="" />
<img className='logo156' src={logo156} alt="" />
<img className='logo157' src={logo157} alt="" />
</div>
<img className='boximg' src={box} alt="" />
</div>
<div >
  
<div className='amazonmain'>
  <img className='amaz' src={amazon1} alt="" />
  <div className='amazontext'>
    <h4 className='store'>Complete  Amazon Store <span>Setup & Management</span> </h4>
    <p>
        At Manage Amazon, we offer a full range of services to get your Amazon store up and running or to completely revamp your existing one. From initial setup and optimization to ongoing management and advertising, we handle everything needed to boost your sales quickly.<br/>
<span className='storamaz'>
Our expert team ensures your store is fully optimized, designed to convert, and positioned to start generating increased sales in just days. Whether you’re starting fresh or looking to improve, we’ve got you covered every step of the way.
</span>
    </p>
    </div>
    
{/* <img className='amaz' src={amazon1} alt="" /> */}


<img className='amazon2' src={amazon2} alt="" />
</div>
    
</div>
<div className='servicediv'>
    <p className='ServiceBox'>Product Photography</p>
    <p className='ServiceBox'>Product Videos</p>
    <p className='ServiceBox'>Brand Content</p>
    <p className='ServiceBox'>Listing Optimization</p>
    <p className='ServiceBox'>Packaging Design</p>
    <p className='ServiceBox'>PPC Services</p>
    <p className='ServiceBox'>3D Rendering</p>
    <p className='ServiceBox'>Marketing</p>
    <p className='ServiceBox'>SEO</p>
    <p className='ServiceBox'>Store Design</p>

</div>
<div className='experience'>
  <img className='experienceimg' src={experience} alt="" />

  <div className='experiencetext'>
    <h6 className='experienceh6'>Our experience</h6>
    <h2 className='experienceh2'>
      We have completed <span> over </span> 3,500 <span>orders annually</span>
    </h2>

    <div className='experience-stats'>
      <p className='orderbox'>80+ <br />No. Of Employees</p>
      <p className='orderbox'>112+ <br />No. Of Warehouses</p>
      <p className='orderbox'>180+ <br />Fulfillment Centers</p>
      <p className='orderbox'>99% <br />On-Time Delivery</p>
    </div>
  </div>
</div>

<div className='aboutmain'>
  {/* Left column: text */}
  <div className='aboutus'>
    <p>About Us</p>
    <h3 className='aboutush3'>
      Your Amazon <img src="" alt="" /> <span>Growth Partners</span>
    </h3>
    <p>
      At Manage Amazon, we don’t just offer services—we partner with you to grow your business on Amazon. Our deep knowledge of the platform helps us guide you through the complexities of selling on Amazon. Whether you’re just starting or looking to improve your existing store, we use data, experience and proven strategies to help you succeed.
    </p>
  </div>

  {/* Right column: images */}
  <div className='aboutcant'>
    <img className="box" src={singlebox} alt="Box" />
    <img className='group' src={Group} alt="Group" />
  </div>
</div>



</div>



























    
  )
}
