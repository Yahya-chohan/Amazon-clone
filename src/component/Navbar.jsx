import React from 'react'
import "./Navbar.css"
import logo from '../assets/logo.png'

export default function Navbar() {
  return (
    
<div className='navmain '>
   <nav className="navbar navbar-expand-lg navbar-light  d-flex m-auto">
  <a className="navbar-brand " href="#">
    <img src={logo} className='navlogo' alt="logo" />
  </a>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>

  <div className="collapse navbar-collapse" id="navbarSupportedContent">
    <ul className="navbar-nav mx-auto text-white">
      <li className="nav-item active text-white">
        <a className="nav-link text-white" href="#">Home <span className="sr-only"></span></a>
      </li>
      <li className="nav-item">
        <a className="nav-link text-white" href="#">Link</a>
      </li>
      <li className="nav-item dropdown">
        <a className="nav-link dropdown-toggle text-white" href="#" id="navbarDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
          Dropdown
        </a>
        <div className="dropdown-menu text-white" aria-labelledby="navbarDropdown">
          <a className="dropdown-item text-white" href="#">Action</a>
          <a className="dropdown-item text-white" href="#">Another action</a>
          <div className="dropdown-divider text-white"></div>
          <a className="dropdown-item text-white" href="#">Something else here</a>
        </div>
      </li>
      <li className="nav-item">
        <a className="nav-link disabled text-white" href="#">Disabled</a>
      </li>
    </ul>
   
    <div className='buttendiv'>    
         <button className="butten  " type="submit">Get A Quote</button>
    </div> 
  </div>
</nav>




    </div>
  )
}
