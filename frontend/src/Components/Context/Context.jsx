import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import Axios from 'axios'
import { useEffect } from 'react'

export let My_Context=createContext()
function Context({children}) {

  let [OriginalUrl,setOriginalUrl]=useState("")
  let [CustomCode,setCustomCode]=useState("")
  let [ShortUrl,setShortUrl]=useState("")

  

  //SENDING URL
  async function SendingUrl(e) {
    e.preventDefault()
    try{
      let SendUrl=await Axios.post('http://localhost:8000/api/GettingUrl',{OriginalUrl,CustomCode})
      alert(SendUrl.data.message)
    }
    catch(err){
      console.log(err.response?.data?.message||err.message)
    }
  }

  let [AllLinks,setAllLinks]=useState([])
  async function GetAllLinks() {
    let GetLinks=await Axios.get('http://localhost:8000/api/GetLinks')
    setAllLinks(GetLinks.data.data)
  }

  useEffect(()=>{
    GetAllLinks()
  },[])
    
  return (
    <>
    <My_Context.Provider value={{SendingUrl,OriginalUrl,setOriginalUrl,CustomCode,setCustomCode,AllLinks}}>
    {children}
    </My_Context.Provider>
    </>
  )
}

export default Context