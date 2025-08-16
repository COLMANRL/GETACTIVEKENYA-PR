// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import your main components/pages
import HomePage from './components/Homepage'; // Your existing Homepage component
import Blogpage from './components/Blogpage';     // Assuming Blogpage is in src/pages
import Header from './components/Header';   // Assuming your navbar is in Header.jsx
import Footer from './components/Footer';
function App() {
  return (
    <Router>
      <div className="App">
        {/*
          The Header (or Navbar) component should be outside <Routes>
          so it appears on all pages.
        */}
        

        <Routes>
          {/*
            Define routes for your different pages.
            The "element" prop takes the component to render.
          */}
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<Blogpage />} />

          {/* Add more routes here for other pages if you have them */}
          {/* <Route path="/about" element={<AboutPage />} /> */}
        </Routes>
      </div>
      
    </Router>
  );
}

export default App;