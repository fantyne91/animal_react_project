import React from 'react'
import { Link } from "react-router-dom";

 const Nav = () => {
  return (
    <nav className="w-full h-16 bg-blue-500 flex items-center justify-center gap-8 text-white">
      <Link to="/">Home</Link>
      <Link to="/animals">Animales</Link>
      <Link to= "/dashboard">Perfil</Link>
    </nav>
  );
}

export default Nav;
