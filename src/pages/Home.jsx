import React from "react";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Project from "../components/Project";
import Education from "../components/Education";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";




const  Home = () => {
  return (
    <div className="bg-gradient-to-br from-[#020617] via-[#0a0f2c] to-[#020617] text-white">

      <section id="home"><Hero /></section>
      <section id="about"><About/></section>
      <section id="skills"><Skills/></section>
      <section id="projects"><Project /></section>
      <section id="education"><Education/></section>
      <section id="contact"><Contact/></section>
      <Footer/>

    </div>
  );
};

export default Home;