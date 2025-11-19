import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Context from './Components/Context/Context'
import Home from './Pages/Home'
import Stats from './Components/Stats/Stats'

function App() {
  return (
    <>
    <BrowserRouter>
    <Context>
    <Routes>
    <Route path='/Home' element={<Home/>}/>  
    <Route path='/Stats/:Code' element={<Stats/>}/>
    </Routes>  
    </Context>   
    </BrowserRouter>
    </>
  )
}

export default App