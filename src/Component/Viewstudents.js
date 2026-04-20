import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Viewstudents() {
    const [list,setAlist]=useState([])

    useEffect(()=>{
        Viewstudents()
    })

    function Viewstudents()
    {
        axios.get("http://localhost:8080/getallstudents")
        .then((res)=>{
            setAlist(res.data)
        })
    }
  return (
    <div>
    <div className='container'>
    <div className='card mt-4'>
    <div className='card-header text-center bg-success text-white '>
    <h4 >View Students</h4>
    </div>
    </div>
    <div className='col-sm-12 mt-3 '>
    <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
    <thead>
    <tr>
    <th>Student Name</th>
    <th>Email</th>
    <th>Address</th>
    <th>Phone</th>
    <th>Skill</th>
    </tr>
    </thead>
    <tbody>
    {
       list.map((item,index)=>(
           <tr key={index}>
             
             <td>{item.sname}</td>
             <td>{item.email}</td>
             <td>{item.address}</td>
             <td>{item.phone}</td>
             <td>{item.skill}</td>
             
           </tr>
       ))
    }</tbody>
    </table>
   </div>

    </div>
    </div>
  )
}
