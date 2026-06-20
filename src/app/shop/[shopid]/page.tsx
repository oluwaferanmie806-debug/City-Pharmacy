"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/app/components/Navbar";

const productImages = [
  "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800",
  "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800",
  "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=800",
];

const relatedProducts = [
  {
    id: 1,
    name: "Vitamin C 1000mg",
    price: "$15.50",
    image: "https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=500",
  },
  {
    id: 2,
    name: "Digital Thermometer",
    price: "$42.00",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500",
  },
  {
    id: 3,
    name: "Sterile Bandages",
    price: "$8.99",
    image: "https://images.unsplash.com/photo-1626716493137-b67fe9501e76?w=500",
  },
  {
    id: 4,
    name: "Probiotic Supplement",
    price: "$24.99",
    image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=500",
  },
];

export default function ShopDetailsPage() {
  const [selectedImage, setSelectedImage] = useState(productImages[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <span>Home</span>
          <span>/</span>
          <span>Shop</span>
          <span>/</span>
          <span className="text-blue-700 font-medium">Amoxicillin 500mg</span>
        </div>

        {/* Product Section */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="relative h-[500px] bg-white rounded-xl border overflow-hidden">
              <Image
                src={selectedImage}
                alt="product"
                fill
                className="object-cover"
              />
            </div>

            <div className="flex gap-3 mt-4">
              {productImages.map((img) => (
                <button
                  key={img}
                  onClick={() => setSelectedImage(img)}
                  className={`relative h-24 w-24 rounded-lg overflow-hidden border-2 ${
                    selectedImage === img
                      ? "border-blue-600"
                      : "border-gray-200"
                  }`}
                >
                  <Image src={img} alt="thumb" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
              Prescription Required
            </span>

            <h1 className="text-4xl font-bold mt-4">
              Amoxicillin Capsules 500mg
            </h1>

            <p className="text-gray-600 mt-4">
              Broad-spectrum antibiotic medication used for treating bacterial
              infections.
            </p>

            <div className="flex items-center gap-4 mt-6">
              <span className="text-5xl font-bold text-blue-700">$12.99</span>

              <span className="text-gray-400 line-through">$18.50</span>
            </div>

            {/* Dosage */}
            <div className="mt-8">
              <h3 className="font-semibold mb-3">Dosage Strength</h3>

              <div className="flex gap-3">
                <button className="border-2 border-blue-700 text-blue-700 px-5 py-2 rounded-lg">
                  500mg
                </button>

                <button className="border px-5 py-2 rounded-lg">250mg</button>
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-8">
              <h3 className="font-semibold mb-3">Quantity</h3>

              <div className="flex gap-4 items-center">
                <div className="flex border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    className="px-4 py-2"
                  >
                    -
                  </button>

                  <span className="px-5 py-2 border-x">{quantity}</span>

                  <button
                    onClick={() => setQuantity((prev) => prev + 1)}
                    className="px-4 py-2"
                  >
                    +
                  </button>
                </div>

                <button className="bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-800">
                  Add To Cart
                </button>
              </div>
            </div>

            {/* Safety */}
            <div className="mt-8 bg-blue-50 p-5 rounded-xl border">
              <h3 className="font-semibold text-blue-700">
                Verified by Pharmacists
              </h3>

              <p className="text-sm text-gray-600 mt-2">
                Every order is reviewed by our clinical team for safety and
                medication interactions.
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex gap-8 border-b overflow-x-auto">
            {["description", "usage", "side-effects", "warnings"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 capitalize whitespace-nowrap ${
                  activeTab === tab
                    ? "text-blue-700 border-b-2 border-blue-700"
                    : "text-gray-500"
                }`}
              >
                {tab.replace("-", " ")}
              </button>
            ))}
          </div>

          <div className="bg-white mt-6 p-6 rounded-xl border">
            {activeTab === "description" && (
              <p className="text-gray-600 leading-8">
                Amoxicillin is a penicillin antibiotic used to fight bacterial
                infections including pneumonia, bronchitis, ear infections and
                urinary tract infections.
              </p>
            )}

            {activeTab === "usage" && (
              <p className="text-gray-600 leading-8">
                Take exactly as prescribed by your healthcare provider. Complete
                the full treatment course.
              </p>
            )}

            {activeTab === "side-effects" && (
              <ul className="list-disc ml-6 text-gray-600 space-y-2">
                <li>Nausea</li>
                <li>Diarrhea</li>
                <li>Skin rash</li>
              </ul>
            )}

            {activeTab === "warnings" && (
              <p className="text-red-600">
                Do not take if you are allergic to penicillin antibiotics.
              </p>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold mb-8">
            Frequently Bought Together
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white border rounded-xl overflow-hidden hover:shadow-lg transition"
              >
                <div className="relative h-56">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-4">
                  <h3 className="font-medium">{product.name}</h3>

                  <p className="text-blue-700 font-bold mt-2">
                    {product.price}
                  </p>

                  <button className="w-full mt-4 bg-blue-700 text-white py-2 rounded-lg">
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
