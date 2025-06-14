import { useState } from "react";
import { FaBars } from "react-icons/fa";
import LanguageSelector from "./LanguageSelector";
import { NavLink } from 'react-router-dom';

export default function Navbar({ lang, setLang }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive
      ? 'text-yellow-500 font-semibold border-b-2 border-yellow-500 pb-1 transition'
      : 'hover:text-yellow-500 transition';

  const links = (
    <>
      <NavLink to="/" className={linkClass} onClick={() => setMobileOpen(false)}>
        {lang === 'en' ? 'Home' : lang === 'al' ? 'Ballina' : 'Дома'}
      </NavLink>
      <NavLink to="/rooms" className={linkClass} onClick={() => setMobileOpen(false)}>
        {lang === 'en' ? 'Rooms' : lang === 'al' ? 'Dhomat' : 'Соби'}
      </NavLink>
      <NavLink to="/events" className={linkClass} onClick={() => setMobileOpen(false)}>
        {lang === 'en' ? 'Events' : lang === 'al' ? 'Evenimente' : 'Настани'}
      </NavLink>
      <NavLink to="/menu" className={linkClass} onClick={() => setMobileOpen(false)}>
        {lang === 'en' ? 'Menu' : lang === 'al' ? 'Menu' : 'Мени'}
      </NavLink>
      <a href="#contact" className="hover:text-yellow-500 transition" onClick={() => setMobileOpen(false)}>
        {lang === 'en' ? 'Contact' : lang === 'al' ? 'Kontakti' : 'Контакт'}
      </a>
    </>
  );

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Hotel Kicevo</h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 font-medium items-center">
          {links}
          <NavLink
            to="/booking"
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-4 py-2 rounded transition"
          >
            {lang === 'en' ? 'Book Now' : lang === 'al' ? 'Rezervo Tani' : 'Резервирај Сега'}
          </NavLink>
          <LanguageSelector lang={lang} setLang={setLang} /> {/* ✅ Added here */}
        </nav>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center space-x-4">
          <LanguageSelector lang={lang} setLang={setLang} />
          <button onClick={() => setMobileOpen(!mobileOpen)} className="text-2xl">
            <FaBars />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden px-4 pb-4 space-y-4 flex flex-col bg-white shadow">
          {links}
          <NavLink
            to="/booking"
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-4 py-2 rounded transition w-max"
            onClick={() => setMobileOpen(false)}
          >
            {lang === 'en' ? 'Book Now' : lang === 'al' ? 'Rezervo Tani' : 'Резервирај Сега'}
          </NavLink>
        </div>
      )}
    </header>
  );
}
