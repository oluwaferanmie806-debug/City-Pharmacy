// components/Footer.jsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#eef1ff] border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & Description */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              CityPharmacy
            </h2>

            <p className="mt-4 text-sm text-gray-600 leading-6">
              Your trusted clinical partner, dedicated to providing accessible
              healthcare solutions for your family.
            </p>

            <div className="flex gap-3 mt-6">
              {/* Facebook */}
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-blue-600 hover:text-white transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07c0 5.03 3.66 9.2 8.44 9.93v-7.03H7.9v-2.9h2.54V9.84c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.25.2 2.25.2v2.48H15.2c-1.25 0-1.64.78-1.64 1.57v1.9h2.8l-.45 2.9h-2.35V22c4.78-.73 8.44-4.9 8.44-9.93z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-pink-600 hover:text-white transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.95 1.35a.85.85 0 1 1 0 1.7.85.85 0 0 1 0-1.7zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-900 mb-4">
              Shop
            </h3>

            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <Link href="#">All Medications</Link>
              </li>
              <li>
                <Link href="#">Wellness & Vitamins</Link>
              </li>
              <li>
                <Link href="#">Personal Care</Link>
              </li>
              <li>
                <Link href="#">Medical Supplies</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-900 mb-4">
              Company
            </h3>

            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <Link href="#">About Us</Link>
              </li>
              <li>
                <Link href="#">FAQ</Link>
              </li>
              <li>
                <Link href="#">Contact</Link>
              </li>
              <li>
                <Link href="#">Terms of Service</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-900 mb-4">
              Contact
            </h3>

            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-start gap-3">
                <span>📍</span>
                <span>123 Clinical Way, Health City</span>
              </li>

              <li className="flex items-center gap-3">
                <span>📞</span>
                <span>(555) 123 4567</span>
              </li>

              <li className="flex items-center gap-3">
                <span>✉️</span>
                <span>support@citypharmacy.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-gray-300">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center">
          <p className="text-xs text-gray-500">
            © 2024 CityPharmacy. Your trusted clinical partner.
          </p>
        </div>
      </div>
    </footer>
  );
}