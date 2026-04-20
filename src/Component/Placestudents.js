import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

export default function Placestudents() {

    const [list,setAlist]=useState([])

    useEffect(()=>{
        getrequestapplication()
    },[])

  function  getrequestapplication()
    {
        debugger
        axios.get("http://localhost:8080/gettest")
        .then((res) => {
          setAlist(res.data);
          
        })
        .catch((err) => {
          toast.error("Error fetching student details");
        });
    }
  return (
    <div>
    <div className='container'>
    <div className='card mt-4'>
    <div className='card-header text-center bg-success text-white '>
    <h4 >Student's Placed In</h4>
    </div>
    </div>
    <div className='col-sm-12 mt-3 '>
    <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
    <thead>
    <tr>
    <th>Candidate Name</th>
    <th>Email</th>
    <th>Company</th>
    <th>Date</th>
   
    </tr>
    </thead>
    <tbody>
    {
       list.filter((item)=>item.result=='Selected')
       .map((item,index)=>(
           <tr key={index}>
             <td>{item.applyjob.students.sname}</td>
             <td>{item.applyjob.students.email}</td>
             <td>{item.applyjob.uploadjoblist.company.cname}</td>
             <td>{item.selected}</td>
             
        
           </tr>
       ))
    }</tbody>
    </table>
   </div>

    </div>
    </div>
  )
}
