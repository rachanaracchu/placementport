import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Jobnotification() {
  const [list, setList] = useState([]);

  useEffect(() => {
    gettestlink()
  })

  function gettestlink() {
    const id = sessionStorage.getItem("UserId")
    axios.get(`http://localhost:8080/gettestbystudentid/${id}`)
      .then((res) => {
        setList(res.data)
      })
      .catch((error) => {
        toast.error("failed")
      })
  }

  return (
    <div>
      <div className=" p-2 col-sm-8 mx-auto mt-5">
        <div className="card">
          <div className=" text-center bg-success text-white">
            <h4 className="text-center mt-2">Job Notification</h4>
          </div>
        </div>
        <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
          <thead>
            <tr>

              <th>Job Title</th>
              <th>Test Link</th>
              <th>Interview date</th>
              <th>Selected date</th>
              <th>Result</th>
            </tr>
          </thead>

          <tbody>
            {list.map((item, index) => (
              <tr key={index}>
                <td>{item.applyjob.uploadjoblist.jobname}</td>
                <td>{item.result === "Pending" ? item.testlink : ""}</td>
                <td>{item.result === "Progress" ? item.interviewdate : ''}</td>
                <td>{item.result === "Selected" ? item.selected : ''}</td>
                <td>{item.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
