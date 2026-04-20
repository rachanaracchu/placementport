import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

export default function Updatestudentpassword() {
    const [password, setPassword] = useState("")
    const [newpassword, setNewPassword] = useState("")
  
    function UpdatePassword(e) {
      e.preventDefault();
      debugger
      const rid = sessionStorage.getItem("UserId")
      const data = { password, rid }
      axios.put(`http://localhost:8080/updatestudentpassword/${newpassword}`, data)
        .then((res) => {
          toast.success(res.data)
          ClearAll()
        })
        .catch((err) => {
          toast.error("Invalid Old Password");
        });
    }
  
    function ClearAll() {
      setPassword("")
      setNewPassword("")
    }
  
    return (
      <div>
        <div className="col-sm-6 mt-5 offset-3">
          <div className="card">
            <h4 className='text-center p-2'>Update Password</h4>
  
            <form onSubmit={UpdatePassword}>
              <div className="card-body">
                <div className="form-outline">
                  <label>Enter Old Password</label>
                  <input type="password" className='form-control'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)} required/>
                </div>
              </div>
              <div className="card-body">
                <div className="form-outline">
                  <label>Enter New Password</label>
                  <input type="password" className='form-control'
                    value={newpassword}
                    onChange={(e) => setNewPassword(e.target.value)}  
                    pattern="^(?=.*[a-zA-Z]{3})(?=.*\d{3}).{6,}$"
                    title="Password must have at least 6 characters with 3 alphabets and 3 digits." required/>
                </div>
              </div>
              <div className='py-2'>
                <button className="btn btn-success p-2 me-3 float-end mb-2" type='submit'>Update</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    )
  }
  