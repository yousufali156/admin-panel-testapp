"use client";

import { useState } from "react";

const categories = [
  "Fruits",
  "Vegetables",
  "Dairy",
  "Snacks",
  "Drinks",
  "Meat",
];

const products = [
  { id: 1, name: "Fresh Apples", price: 120, image: "🍎" },
  { id: 2, name: "Banana", price: 60, image: "🍌" },
  { id: 3, name: "Milk", price: 80, image: "🥛" },
  { id: 4, name: "Tomato", price: 40, image: "🍅" },
  { id: 5, name: "Eggs", price: 150, image: "🥚" },
  { id: 6, name: "Chips", price: 30, image: "🍟" },
];

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-50">
     
      {/* SEARCH */}
      <div className="p-4 max-w-4xl mx-auto">
        <input
          type="text"
          placeholder="Search for groceries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border rounded-xl outline-green-500"
        />
      </div>

      {/* CATEGORIES */}
      <section className="px-4 max-w-4xl mx-auto">
        <h2 className="font-bold text-lg mb-2">Categories</h2>

        <div className="flex gap-3 overflow-x-auto pb-3">
          {categories.map((cat, i) => (
            <button
              key={i}
              className="bg-green-100 text-green-700 px-4 py-2 rounded-full whitespace-nowrap"
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="p-4 max-w-4xl mx-auto">
        <h2 className="font-bold text-lg mb-3">Popular Items</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow rounded-xl p-4 text-center"
            >
              <div className="text-5xl mb-2">{item.image}</div>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-green-600 font-bold">৳ {item.price}</p>

              <button className="mt-2 bg-green-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-600">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-500 text-sm py-6">
        © 2025 Grocery App. All rights reserved.
      </footer>
    </main>
  );
}
