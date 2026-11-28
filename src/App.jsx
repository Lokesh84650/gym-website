import React, { useEffect } from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Programs from "./Components/Programs";
import Trainers from "./Components/Trainers";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import "./App.css";
import "./Components/styles/Navbar.css";


const App = () => {

  useEffect(()=>{
    const revealElements = document.querySelectorAll(".reveal");
    const handleScroll =()=>{
      revealElements.forEach((el)=>{
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) el.classList.add("active");
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    })
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Programs/>
      <Trainers/>
      <Contact/>
      <Footer/>
    </div>
  );
};

export default App;