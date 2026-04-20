import axios from 'axios'
import React, { useEffect, useState } from 'react' 
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { IoMdDownload } from "react-icons/io";

export default function Requestapplication() {

    const [list,setAlist]=useState([])

    useEffect(()=>{
        getrequestapplication()
    },[])

  function  getrequestapplication()
    {
        debugger
        const id=sessionStorage.getItem("UserId")
        axios.get(`http://localhost:8080/getallapplyjobs/${id}`)
        .then((res) => {
          setAlist(res.data);
          
        })
        .catch((err) => {
          toast.error("Error fetching student details");
        });
    }

  return (
 
    <div className='container'>
    <div className='card mt-4'>
    <div className='card-header text-center bg-success text-white '>
    <h4 >Request Application</h4>
    </div>
    </div>
    <div className='col-sm-12 mt-3 '>
    <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
    <thead>
    <tr>
    <th>Candidate Name</th>
    <th>Email</th>
    <th>Address</th>
    <th>Sslc</th>
    <th>Diploma/Puc</th>
    <th>Degree</th>
    <th>University</th>
    <th>Resume Download</th>
    <th>Test Link</th>
   
    </tr>
    </thead>
    <tbody>
    {
       list.map((item,index)=>(
           <tr key={index}>
             <td>{item.students.sname}</td>
             <td>{item.students.email}</td>
             <td>{item.students.address}</td>
             <td>{item.sslc}</td>
             <td>{item.diploma}</td>
             <td>{item.degree}</td>
             <td>{item.university}</td>
             <td><a href={item.resume} className="btn btn-primary" download><IoMdDownload /></a></td>
            <td>
          <Link className="btn btn-secondary" to={`/companydash/testlink/${item.ajid}`}>
             Test link
          </Link>
          </td>
        
           </tr>
       ))
    }
    </tbody>
    </table>
   </div>

    </div>
  )
}
