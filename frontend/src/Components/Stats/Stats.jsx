import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'

function Stats() {
  let {Code}=useParams()
  let [newData,setnewData]=useState({})

  async function GetDatas() {
    let GetData=await axios.get(`http://localhost:8000/api/Stats/${Code}`)
    setnewData(GetData.data.data)
  }

  useEffect(()=>{
    GetDatas()
  },[])

  return (
    <>
    <div>
    <h6>{newData.OriginalUrl}</h6>
    </div>
    </>
  )
}

export default Stats