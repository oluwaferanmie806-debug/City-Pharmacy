"use client";

import Image from "next/image";
import Navbar from "../components/Navbar";
import { useRouter } from "next/navigation";

const products = [
  {
    id: 1,
    name: "Ibuprofen 200mg Softgels",
    brand: "Bayer Health",
    price: "$12.49",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500",
    stock: true,
  },
  {
    id: 2,
    name: "Claritin Allergy Relief",
    brand: "Claritin",
    price: "$24.99",
    image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=500",
    stock: true,
  },
  {
    id: 3,
    name: "Naproxen 500mg",
    brand: "Generic Care",
    price: "$18.50",
    image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=500",
    stock: false,
  },
  {
    id: 4,
    name: "Advil Liqui-Gels",
    brand: "Advil",
    price: "$16.25",
    image: "https://images.unsplash.com/photo-1626716493137-b67fe9501e76?w=500",
    stock: true,
  },
  {
    id: 5,
    name: "Tylenol Extra Strength",
    brand: "Tylenol",
    price: "$14.99",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500",
    stock: true,
  },
  {
    id: 6,
    name: "Antihistamine Eye Drops",
    brand: "Bausch & Lomb",
    price: "$11.85",
    image: "https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=500",
    stock: true,
  },
];

export default function ShopPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="w-full lg:w-64">
            <div className="bg-white rounded-xl border p-5 sticky top-24">
              <h2 className="font-bold text-gray-800 mb-5">Filters</h2>

              <div className="mb-6">
                <h3 className="font-semibold mb-3">Category</h3>

                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Allergy
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked />
                    Pain Relief
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Cold & Flu
                  </label>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-3">Price Range</h3>

                <input type="range" min="0" max="200" className="w-full" />

                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>$0</span>
                  <span>$200+</span>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-3">Prescription</h3>

                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="rx" />
                    Required
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="radio" name="rx" defaultChecked />
                    Not Required
                  </label>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Brand</h3>

                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Bayer
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Advil
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Claritin
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Tylenol
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Header */}
            <div className="bg-white border rounded-xl p-5 mb-6 flex flex-col md:flex-row justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Pain Relief Medications
                </h1>

                <p className="text-gray-500">
                  Showing {products.length} medications
                </p>
              </div>

              <select className="border rounded-lg px-4 py-2">
                <option>Popularity</option>
                <option>Price Low - High</option>
                <option>Price High - Low</option>
                <option>Newest</option>
              </select>
            </div>

            {/* Products */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  onClick={() => router.push(`/shop/${product.id}`)}
                  className="bg-white rounded-xl border overflow-hidden hover:shadow-lg transition cursor-pointer"
                >
                  <div className="relative h-60">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />

                    <span
                      className={`absolute top-3 left-3 text-xs px-3 py-1 rounded-full ${
                        product.stock
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {product.stock ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>

                  <div className="p-4">
                    <p className="text-xs uppercase text-gray-400 mb-2">
                      {product.brand}
                    </p>

                    <h3 className="font-semibold text-gray-800 line-clamp-2">
                      {product.name}
                    </h3>

                    <p className="text-2xl font-bold text-blue-700 mt-3">
                      {product.price}
                    </p>

                    <button className="w-full mt-4 bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-medium">
                      Add To Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-10 gap-2">
              <button className="w-10 h-10 border rounded-lg">1</button>

              <button className="w-10 h-10 border rounded-lg">2</button>

              <button className="w-10 h-10 border rounded-lg">3</button>

              <button className="w-10 h-10 border rounded-lg">4</button>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-blue-800">CityPharmacy</h2>

            <p className="text-gray-500 mt-3">
              Your trusted online pharmacy partner.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>

            <ul className="space-y-2 text-gray-600">
              <li>Prescription Management</li>
              <li>Online Consultation</li>
              <li>Vaccinations</li>
              <li>Health Screening</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>

            <ul className="space-y-2 text-gray-600">
              <li>About Us</li>
              <li>FAQ</li>
              <li>Careers</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>

            <div className="bg-white border rounded-xl p-4">
              <p className="text-gray-500 text-sm">Emergency Support Line</p>

              <h4 className="font-bold text-lg mt-2">1-800-CITY-PHARM</h4>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// import Navbar from "../components/Navbar";

// export default function ShopPage() {
//   return (
//     <div className="min-h-screen w-full">
//       <Navbar />
//       <h1 className="text-4xl font-bold">Admin Shop Page</h1>
//       <p className="mt-4 text-lg text-gray-600">
//         Manage your shop products and inventory here.
//       </p>
//     </div>
//   );
// }
