import React from "react";
import { motion } from "framer-motion";

export default function App() {
  const sections = [
    {
      title: "Electronics",
      sub: [
        {
          name: "Mobiles",
          items: [
            { name: "iPhone 15", price: "$999", img: "https://via.placeholder.com/250x150?text=iPhone+15" },
            { name: "Samsung S24", price: "$899", img: "https://via.placeholder.com/250x150?text=Samsung+S24" },
            { name: "OnePlus 12", price: "$749", img: "https://via.placeholder.com/250x150?text=OnePlus+12" },
          ],
        },
        {
          name: "Laptops",
          items: [
            { name: "MacBook Air M3", price: "$1199", img: "https://via.placeholder.com/250x150?text=MacBook+Air+M3" },
            { name: "Dell XPS 15", price: "$1399", img: "https://via.placeholder.com/250x150?text=Dell+XPS+15" },
            { name: "HP Spectre", price: "$1099", img: "https://via.placeholder.com/250x150?text=HP+Spectre" },
          ],
        },
      ],
    },
    {
      title: "Clothes",
      sub: [
        {
          name: "Men",
          items: [
            { name: "T-Shirt", price: "$25", img: "https://via.placeholder.com/250x150?text=Men+T-Shirt" },
            { name: "Jeans", price: "$40", img: "https://via.placeholder.com/250x150?text=Men+Jeans" },
            { name: "Jacket", price: "$60", img: "https://via.placeholder.com/250x150?text=Men+Jacket" },
          ],
        },
        {
          name: "Women",
          items: [
            { name: "Dress", price: "$70", img: "https://via.placeholder.com/250x150?text=Women+Dress" },
            { name: "Top", price: "$30", img: "https://via.placeholder.com/250x150?text=Women+Top" },
            { name: "Skirt", price: "$35", img: "https://via.placeholder.com/250x150?text=Women+Skirt" },
          ],
        },
      ],
    },
    {
      title: "Shoes",
      sub: [
        {
          name: "Sneakers",
          items: [
            { name: "Nike Air Max", price: "$120", img: "https://via.placeholder.com/250x150?text=Nike+Air+Max" },
            { name: "Adidas UltraBoost", price: "$150", img: "https://via.placeholder.com/250x150?text=Adidas+UltraBoost" },
            { name: "Puma RS-X", price: "$100", img: "https://via.placeholder.com/250x150?text=Puma+RS-X" },
          ],
        },
        {
          name: "Formal",
          items: [
            { name: "Oxford", price: "$90", img: "https://via.placeholder.com/250x150?text=Oxford+Shoes" },
            { name: "Derby", price: "$85", img: "https://via.placeholder.com/250x150?text=Derby+Shoes" },
            { name: "Loafers", price: "$80", img: "https://via.placeholder.com/250x150?text=Loafers" },
          ],
        },
      ],
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      {/* ---------- HEADER ---------- */}
      <header className="flex justify-between items-center p-6 sticky top-0 bg-black/70 backdrop-blur-md z-50">
        <h1 className="text-2xl font-bold">ShopSphere</h1>
        <nav className="space-x-8">
          <a href="#electronics" className="hover:text-gray-300">Electronics</a>
          <a href="#clothes" className="hover:text-gray-300">Clothes</a>
          <a href="#shoes" className="hover:text-gray-300">Shoes</a>
        </nav>
      </header>

      {/* ---------- MAIN CONTENT ---------- */}
      <main className="space-y-16 px-8 pb-20">
        {sections.map((section, i) => (
          <div key={i} id={section.title.toLowerCase()}>
            <motion.h2
              className="text-3xl font-semibold mb-6 border-l-4 border-white pl-3"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {section.title}
            </motion.h2>

            {section.sub.map((sub, j) => (
              <div key={j} className="mb-10">
                <h3 className="text-xl font-medium mb-3">{sub.name}</h3>
                <div className="flex overflow-x-auto gap-6 pb-4">
                  {sub.items.map((item, k) => (
                    <motion.div
                      key={k}
                      whileHover={{ scale: 1.08 }}
                      className="bg-neutral-900 rounded-2xl shadow-lg min-w-[220px] cursor-pointer hover:shadow-xl transition"
                    >
                      <img src={item.img} alt={item.name} className="rounded-t-2xl w-full h-40 object-cover" />
                      <div className="p-4">
                        <h4 className="text-lg font-semibold">{item.name}</h4>
                        <p className="text-gray-400">{item.price}</p>
                        <button className="mt-2 bg-white text-black px-3 py-1 rounded-full font-semibold hover:bg-gray-300 transition">
                          Buy Now
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="text-center py-10 text-gray-400 border-t border-gray-800">
        © 2025 ShopSphere — Designed by Divyansh
      </footer>
    </div>
  );
}
