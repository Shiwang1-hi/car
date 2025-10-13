import React from 'react'
import {Route,Routes} from "react-router-dom"
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const ContactPage = () => {
  return (
    <div>
        <Navbar/>
        <Contact/>
        <Footer/>
      
    </div>
  )
}

export default ContactPage
