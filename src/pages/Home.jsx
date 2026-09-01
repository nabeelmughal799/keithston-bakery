import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import TopProducts from '../components/TopProducts';
import OffSection from '../components/OffSection';
import ExploreMore from '../components/ExploreMore';
import AboutUs from '../components/AboutUs';
import FeaturedTreats from '../components/FeaturedTreats';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      {/* Header Section including Navbar and Hero */}
      <section className="header-section">
        <Header />
        <Hero />
      </section>

      {/* Main Content */}
      <TopProducts />
      <OffSection />
      <ExploreMore />
      <AboutUs />
      <FeaturedTreats />
      
      {/* Footer Section */}
      <Footer />
    </>
  );
}
