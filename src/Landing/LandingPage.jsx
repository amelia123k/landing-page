import React from "react";
import "./Landing.css";
import Nav from "./Nav";
import Hero from "./Hero";
import About from "./About";
import Services from "./Services";
import Team from "./Team";
const LandingPage = () => {
  return (
    <div className="page">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Team />
    </div>
  );
};

export default LandingPage;
