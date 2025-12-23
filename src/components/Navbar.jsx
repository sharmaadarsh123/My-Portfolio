import React, { useState } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full py-3 z-50 border-b border-white shadow-lg backdrop-blur-lg  transition-colors duration-300 ">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-2xl font-bold">MyPortfolio</div>
        <nav className="hidden md:flex items-center space-x-6 text-lg">
          <a href="#home" className="hover:text-teal-400">Home</a>
          <a href="#about" className="hover:text-teal-400">About</a>
          <a href="#skills" className="hover:text-teal-400">Skills</a>
          <a href="#contact" className="hover:text-teal-400">Contact</a>
         
        </nav>
        <div className="md:hidden flex items-center gap-4">
         
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <nav className="md:hidden flex flex-col items-center space-y-4 py-4 bg-white dark:bg-black transition-colors duration-300">
          <a href="#home" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#skills" onClick={() => setIsOpen(false)}>Skills</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
