import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          RoomBooking
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li>
            <Link to="/" className="hover:text-gray-200">
              Home
            </Link>
          </li>

          <li>
            <Link to="/rooms" className="hover:text-gray-200">
              Rooms
            </Link>
          </li>

          <li>
            <Link to="/bookings" className="hover:text-gray-200">
              My Bookings
            </Link>
          </li>

          <li>
            <Link to="/login" className="hover:text-gray-200">
              Login
            </Link>
          </li>

          <li>
            <Link
              to="/register"
              className="bg-green text-blue-600 px-4 py-1 rounded hover:bg-gray-200"
            >
              Register
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-700">
          <ul className="flex flex-col items-center gap-4 py-4">

            <li>
              <Link to="/" onClick={() => setIsOpen(false)}>
                Home
              </Link>
            </li>

            <li>
              <Link to="/rooms" onClick={() => setIsOpen(false)}>
                Rooms
              </Link>
            </li>

            <li>
              <Link to="/bookings" onClick={() => setIsOpen(false)}>
                My Bookings
              </Link>
            </li>

            <li>
              <Link to="/login" onClick={() => setIsOpen(false)}>
                Login
              </Link>
            </li>

            <li>
              <Link to="/register" onClick={() => setIsOpen(false)}>
                Register
              </Link>
            </li>

          </ul>
        </div>
      )}
    </nav>
  );
}