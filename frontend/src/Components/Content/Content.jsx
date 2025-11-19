import React from 'react'
import { useContext } from 'react'
import { My_Context } from '../Context/Context'
import {Link} from 'react-router-dom'

function Content() {
  let {SendingUrl,OriginalUrl,setOriginalUrl,CustomCode,setCustomCode,AllLinks}=useContext(My_Context)
  return (
   <>
   <section className='container-fluid'>
   <div className="container">
   <div className="row">
   <div className="col-lg-6">
   
   <form onSubmit={(e)=>SendingUrl(e)}>
   <input type="url" className='form-control' placeholder='Enter The Url' onChange={(e)=>setOriginalUrl(e.target.value)} value={OriginalUrl} />

    <input type="text" placeholder='Enter The Code' onChange={(e)=>setCustomCode(e.target.value)} className='form-control' value={CustomCode} required />

   <input type="submit" className='btn btn-primary'/>
   </form>
   
   </div>
   </div>
   </div>
   </section>

   <section>
   {
    AllLinks.map((x,y)=>{
      return(
        <>
        <div>
        <h5>{x.CustomCode}</h5>
        <h5>{x.OriginalUrl}</h5>
        <a href={`http://localhost:8000/${x.CustomCode}`} target="_blank">
        {x.CustomCode}
          </a>
        <Link to={`/Stats/${x.CustomCode}`}></Link>
        </div>
        </>
      )
    })
   }
   </section>
   </>
  )
}

export default Content