import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
export default function Applyjob() {

  const [list, setList] = useState([]) // skill
  const [slist, setsList] = useState([]) //all job 

  useEffect(() => {
    jobdetails()
    getskillbysid()
  }, [])

  function getskillbysid() {
    const id = sessionStorage.getItem("UserId")
    axios.get(`http://localhost:8080/getstudentbyid/${id}`)
      .then((res) => {
        setList(res.data.split(","))
      })
  }

  function jobdetails() {
    debugger
    axios.get("http://localhost:8080/getalljobs")
      .then((res) => {
        setsList(res.data)
      })
  }

  console.log(list);
  // const filterdata = slist.filter(item => item.skill.includes(list))

  const filterdata = slist.filter(item => {
    const jskill = item.skill.split(",");
    const result = list.some(sskill => {
      return jskill.some(skill => skill.trim().toLowerCase() === sskill.trim().toLowerCase());
    });
    return result;
  });

  return (
    <div className='col-sm-10 mt-5 offset-1 '>
      <div className="card">
        <div className=" text-center bg-success text-white">
          <h4 className="text-center mt-2">Job Apply</h4>
        </div>
      </div>
      <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
        <thead>
          <tr>
            <th>Company</th>
            <th>Job Title</th>
            <th>Job Description</th>
            <th>Employeement type</th>
            <th>Location</th>
            <th>Job Apply</th>
          </tr>
        </thead>
        <tbody>
          {
            filterdata.map((item, index) => (
              <tr key={index}>

                <td>{item.company.cname}</td>
                <td>{item.jobname}</td>
                <td>{item.description}</td>
                <td>{item.emptype}</td>
                <td>{item.location}</td>
                <td><Link className='btn btn-primary' to={`/studentdashboard/uploadcv/${item.jobid}`}>ApplyJob</Link></td>

              </tr>
            ))
          }</tbody>
      </table>


    </div>
  )
}