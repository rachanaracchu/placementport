import React from 'react'
import { NavDropdown } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function Home() {

  return (

   
      <>
      <nav class="navbar navbar-expand-lg nav bg1">
        <div class="container-fluid">
        <h3 className='text-white'> <Link  style={{textDecoration:'none'}} className='text-white' to='/'>Placement Portal</Link></h3>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarTogglerDemo02"
            aria-controls="navbarTogglerDemo02"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarTogglerDemo02">
            <ul class="navbar-nav ms-auto mb-2 mb-lg-0">

              <Link class="nav-link text-white fw-bold" to="/login">
                Login
              </Link>

              <NavDropdown title={<span style={{ color: 'white', fontWeight: 'bold' }}>Registration</span>} id="basic-nav-dropdown">
                <NavDropdown.Item><Link class="nav-link " to="/Studentregistration">Student Registration</Link> </NavDropdown.Item>
                <NavDropdown.Item><Link class="nav-link " to="/companyregistration">
                  Company Registration</Link>
                </NavDropdown.Item>


              </NavDropdown>
            </ul>
          </div>
        </div>
      </nav>
 <div className='home'>
  <div className='animation text-focus-in'>
    <p>Placement Portal</p>
  </div>
  <div className='animation1 bounce-out-top'>
    <p>"Find your dream job...here!"</p>
  </div>

    </div>
      </>

  )
}
