import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function Companyregistration() {

  const [cname, setName] = useState("")
  const [address, setAddress] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [image, setImage] = useState("")
  const [description, setDescription] = useState("")
  function Registration(e) {
    e.preventDefault();

    const data = { cname, address, phone, email,image,password }

    axios
      .post("http://localhost:8080/companyregistration", data)
      .then((res) => {
        toast.success("Company Id : " + res.data.cid + " Password : " + res.data.password);
        clearAll()
      })
      .catch((error) => {
        console.log(error);
        toast.error("Failed");
      });
  }
  const Company = (e) => {
    let file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setImage(reader.result);
    };
  };


  function clearAll() {
    setName("")
    setAddress("")
    setPhone("")
    setEmail("")
    setPassword("")
    setDescription("")
    setImage("")
  }

  return (
    <div className='bg'>
      <div className='container'>
        <div className="col-5 offset-7  py-3 " >
          <h3 className='text-center mt-5 text-white'>Registration</h3>
          <form onSubmit={Registration}>
            <div className="card-body">
              <div className="form-outline mb-1">
                <label className='text-white'>Enter Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={cname}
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
            value={password}
            className="form-control"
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
                  onChange={(e) => setAddress(e.target.value)} required
                />
              </div>
              <div className="form-outline mb-1">
                <label className='text-white'>Enter Phone</label>
                <input
                  type="text"
                  className="form-control"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  pattern="[0-9]{10}"
                  title="Only 10 digits are allowed!"
                  required
                />
              </div>
              <div className="form-outline mb-1">
                <label className='text-white'>Enter Description</label>
                <input
                  type="text"
                  className="form-control"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)} required
                />
              </div>
              <div className="form-outline">
              <label className='text-white'>Choose Comapny image</label>
              <input type="file" className="form-control" onChange={Company} />
            </div>
              <div className="p-2 d-flex justify-content-end">
                <button className="btn btn-primary" type="submit">
                  Submit
                </button>
                <Link className="btn btn-secondary mx-3" to="/" >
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
