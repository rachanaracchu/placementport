import axios from 'axios';
import React, { useState } from 'react'
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Updatesjob() {

  const [list, setList] = useState([]);
  const [result, setResult] = useState("")
  const [interviewdate, setdate] = useState("")
  const [selected, setselected] = useState("")

  const [show, setShow] = useState(false)
  const [job, setjob] = useState(false)

  useEffect(() => {
    getAllByTest()
  }, [])

  function getAllByTest() {
    axios.get("http://localhost:8080/gettest")
      .then((res) => {
        setList(res.data)
      })
  }

  function Update(id) {
    const testid = id
    sessionStorage.setItem("testid", testid)
    setShow(true);
    setjob(false)
  }

  function jobupdate() {
    setjob(true)
    setShow(false);
  }

  function Submit() {
    debugger
    const id = sessionStorage.getItem("testid")
    const data = { result, interviewdate }
    axios.put(`http://localhost:8080/updateinterviewdate/${id}`, data)
      .then((res) => {
        alert(res.data)
        getAllByTest()
      })
      .catch((err) => {
        alert("Failed")
      })
  }

  function SubmitJob() {

    const id = sessionStorage.getItem("testid")
    const data = { result, selected }
    axios.put(`http://localhost:8080/updateselectstudent/${id}`, data)
      .then((res) => {
        toast.success(res.data)
        getAllByTest()
        clearall()
      })
      .catch((err) => {
        toast.error("Failed")
      })
  }

  function clearall() {
    setResult("")
    setdate("")
    setselected("")
  }

  return (
    <div>
      <div className=" p-2 col-sm-8 mx-auto mt-3">
        <div className="card">
          <div className=" text-center bg-success text-white">
            <h4 className="text-center mt-2">Job Updates</h4>
          </div>
        </div>
        <table className="table dtable-stripe table-hover text-center mt-4 shadow bg-white">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>interview date</th>
              <th>Result</th>
              <th>Update</th>
              <th>Selected</th>
            </tr>
          </thead>

          <tbody>
            {list.map((item, index) => (
              <tr key={index}>
                <td>{item.applyjob.students.sname}</td>
                <td>{item.interviewdate}</td>
                <td>{item.result}</td>
                <td> <Link className="btn btn-secondary" onClick={() => {

                  Update(item.testid);
                }}>
                  Update
                </Link></td>
                <td> <Link className="btn btn-secondary" onClick={jobupdate}>
                  Selected
                </Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {show && <div className="col-sm-6 offset-3">
        <div className="card">
          <div className="card-header bg-success">
            <h4 className='text-center text-white' >Update job</h4>
          </div>
          <div className="card-body">
            <div className="form-outline p-2">
              <label>Interview date</label>
              <input
                type="date"
                className="form-control"
                value={interviewdate}
                onChange={(e) => setdate(e.target.value)}
              /></div>
            <div className="form-outline p-2">
              <label>Job Result</label>
              <input
                type="text"
                className="form-control"
                value={result}
                onChange={(e) => setResult(e.target.value)}
              /></div>
          </div>
          <div className='py-2'>
            <Link className="btn btn-primary me-3 float-end" type='submit' onClick={Submit}>Submit</Link>
          </div>
        </div>
      </div>}

      {job && <div className="col-sm-6 offset-3">
        <div className="card">
          <div className="card-header bg-success">
            <h4 className='text-center text-white' >Update job</h4>
          </div>
          <div className="card-body">
            <div className="form-outline p-2">
              <label>Selected date</label>
              <input
                type="date"
                className="form-control"
                value={selected}
                onChange={(e) => setselected(e.target.value)}
              /></div>
            <div className="form-outline p-2">
              <label>Job Result</label>
              <input
                type="text"
                className="form-control"
                value={result}
                onChange={(e) => setResult(e.target.value)}
              />
            </div>
          </div>
          <div className='py-2'>
            <Link className="btn btn-primary me-3 float-end" type='submit' onClick={SubmitJob}>Submit</Link>
          </div>
        </div>
      </div>}
    </div>
  )
}