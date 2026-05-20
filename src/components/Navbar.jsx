import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Listings", path: "/listings" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b z-50">

      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="text-lg font-semibold tracking-tight">
          Estate<span className="text-blue-600">Hub</span>
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="hover:text-black transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link
          to="/listings"
          className="hidden md:inline-block bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition"
        >
          Browse Homes
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">

          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className="block text-gray-700"
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/listings"
            onClick={() => setOpen(false)}
            className="block bg-blue-600 text-white text-center py-2 rounded-xl"
          >
            Browse Homes
          </Link>

        </div>
      )}

    </nav>
  );
}