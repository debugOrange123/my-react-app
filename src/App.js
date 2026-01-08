import React from 'react'
import Navbar from './components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Linkedin from './pages/Linkedin/Linkedin';
import Projects from './pages/Projects/Projects';
import Resume from './pages/Resume/Resume';


const App = () => {

  const user = "Gurpreet";

  
  return (
    <div>
      <Navbar user = {user} />
      <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/linkedin" element={<Linkedin/>} />
      <Route path="/projects" element={<Projects/>} />
      <Route path="/resume" element={<Resume/>}></Route>
    </Routes>

    </div>
  )
}

export default App;
