import React from "react"
import { Nav } from "./components/Nav.jsx"
import { Signup } from "./pages/Signup.jsx"
import { Login } from "./pages/Login.jsx"
import { Route, Routes } from "react-router-dom"

import { Dashboard } from "./pages/Dashboard.jsx"

function App() {
  return (
    <div className="bg-black h-screen text-white">
      <Nav />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
    </div>
  )
}

export default App
