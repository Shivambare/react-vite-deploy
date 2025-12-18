import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="fixed w-full z-50 bg-black/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-pink-400">
          BeCafe
        </h1>

        {/* Navigation */}
        <nav className="space-x-8 hidden md:block">
          {["/", "/about", "/menu", "/feedback"].map((path, i) => (
            <NavLink
              key={i}
              to={path}
              className={({ isActive }) =>
                `relative pb-1 transition duration-300
                ${isActive ? "text-aqua-400" : "text-white"}
                hover:
                after:content-[''] after:absolute after:left-0 after:-bottom-1
                after:w-0 after:h-[2px] after:bg-[#00ffd5]
                hover:after:w-full after:transition-all after:duration-300`
              }
            >
              {path === "/" ? "Home" : path.replace("/", "").toUpperCase()}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
