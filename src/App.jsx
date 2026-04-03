import React from "react";
import "./App.jsx";
import "./App.css";
import Nav from "./Nav.jsx";
import About from "./About.jsx";
import Contact from "./contact.jsx";
import Footer from "./Footer.jsx";
import Products from "./Products.jsx";

const Boutique = () => {
  return (
    <div className="main-wrapper">
      <Nav />
      <About />
      <Products />
      <Contact />
      <Footer />
    </div>
  );
};

export default Boutique;
