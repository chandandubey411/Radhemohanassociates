import { Link } from "react-router-dom";
import { FiX } from "react-icons/fi";

export default function MobileNav({ open, onClose, navItems }) {
  return (
    <div
      className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity ${
        open ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
      aria-hidden={!open}
      onClick={onClose}
    >
      <aside
        className={`absolute top-0 left-0 h-full w-72 bg-white shadow-medium p-6 transform transition-transform ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
        aria-label="Mobile Navigation Menu"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-navy">Menu</h2>
          <button arial-label="Close menu" onClick={onClose}>
            <FiX className="text-2xl" />
          </button>
        </div>

        <nav className="flex flex-col gap-4 text-base">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="py-2 text-charcoal hover:text-teal"
              onClick={onClose}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 flex flex-col gap-4">
          <Link
            to="/login"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-300 text-center hover:bg-gray-100"
          >
            Login
          </Link>
          <Link
            to="/signup"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-teal text-white text-center"
          >
            Sign Up
          </Link>
        </div>
      </aside>
    </div>
  );
}
