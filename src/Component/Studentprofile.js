import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function Studentprofile() {

    const [email, setEmail] = useState("")
    const [address, setAddress] = useState("")
    const [phone, setPhone] = useState("")
    const [sname, setName] = useState("")
    const [skill, setSkill] = useState("")


    useEffect(() => {
        Getstudent()
    }, [])

    function Updatepassword() {
        const rid = sessionStorage.getItem("UserId")
        const data = {  email, address, phone, sname, rid, skill }
        axios.put("http://localhost:8080/Updateprofile", data)
            .then((res) => {
                toast.success(res.data)
                Getstudent()
            })
            .catch((err) => {
                toast.error("Error", err)
            })
    }

    function Getstudent() {
        const sid = sessionStorage.getItem("UserId")

        axios.get(`http://localhost:8080/getstudentid/${sid}`)
            .then((res) => {
                setAddress(res.data.address)
                setEmail(res.data.email)
                setName(res.data.sname)
                setPhone(res.data.phone)
                setSkill(res.data.skill)
            })
    }



    return (
        <div>
            <div className="col-sm-8 mt-5 offset-2">
                <div className="card">
                    <h4 className='text-center p-2'>Update Profile</h4>

                    <div class="card-body ">
                        <div className="form-outline">
                            <label>Enter Name</label>
                            <input type="text" className='form-control'
                                value={sname}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div className="form-outline">
                            <label>Enter  Email</label>
                            <input type="text" className='form-control'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                     
                        <div className="form-outline">
                            <label>Enter  Address</label>
                            <input type="text" className='form-control'
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                            />
                        </div>
                        <div className="form-outline">
                            <label>Enter  Phone</label>
                            <input type="text" className='form-control'
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)} pattern="[0-9]{10}"       title="Only 10 digits are allowed!"
                            />
                        </div>
                        <div className="form-outline">
                            <label>Enter  Skill</label>
                            <input type="text" className='form-control'
                                value={skill}
                                onChange={(e) => setSkill(e.target.value)}
                            />
                        </div>

                    </div>
                    <div className='py-2'>
                        <Link className="btn btn-success p-2 me-3 float-end" type='submit' onClick={Updatepassword}>Update</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
