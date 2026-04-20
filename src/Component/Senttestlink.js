import axios from 'axios'
import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'react-toastify';

export default function Senttestlink() {
    const params = useParams();
    const [testlink,setTest]=useState("")

    function Submit(){
        debugger
        const aid=params.aid
        const data={testlink}
        axios.post(`http://localhost:8080/Addtestlink/${aid}`,data)
        .then((res)=>{
            toast.success(res.data)
            Clearall()
        })
        .catch((res)=>{
          toast.error("Failed")
        })

        function Clearall()
        {
            setTest("")
        }
        
    }


  return (
   <div className="container">
   <div className='row'>
   <div className="col-sm-7 card p-2  mt-5 offset-2">
   <h4 className='text-center'>Test Details</h4>
   
       <div className="form-outline p-2">
       <label>Add Test link</label>
       <input
         type="text"
         className="form-control"
         value={testlink}
         onChange={(e)=>setTest(e.target.value)}
       />
       </div>
     
   <div>
    <Link className="btn btn-primary p-2 float-end" type='submit' onClick={Submit}>Submit</Link>
   </div>
 </div>


   </div>
   </div>
  )
}
