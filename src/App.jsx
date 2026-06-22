import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RestaurantProvider } from './context/RestaurantContext';
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Menu from "./pages/Menu.jsx";
import MenuCategory from "./pages/MenuCategory.jsx";
import Contact from "./pages/Contact.jsx";
import Dashboard from "./pages/Dashboard.jsx";


export default function App() {
  return (
    <RestaurantProvider>
      <BrowserRouter>
        <Navbar />
        <div style={{ minHeight: '75vh' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            
            {/* Nested Routing Configuration */}
            <Route path="/menu" element={<Menu />}>
              <Route path=":category" element={<MenuCategory />} />
            </Route>
            
            <Route path="/contact" element={<Contact />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
        <footer style={{ background: '#111', color: '#888', padding: '1.5rem', textAlign: 'center', marginTop: '2rem' }}>
          © 2026 BistroHub Inc. All rights reserved.
        </footer>
      </BrowserRouter>
    </RestaurantProvider>
  );
}