import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function Studentregistration() {

  const [sname, setName] = useState("")
  const [address, setAddress] = useState("")
  const [phone, setPhone] = useState("")
  const [skill, setSkill] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("");
  function Registration(e) {
    e.preventDefault();

    const data = { sname, address, phone, skill, email,password }

    axios
      .post("http://localhost:8080/studentregistration", data)
      .then((res) => {
        toast.success("Student Id : " + res.data.rid + " Password : " + res.data.password);
        clearAll()
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.response.data) 
      });
  }

  function clearAll() {
    setName("")
    setAddress("")
    setPhone("")
    setSkill("")
    setEmail("")
    setPassword("")
  }
  return (
    <div className="bg" >
      <div className='container '>
      <div className="col-5 offset-7  py-3 " >
          <div className="card-header p-2">
            <h3 className='text-center text-white mt-5'>Registrater Now</h3>
          </div>
        <form onSubmit={Registration}>
        <div className="card-body">
            <div className="form-outline mb-1">
              <label className='text-white'>Enter Name</label>
              <input
                type="text"
                className="form-control"
                value={sname}
                onChange={(e) => setName(e.target.value)} required
              />
            </div>
            <div className="form-outline mb-1">
              <label className='text-white'>Enter Emailid</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)} required
              />
            </div>
            <div className="form-group">
          <label className='text-white'>Enter Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            pattern="^(?=.*[a-zA-Z]{3})(?=.*\d{3}).{6,}$"
            title="Password must have at least 6 characters with 3 alphabets and 3 digits."
          />
        </div>
            <div className="form-outline mb-1">
              <label className='text-white'>Enter Address</label>
              <input
                type="text"
                className="form-control"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
             
                 required
              />
            </div>
            <div className="form-outline mb-1">
              <label className='text-white'>Enter Phone</label>
              <input
                type="text"
                className="form-control"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}   pattern="[0-9]{10}"   title="Only 10 digits are allowed!" required
              />
            </div>
            <div className="form-outline mb-1">
              <label className='text-white'>Enter Skills</label>
              <input
                type="text"
                className="form-control"
                value={skill}
                onChange={(e) => setSkill(e.target.value)} required
              />
            </div>
            <div className="p-2 d-flex justify-content-end">
              <button className="btn btn-primary" type="submit">
                Submit
              </button>
              <Link className="btn btn-danger mx-3" to="/" >
                Back
              </Link>
            </div>
          </div>
        </form>
        </div>
      </div>
    </div>
  )
}
