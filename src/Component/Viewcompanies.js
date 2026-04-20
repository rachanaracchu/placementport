import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Viewcompanies() {

  const [list, setAlist] = useState([])

  useEffect(() => {
    Viewcompanies()
  })

  function Viewcompanies() {
    axios.get("http://localhost:8080/getcompanies")
      .then((res) => {
        setAlist(res.data)
      })
  }

  return (
    <div>
      <div className='container'>
        <div className='card mt-4'>
          <div className='card-header text-center bg-success text-white '>
            <h4 >View Companies</h4>
          </div>
        </div>
        <div className='mt-3'>
          <div className="row py-2 mb-5">
            {list.reduce((rows, item, index) => {
              if (index % 3 === 0) {
                rows.push([]);
              }
              rows[rows.length - 1].push(
                <div key={index} className=" align-items-center col-sm-4">
                  <div className="card shadow mb-5">
                    <img src={item.image} alt="noimage" width={'auto'} height={'250'} />
                    <div className="text-center py-2">
                      <h5>Company: {item.cname}</h5>
                      <h5>Email: {item.email}</h5>
                      <h5>Address: {item.address}</h5>
                      <h5>Phone: {item.phone}</h5>
                    </div>
                  </div>

                </div>
              );
              return rows;
            }, []).map((row, rowIndex) => (
              <div key={rowIndex} className="row">
                {row}
              </div>
            ))}
          </div>

        </div>


      </div>
    </div>
  )
}
