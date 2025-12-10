import { Link } from "react-router-dom";
import { FiFacebook, FiInstagram, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-navy text-white mt-16 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* About */}
        <div>
          <h3 className="text-xl font-semibold mb-4">RealEstatePro</h3>
          <p className="text-softgray">
            Helping people find their dream home with trusted property deals and expert guidance.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-medium mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/listings" className="hover:text-teal">Listings</Link></li>
            <li><Link to="/agents" className="hover:text-teal">Agents</Link></li>
            <li><Link to="/about" className="hover:text-teal">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-teal">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-medium mb-4">Contact</h3>
          <p>Indirapuram, Ghaziabad</p>
          <p>Phone: 9818900012</p>
          <p>Email: associatesradhemohan@gmail.com</p>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-medium mb-4">Newsletter</h3>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 rounded-lg text-charcoal"
            />
            <button className="px-4 py-2 bg-teal text-white rounded-lg hover:bg-teal/90">
              Go
            </button>
          </div>

          <div className="flex gap-4 mt-4 text-xl">
            <FiFacebook className="hover:text-teal cursor-pointer" />
            <FiInstagram className="hover:text-teal cursor-pointer" />
            <FiLinkedin className="hover:text-teal cursor-pointer" />
          </div>
        </div>
      </div>

      <p className="text-center text-sm mt-10 text-softgray">
        © 2024 RealEstatePro. All Rights Reserved.
      </p>
    </footer>
  );
}
