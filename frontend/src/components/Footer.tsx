import { Link } from "react-router-dom";
import { Package, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent-600 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <span>Fast<span className="text-accent-500">Track</span></span>
            </div>
            <p className="text-primary-200 mb-4">
              Fast and reliable parcel delivery across Kazakhstan and internationally.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-primary-200 hover:text-accent-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-primary-200 hover:text-accent-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-primary-200 hover:text-accent-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-primary-200 hover:text-accent-500 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/create-order" className="text-primary-200 hover:text-accent-500 transition-colors no-underline">
                  Create Delivery Order
                </Link>
              </li>
              <li>
                <Link to="/track" className="text-primary-200 hover:text-accent-500 transition-colors no-underline">
                  Track Parcel
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="text-primary-200 hover:text-accent-500 transition-colors no-underline">
                  Calculate Price
                </Link>
              </li>
              <li>
                <Link to="/insurance-claim" className="text-primary-200 hover:text-accent-500 transition-colors no-underline">
                  Insurance Claims
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-primary-200 hover:text-accent-500 transition-colors no-underline">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-200 hover:text-accent-500 transition-colors no-underline">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-200 hover:text-accent-500 transition-colors no-underline">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-200 hover:text-accent-500 transition-colors no-underline">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-200 hover:text-accent-500 transition-colors no-underline">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-accent-500 mt-0.5" />
                <span className="text-primary-200">
                  123 Delivery Street<br />
                  Almaty, Kazakhstan
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-accent-500" />
                <a href="tel:+77001234567" className="text-primary-200 hover:text-accent-500 transition-colors no-underline">
                  +7 700 123 4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-accent-500" />
                <a href="mailto:support@fasttrack.kz" className="text-primary-200 hover:text-accent-500 transition-colors no-underline">
                  support@fasttrack.kz
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-8 pt-8 text-center text-primary-300">
          <p>&copy; 2025 FastTrack. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
