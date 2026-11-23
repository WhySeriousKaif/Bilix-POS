
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className="fixed top-4 left-0 w-full z-50 px-4">

      <header className="max-w-6xl mx-auto bg-white dark:bg-slate-900 shadow-lg rounded-full px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/bilix_logo.png"
            alt="Bilix"
            className="w-10 h-10 rounded-lg"
          />
          <span className="text-xl font-bold dark:text-white">
            Bilix
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 dark:text-white">
          <a href="/#features">Features</a>
          <a href="/#pricing">Pricing</a>
          <a href="/#why-us">Why Us</a>
          <a href="/#testimonials">Testimonials</a>
          <a href="/#faq">FAQ</a>
          {/* link will not load the entire page  */}
          <Link to="/contact">Contact Us</Link>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">

          <button onClick={toggleTheme} className="cursor-pointer">
            {darkMode ? <Sun /> : <Moon />}
          </button>

          <button onClick={() => navigate("/auth/login")} className="cursor-pointer">
            Sign In
          </button>

          <button
            onClick={() => navigate("/auth/register")}
            className="bg-blue-700 text-white px-4 py-2 rounded-full cursor-pointer"
          >
            Get Free Demo
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden dark:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </header>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 dark:text-white rounded-2xl shadow-lg p-5 mt-2 flex flex-col gap-4">

          <a href="/#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="/#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="/#why-us" onClick={() => setMenuOpen(false)}>Why Us</a>
          <a href="/#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
          <a href="/#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>

          <hr className="border-gray-300 dark:border-gray-600" />

          <button onClick={toggleTheme} className="flex items-center gap-2">
            {darkMode ? (
              <> <Sun size={18} /></>
            ) : (
              <><Moon size={18} /></>
            )}
          </button>

          <button onClick={() => {
            setMenuOpen(false);
            navigate("/auth/login");
          }}>
            Sign In
          </button>

          <button
            onClick={() => {
              setMenuOpen(false);
              navigate("/auth/register");
            }}
            className="bg-blue-700 text-white p-2 rounded-full"
          >
            Get Free Demo
          </button>

        </div>
      )}

    </div>
  );
};

export default Navbar;
