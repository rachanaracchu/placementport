import { setSelectionRange } from '@testing-library/user-event/dist/utils';
import axios from 'axios';
import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'react-toastify';

export default function Uploadcv() {

  const params = useParams();
  const [sslc, setSslc] = useState("")
  const [diploma, setDiploma] = useState("")
  const [degree, setdegree] = useState("")
  const [university, setUniversity] = useState("")
  const [resume, setResume] = useState("")

  const Resume = (e) => {
    let file = e.target.files[0]
    const reader = new FileReader()
    reader.readAsDataURL(file);
    reader.onload = () => {
      setResume(reader.result)
    }

  }

  function Applyjob() {
    debugger
    const sid = sessionStorage.getItem("UserId");
    const jid = params.id
    const data = { sslc, diploma, degree, university, resume }
    axios.post(`http://localhost:8080/Applyjob/${jid}/${sid}`, data)
      .then((res) => {
        toast.success(res.data)
        clearall()
      })
      .catch((res) => {
        toast.error("Failed")
      })
  }

  function clearall() {
    setDiploma("")
    setResume("")
    setSslc("")
    setUniversity("")
    setdegree("")
  }

  return (
    <div>
      <div className="card p-2 w-50 mx-auto mt-5 ">
        <h4 className='text-center'>Upload Details</h4>

        <form onSubmit={Applyjob}>
          <div className='card-body'>
            <div className="form-outline p-2">
              <label>Enter 10 standard Percentage</label>
              <input
                type="text"
                className="form-control"
                value={sslc}
                onChange={(e) => setSslc(e.target.value)}
                required
              />
            </div>
            <div className="form-outline p-2">
              <label>Enter Puc/Diploma Percentage</label>
              <input
                type="text"
                className="form-control"
                value={diploma}
                onChange={(e) => setDiploma(e.target.value)}
                required
              />
            </div>
            <div className="form-outline p-2">
              <label>Enter Degree Percentage</label>
              <input
                type="text"
                className="form-control"
                value={degree}
                onChange={(e) => setdegree(e.target.value)}
                required
              />
            </div>
            <div className="form-outline p-2">
              <label>Enter University</label>
              <input
                type="text"
                className="form-control"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                required
              />
            </div>
            <div className="form-outline p-2">
              <label>Upload CV</label>
              <input
                type="file"
                className="form-control"
                onChange={Resume}
                required
              />
            </div>
          </div>
          <div>
            <button className="btn btn-primary p-2 float-end" type='submit'>Submit</button>
          </div>
        </form>

      </div>
    </div>
  )
}
