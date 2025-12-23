import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Image from './pages/Image'; // Ensure this import exists and the path is correct
import NotFound from './pages/NotFound'; // Import NotFound component
import './App.css'; // Import global styles

const App = () => {
  return (
    <Router>
      <div className="app-container">
        {/* Consider adding a Header or Navigation component here */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/image" element={<Image />} />
            <Route path="*" element={<NotFound />} /> {/* Catch-all route for 404s */}
          </Routes>
        </main>
        {/* Consider adding a Footer component here */}
      </div>
    </Router>
  );
};

export default App;