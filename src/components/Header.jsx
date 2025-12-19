import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = ["/", "/about", "/menu", "/feedback"];

  return (
    <header className="fixed w-full z-50 bg-black/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-pink-400">BeCafe</h1>

        {/* Desktop Navigation */}
        <nav className="space-x-8 hidden md:flex">
          {links.map((path, i) => (
            <NavLink
              key={i}
              to={path}
              className={({ isActive }) =>
                `relative pb-1 transition duration-300
                ${isActive ? "text-aqua-400" : "text-white"}
                hover:text-aqua-400
                after:content-[''] after:absolute after:left-0 after:-bottom-1
                after:w-0 after:h-[2px] after:bg-[#00ffd5]
                hover:after:w-full after:transition-all after:duration-300`
              }
            >
              {path === "/" ? "Home" : path.replace("/", "").toUpperCase()}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black/90 backdrop-blur-md px-6 py-4 space-y-4">
          {links.map((path, i) => (
            <NavLink
              key={i}
              to={path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block text-lg transition
                ${isActive ? "text-aqua-400" : "text-white"}
                hover:text-aqua-400`
              }
            >
              {path === "/" ? "Home" : path.replace("/", "").toUpperCase()}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
