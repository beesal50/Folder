import React, { useState } from "react";
import Logo from "../assets/logo.png";
import { navItems } from "../constants";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleNavbar = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="text-sm sticky top-0 z-50 px-4 md:px-8 lg:px-16 py-2 backdrop-blur-lg border-b border-neutral-700/80 flex justify-between items-center">
      {/* Logo */}
      <div className="flex justify-center items-center space-x-2">
        <img className="h-12 w-12" src={Logo} alt="Logo" />
        <a href="#" className="font-semibold">
          VirtualR
        </a>
      </div>

      {/* Desktop Navigation */}
      <ul className="hidden lg:flex space-x-8">
        {navItems.map((item, index) => (
          <li key={index}>
            <a
              href={item.href}
              className="hover:text-orange-500 transition duration-200"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Desktop Auth Buttons */}
      <div className="hidden lg:flex space-x-8 items-center">
        <a
          className="p-2 border rounded-md hover:border-orange-500 transition"
          href="#"
        >
          Sign In
        </a>
        <a
          className="p-2 rounded-md bg-gradient-to-r from-orange-500 to-orange-800 text-white hover:opacity-90 transition"
          href="#"
        >
          Create an account
        </a>
      </div>

      {/* Mobile Menu Toggle */}
      <button onClick={toggleNavbar} className="lg:hidden md:flex text-white">
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-black/90 py-4 px-6 text-white">
          <ul className="space-y-2">
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className="no-underline flex justify-center py-2 border-b border-white/10 hover:text-orange-600 transition duration-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Auth Buttons */}
          <div className=" pt-4 flex space-x-6 justify-center">
            <a
              className="border rounded-md px-3 py-2 hover:border-amber-700  transition duration-200"
              href="#"
            >
              Sign In
            </a>
            <a
              className="border hover:border-amber-700 rounded-md px-3 py-2 transition duration-200"
              href="#"
            >
              Create an account
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
