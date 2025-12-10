import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import MobileNav from "./MobileNav";
import logo from "../../images/logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Home", to: "/" },
    { label: "Listings", to: "/listings" },
    { label: "Agents", to: "/agents" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-soft">
        <div className="w-full mx-auto flex items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="Radhe Mohan Associates Logo"
              className="h-auto w-24 object-contain"
            />
            <span className="text-xl font-semibold text-navy">
              Radhe Mohan<span className="text-teal"> Associates</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive ? "text-teal" : "text-charcoal hover:text-teal"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Side Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/login"
              className="px-4 py-2 text-sm rounded-lg border border-gray-300 hover:bg-gray-100 transition"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="px-5 py-2 text-sm bg-teal text-white rounded-lg shadow hover:bg-teal/90 transition"
            >
              Sign Up
            </Link>
          </div>

          <a
            href="tel:+919818900012"
            className="ml-4 hidden md:inline-flex items-center gap-3 bg-teal text-white font-semibold px-4 py-2 rounded-lg shadow-lg "
          >
            Contact us :- 9818900012
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl text-charcoal"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <FiMenu />
          </button>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      <MobileNav
        open={open}
        onClose={() => setOpen(false)}
        navItems={navItems}
      />
    </>
  );
}
