import React from 'react'
import  Nav from './components/Nav.jsx'
import './App.css'
import Animals from './pages/Animals.jsx'
import Home from './pages/Home.jsx'
import Vista from './pages/Vista.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { UserProvider } from './context/UserContext.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  return (
    
      <UserProvider>
        <BrowserRouter>
          <Nav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/animals" element={<Animals />} />
          <Route path="/vista/:id" element={<Vista />} />
          <Route path="/dashboard" element={<Dashboard/>} ></Route>
          </Routes>
        </BrowserRouter>
      </UserProvider>
    
  );
}

export default App
