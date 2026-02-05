import React from 'react'
import Navbar from'./componants/Navbar/Navbar'
import Sidebar from'./componants/Sidebar/Sidebar'
import { Route, Routes } from 'react-router-dom'
import Orders from './pages/Orders/Orders'
import List from './pages/List/List'
import Add from './pages/Add/Add'


  import { ToastContainer } from 'react-toastify';
  

const App = () => {
  const url="http://localhost:4000"
  return (
    <div>
      <ToastContainer/>
      <Navbar/>
      <hr/>
      <div className='app-componant'>
        <Sidebar />
        <div className='main-content'>
        <Routes>
          <Route path="/add" element={<Add url={url}/>}/>
           <Route path="/list" element={<List url={url}/>}/>
            <Route path="/orders" element={<Orders url={url}/>}/>
        </Routes>
        </div>
      </div>
    </div>
  )
}

export default App
