import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedRooms from './components/FeaturedRooms';
import Events from './components/Events';
import Menu from './components/Menu';
import Contact from './components/Contact'; 
import Footer from './components/Footer';

import RoomsPage from './Pages/RoomsPage';
import EventsPage from './Pages/EventsPage';
import MenuPage from './Pages/MenuPage';
import BookingPage from './Pages/BookingPage';
import ScrollToTop from './components/ScrollToTop'; 


const App = () => {
  const [lang, setLang] = useState('en');

  return (
    <Router>
      <ScrollToTop /> {/* ✅ Scroll to top on route change */}
      <Navbar lang={lang} setLang={setLang} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero lang={lang} />
              <FeaturedRooms lang={lang} />
              <Events lang={lang} />
              <Menu lang={lang} />
              <Contact lang={lang} />
            </>
          }
        />
        <Route path="/rooms" element={<RoomsPage lang={lang} />} />
        <Route path="/events" element={<EventsPage lang={lang} />} />
        <Route path="/menu" element={<MenuPage lang={lang} />} />
        <Route path="/booking" element={<BookingPage lang={lang} />} />
      </Routes>
      <Footer lang={lang} />
    </Router>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
