import axios from "axios";
import { useState } from "react";
import { Container, Navbar } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


export default function Login() {

  const UserType = ["Admin","Company", "Student"];

  const [user, setUser] = useState("");
  const [userid, setUserid] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function Login(e) {
    debugger
    e.preventDefault();

    const data = {
      usertype: user,
      id: userid,
      password: password,
    };
      axios
        .post( 'http://localhost:8080/LoginVerify', data)
        .then((res) => {
   
          sessionStorage.setItem("UserId",userid)
          toast.success("Login Successfully")

          debugger;
          if (user === "Admin") {
            navigate("/Admindashboard/viewcompany");
          } else if (user === "Company") {
            navigate("/companydash/uploadjob");
          } else if (user === "Student") {
            navigate("/StudentDashboard/applyjob");
          }
          ClearAll();
        })
        .catch((err) => {
          console.log(err);
          toast.error("invalid")
        });
  }

  function ClearAll() {
    setPassword("");
    setUser("");
    setUserid("");
  }


  return (
    <div>
    <div className="loginbg ">
  
    <div className="offset-4">
      <div className=" col-sm-7 offset-4" style={{marginTop:"110px"}}>
        <div className="">
         
            <h3 className="card-title text-center p-2 text-white">Login Form</h3>
         
          <form onSubmit={Login}>
            <div className="card-body">
            <div className="form-group">
                <label className="form-label text-white">Usertype</label>
        
                <select
                className="form-select mb-3 text-center "
                value={user}
                onChange={(e) => setUser(e.target.value)}
                required
              >
                <option selected value="" hidden>
                  ----Select----
                </option>
                {UserType.map((user, index) => {
                  return (
                    <option key={index} value={user}>
                      {user}
                    </option>
                  );
                })}
              </select>
              </div>
              <div className="mb-3">
                <label className="form-label text-white">User Id</label>
                <input
                  type="text"
                  className="form-control"
                  value={userid}
                  onChange={(e) => setUserid(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label text-white">Password</label>
                <input
                  type="password"
                  className="form-control"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                 
                  title="Password must be at least 6 characters long"
                />
              </div>

              
            </div>
            <div className="p-2 d-flex justify-content-end">
              <button className="btn btn-primary" type="submit">
                Submit
              </button>
              <Link className="btn btn-danger mx-3" to="/" >
                Back
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
    </div>
  )
}
