import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function Uploadjob() {

  const [jobname, setName] = useState("")
  const [description, setDesc] = useState("")
  const [location, setLoc] = useState("")
  const [education, setEducation] = useState("")
  const [emptype, setEmptype] = useState("")
  const [skill, setSkill] = useState("")
  const [list, setList] = useState([]);

  useEffect(() => {
    Getjobs()
  })

  function handlisubmit(e) {
    debugger
    e.preventDefault();
    const cid = sessionStorage.getItem("UserId")

    const data = { jobname, description, location, education, emptype, skill };

    axios
      .post(`http://localhost:8080/Jobpost/${cid}`, data)
      .then((res) => {
        toast.success("Job Post Successfully")
        Clearall()
      })
      .catch((err) => {
        toast.error("Failed")
      })
  }

  function Getjobs() {
    debugger
    const compid = sessionStorage.getItem("UserId")
    axios
      .get(`http://localhost:8080/getalljob/${compid}`)
      .then((res) => {
        setList(res.data)

      })
      .catch((err) => {
        toast.error("Error")
      })
  }

  function Clearall() {
    setName("")
    setDesc("")
    setEducation("")
    setEmptype("")
    setLoc("")
    setSkill("")
  }


  return (
    <div>
      <div className="card p-2 col-sm-8 mx-auto mt-5 ">
        <h4 className='text-center'>Upload Job</h4>

        <div className="p-2">
          <label className="form-label">Job Name</label>
          <input
            type="text"
            className="form-control"
            value={jobname}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="p-2">
          <label className="form-label">Job Description</label>
          <input
            type="text"
            className="form-control"
            value={description}
            onChange={(e) => setDesc(e.target.value)}

          />
        </div>

        <div className="p-1">
          <label className="form-label">Job Location</label>
          <input
            type="text"
            className="form-control"
            value={location}
            onChange={(e) => setLoc(e.target.value)}
          />
        </div>
        <div className="p-1">
          <label className="form-label">Education</label>
          <input
            type="text"
            className="form-control"
            value={education}
            onChange={(e) => setEducation(e.target.value)}
          />
        </div>
        <div className="p-1">
          <label className="form-label">Employment Type</label>
          <input
            type="text"
            className="form-control"
            value={emptype}
            onChange={(e) => setEmptype(e.target.value)}
          />
        </div>
        <div className="p-1">
          <label className="form-label">Skill</label>
          <input
            type="text"
            className="form-control"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          />
        </div>


        <div className='py-1'>
          <Link className="btn btn-primary p-2 float-end" onClick={handlisubmit}>Submit</Link>
        </div>
      </div>

      <div className=" p-2 col-sm-8 mx-auto mt-5">
        <div className="card">
          <div className=" text-center bg-success text-white">
            <h4 className="text-center mt-2">Added Job</h4>
          </div>
        </div>
        <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
          <thead>
            <tr>
              <th>Company</th>
              <th>Job Title</th>
              <th>Description</th>
              <th>Location</th>
              <th>Education</th>
              <th>Employment Type</th>
              <th>Skill</th>
            </tr>
          </thead>
         
          <tbody>
          {list.map((item, index) => (
            <tr key={index}>
              <td>{item.company.cname}</td>
              <td>{item.jobname}</td>
              <td>{item.description}</td>
              <td>{item.location}</td>
              <td>{item.education}</td>
              <td>{item.emptype}</td>
              <td>{item.skill}</td>

            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
