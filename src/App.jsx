import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Books } from "./compantes/Books";
import { Navbar } from "./compantes/Navbar";
import { Home } from "./compantes/Home";
import { Contact } from "./compantes/Contact";
import { Register } from "./compantes/Register.jsx";
function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/books" element={<Books/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
    </BrowserRouter>
  )
}
export default App;

