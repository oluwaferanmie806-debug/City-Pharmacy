"use client";

import Link from "next/link";
import { Search, ShoppingCart, User } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b border-slate-200">
      <div className="max-w-[1600px] mx-auto h-24 px-6 lg:px-10 flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-12">
          {/* Logo */}
          <Link
            href="/"
            className="text-[2.5rem] font-bold text-[#0056A6] tracking-tight"
          >
            CityPharmacy
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            <Link
              href="/"
              className="text-[#0056A6] font-semibold text-2xl border-b-[3px] border-[#0056A6] pb-1"
            >
              Shop
            </Link>

            <Link
              href="/categories"
              className="text-slate-700 font-medium text-2xl hover:text-[#0056A6] transition"
            >
              Categories
            </Link>

            <Link
              href="/prescriptions"
              className="text-slate-700 font-medium text-2xl hover:text-[#0056A6] transition"
            >
              Prescriptions
            </Link>
          </nav>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-8">
          {/* Search */}
          <div className="hidden lg:flex items-center w-[500px] h-16 px-5 rounded-full bg-[#F4F6FB] border border-slate-200">
            <Search size={28} className="text-slate-400" />

            <input
              type="text"
              placeholder="Search medications..."
              className="w-full ml-4 bg-transparent outline-none text-xl placeholder:text-slate-400"
            />
          </div>

          {/* Cart */}
          <button className="relative">
            <ShoppingCart
              size={34}
              className="text-[#0056A6]"
              strokeWidth={2}
            />

            <span className="absolute -top-2 -right-2 flex items-center justify-center w-6 h-6 rounded-full bg-green-600 text-white text-xs font-semibold">
              2
            </span>
          </button>

          {/* User */}
          <button>
            <User size={32} className="text-[#0056A6]" strokeWidth={2} />
          </button>
        </div>
      </div>
    </header>
  );
}
