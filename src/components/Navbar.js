import React from "react";
import './Navbar.css';


const Navbar = ({user}) => {
  return (
   
    <>
    <h1>welcome, {user}</h1>
    <nav className="navbar">
      <div className="nav-logo">My Portfolio App</div>
      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/projects">Projects</a></li>
        <li><a href="/linkedin">Linkedin Profile</a></li>
        <li><a href="/resume">Resume</a></li>

      </ul>

    
    </nav>
    
    </>
  );
};

export default Navbar;
