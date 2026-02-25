import React from 'react'
import UserDashboard from './User'
import MerchantPanel from './Merchant'
import AdminPanel from './Admin'
import Navbar from '../NoAccount/Navbar'
import Hero from '../NoAccount/HeroSection'
import Services from '../NoAccount/Services'
import Testimonials from '../NoAccount/Testimonials'
import Features from '../NoAccount/Feature'
import Footer from '../NoAccount/Footer'

const Home = () => {
  return (
    <>
    {/* <UserDashboard /> */}

    {/* <MerchantPanel /> */}

    {/* <AdminPanel /> */}

    <Navbar />
    <Hero />
    <Services />
    <Features />
    <Testimonials />
    <Footer />

    </>
  )
}

export default Home