import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Viewjobs() {

  const [list, setAlist] = useState([])

  useEffect(() => {
    Viewjobs()
  }, [])

  function Viewjobs() {
    axios.get("http://localhost:8080/getalljobs")
      .then((res) => {
        setAlist(res.data)
      })
  }

  return (
    <div>
      <div className='container'>
        <div className='card mt-4'>
          <div className='card-header text-center bg-success text-white '>
            <h4 >View jobs</h4>
          </div>
        </div>
        <div className='col-sm-12 mt-3 '>
          <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Job name</th>
                <th>Decription</th>
                <th>Education</th>
                <th>Skill</th>
                <th>Employeement type</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              {
                list.map((item, index) => (
                  <tr key={index}>

                    <td>{item.company.cname}</td>
                    <td>{item.jobname}</td>
                    <td>{item.description}</td>
                    <td>{item.education}</td>
                    <td>{item.skill}</td>
                    <td>{item.emptype}</td>
                    <td>{item.location}</td>

                  </tr>
                ))
              }</tbody>
          </table>
        </div>

      </div>
    </div>
  )
}
