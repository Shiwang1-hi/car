// src/pages/Home.jsx
import React from "react";
import Navbar from "../components/Navbar";
import HomeBanner from "../components/HomeBanner";
import HomeCar from "../components/HomeCar"
import Testimonial from "../components/Testimonial";
import Footer from "../components/Footer";



const Home = () => {
  return (
    <div>
      {/* Navbar */}
      <Navbar/>
     <HomeBanner/>
     <HomeCar/>
     <Testimonial/>
     <Footer/>

       
    </div>
  );
};

export default Home;
