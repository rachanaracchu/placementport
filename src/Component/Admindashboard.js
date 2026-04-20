import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Admindashboard() {
  return (
    <div>
    <nav className="navbar navbar-expand-lg nav bg-dark">
    <div className="container-fluid text-white">
    <h3 className='text-white'> <Link  style={{textDecoration:'none'}} className='text-white' to='/'>Placement Portal</Link></h3>
      <button
      className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarTogglerDemo02"
        aria-controls="navbarTogglerDemo02"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">       
           
            <Link className="nav-link text-white" to="/Admindashboard/viewcompany">
             View companies
            </Link>
            <Link className="nav-link text-white" to="/Admindashboard/viewstudent">
             View students
            </Link>
            <Link className="nav-link text-white" to="/Admindashboard/viewjob">
             View Jobs
            </Link>
            <Link className="nav-link text-white" to="/Admindashboard/placed">
             Placed
            </Link>
            <Link className="nav-link text-white" to="/Admindashboard/updatepassword">
             Update Password
            </Link>
            <Link className="nav-link text-white" to="/">
             Logout
            </Link>
         
        </ul>
      </div>
    </div>
    
  </nav>
  <Outlet/>
    </div>
  )
}
