import React from "react";
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="bg-yellow-400">
      <div className="max-w-[90rem] mx-auto px-6 py-4 grid grid-cols-3 items-center">
        
        {/* Logo */}
       <NavLink to="/" className="flex items-center">
  <img
    src="/logo.jpeg"
    className="w-14 h-14"
    alt="Logo"
  />
</NavLink>

        {/* Navigation */}
        <nav className="hidden md:flex items-center justify-center gap-8 text-sm font-medium text-black">
          <NavLink
            to="/product"
            className={({ isActive }) =>
              `hover:text-white ${
                isActive ? "text-white font-semibold" : "text-black"
              }`
            }
          >
            PRODUCT
          </NavLink>

          <NavLink
            to="/locks"
            className={({ isActive }) =>
              `hover:text-white ${
                isActive ? "text-white font-semibold" : "text-black"
              }`
            }
          >
            LOCKS
          </NavLink>

          <NavLink
            to="/ad-platform"
            className={({ isActive }) =>
              `hover:text-white ${
                isActive ? "text-white font-semibold" : "text-black"
              }`
            }
          >
            AD PLATFORM
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `hover:text-white ${
                isActive ? "text-white font-semibold" : "text-black"
              }`
            }
          >
            ABOUT US
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) =>
              `hover:text-white ${
                isActive ? "text-white font-semibold" : "text-black"
              }`
            }
          >
            LOGIN
          </NavLink>
        </nav>

        <div />
      </div>
    </header>
  );
}

export default Header;
