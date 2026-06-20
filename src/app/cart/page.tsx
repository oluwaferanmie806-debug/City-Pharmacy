"use client";
import React, { useState } from "react";
import {
  Minus,
  Plus,
  Trash2,
  ShieldCheck,
  ShoppingCart,
  Search,
  User,
  CreditCard,
  DollarSign,
  Radio,
} from "lucide-react";
import Navbar from "../components/Navbar";

// --- Mock Data ---
const INITIAL_ITEMS = [
  {
    id: "1",
    name: "Amoxicillin 500mg",
    subtitle: "Prescription Required • 30 Capsules",
    price: 24.5,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&auto=format&fit=crop&q=60", // Placeholder medication box
  },
  {
    id: "2",
    name: "Vitamin C 1000mg",
    subtitle: "Immune Support • 60 Tablets",
    price: 12.99,
    quantity: 2,
    image:
      "https://images.unsplash.com/photo-1616679911721-fe6eec14f7d9?w=150&auto=format&fit=crop&q=60", // Placeholder supplement bottle
  },
];

export default function CartPage() {
  const [items, setItems] = useState(INITIAL_ITEMS);

  // --- Handlers ---
  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      }),
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  // --- Calculations ---
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const estimatedTax = subtotal * 0.05; // Roughly matching the ~5% tax in the image
  const total = subtotal + estimatedTax;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans flex flex-col justify-between">
      {/* --- Navbar --- */}
      <Navbar />

      {/* --- Main Content Area --- */}
      <main className="max-w-7xl mx-auto w-full px-4 py-10 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Column: Shopping Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-2xl font-bold text-slate-900">
                Your Shopping Cart
              </h1>
              <a
                href="#"
                className="text-sm font-medium text-blue-600 hover:underline flex items-center gap-1"
              >
                &larr; Continue Shopping
              </a>
            </div>

            {/* Cart Items List */}
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4 shadow-sm"
                >
                  {/* Product Image */}
                  <div className="w-20 h-20 bg-slate-50 border border-slate-100 rounded-lg p-2 flex items-center justify-center flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain rounded"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-grow text-center sm:text-left">
                    <h3 className="font-semibold text-slate-900 text-base">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.subtitle}
                    </p>
                    <p className="text-sm font-bold text-blue-600 mt-2">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity & Delete Actions */}
                  <div className="flex items-center space-x-4 self-center sm:self-auto">
                    <div className="flex items-center border border-slate-300 rounded-lg bg-slate-50 overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-2 hover:bg-slate-200 text-slate-600 transition"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-sm font-semibold text-slate-800 min-w-[24px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-2 hover:bg-slate-200 text-slate-600 transition"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-slate-400 hover:text-red-500 p-1 transition"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}

              {items.length === 0 && (
                <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                  <p className="text-slate-500">Your cart is empty.</p>
                </div>
              )}
            </div>

            {/* Free Shipping Alert Banner */}
            {items.length > 0 && (
              <div className="bg-[#4ADE80] bg-opacity-90 text-slate-900 px-4 py-3 rounded-lg flex items-center space-x-3 text-sm font-medium">
                <svg
                  className="h-5 w-5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>
                  You qualify for{" "}
                  <strong className="font-bold">Free Express Shipping</strong>{" "}
                  on this order.
                </span>
              </div>
            )}
          </div>

          {/* Right Column: Order Summary */}
          {items.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm sticky top-24">
              <h2 className="text-lg font-bold text-slate-900 mb-5">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm pb-5 border-b border-slate-100">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-slate-900">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-emerald-600">Free</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Estimated Tax</span>
                  <span className="font-medium text-slate-900">
                    ${estimatedTax.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-5 mb-6">
                <span className="text-lg font-medium text-slate-900">
                  Total
                </span>
                <span className="text-3xl font-bold text-[#1E3A8A]">
                  ${total.toFixed(2)}
                </span>
              </div>

              <button className="w-full bg-[#0052CC] hover:bg-[#0043A4] text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition shadow-sm mb-4">
                <span>Proceed to Secure Checkout</span>
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </button>

              {/* Secure Checkout Trust Signal */}
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-emerald-600 uppercase tracking-wider">
                  <ShieldCheck className="h-4 w-4" />
                  SECURE 256-BIT SSL ENCRYPTED CHECKOUT
                </div>
                <p className="text-[11px] text-slate-500 leading-normal px-4">
                  Your health data and payment information are protected by
                  bank-level security protocols.
                </p>
                {/* Minimalist payment icons */}
                <div className="flex justify-center items-center space-x-3 pt-2 text-slate-400">
                  <CreditCard className="h-5 w-5" />
                  <DollarSign className="h-5 w-5" />
                  <Radio className="h-5 w-5" />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-[#EBF2FA] border-t border-slate-200 mt-20 text-slate-600 py-12 text-sm">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <span className="text-lg font-bold text-[#1E3A8A]">
              City<span className="text-[#2563EB]">Pharmacy</span>
            </span>
            <p className="text-xs text-slate-500 leading-relaxed">
              &copy; 2026 CityPharmacy. Your trusted clinical partner.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-3">Shop</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#" className="hover:underline">
                  Prescriptions
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Daily Health
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Vitamins
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-3">About Us</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#" className="hover:underline">
                  Our Pharmacists
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-3">Legal</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#" className="hover:underline">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
