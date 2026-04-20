import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Companyprofile() {
 
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [cname, setName] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    Getcompany();
  }, []);

  function Updatepassword() {
    const cid = sessionStorage.getItem("UserId");
    const data = {  email, address, phone, cname, cid, image };
    axios
      .put("http://localhost:8080/Updateprofle", data)
      .then((res) => {
        toast.success(res.data);
        Getcompany();
      })
      .catch((err) => {
        toast.error("Error", err);
      });
  }

  function Getcompany() {
    const id = sessionStorage.getItem("UserId");
    const data = { id, cname, phone, address, email, image };
    axios.get(`http://localhost:8080/Getcomany/${id}`).then((res) => {
      setAddress(res.data.address);
      setEmail(res.data.email);
      setName(res.data.cname);
      
      setPhone(res.data.phone);
      setImage(res.data.image);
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

  return (
    <div>
      <div className="col-sm-6 mt-5 offset-3">
        <div className="card">
          <h4 className="text-center p-2">Update Profile</h4>

          <form onSubmit={Updatepassword}>
          <div class="card-body ">
            <div className="form-outline">
              <label>Enter Name</label>
              <input
                type="text"
                className="form-control"
                value={cname}
                onChange={(e) => setName(e.target.value)} required
              />
            </div>
            <div className="form-outline">
              <label>Enter Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)} required
              />
            </div>
          
            <div className="form-outline">
              <label>Enter Address</label>
              <input
                type="text"
                className="form-control"
                value={address}
                onChange={(e) => setAddress(e.target.value)} required
              />
            </div>
            <div className="form-outline">
              <label>Enter Phone</label>
              <input
                type="text"
                className="form-control"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}   pattern="[0-9]{10}" required
              />
            </div>
            <div className="form-outline">
              <label>Choose Comapny image</label>
              <input type="file" className="form-control" onChange={Company} required/>
            </div>
          </div>
          <div className="py-2">
            <Link
              className="btn btn-success p-2 me-3 float-end"
              type="submit"
              
            >
              Update
            </Link>
          </div>
          </form>
        </div>
      </div>
    </div>
  );
}
