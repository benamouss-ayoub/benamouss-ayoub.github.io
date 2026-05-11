import React from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import Summary from './components/Summary';
import WhatIDo from './components/WhatIDo';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Header />
      <Summary />
      <WhatIDo />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;