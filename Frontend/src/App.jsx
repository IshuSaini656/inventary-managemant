import React from 'react'
import Dashboard from '../Components/Dashboard/Dashboard'
import AddProduct from '../Components/Dashboard/addProduct'
import {Routes , Route } from "react-router-dom"
import Signup from '../Components/userLogin/Signup'
import Login from '../Components/userLogin/Login'
import Customtoaster from '../Components/global/Customtoaster'

function App() {
  return (
    <>
      <Customtoaster />
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  );
}

export default App