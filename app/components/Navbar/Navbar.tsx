"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart, Search } from "lucide-react";
import { Menubar } from "@radix-ui/react-menubar";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-green-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">

        {/* LOGO */}
        <Link href="/" className="text-xl font-bold flex items-center gap-2">
          🥬 <span>Grocery</span>
        </Link>

        {/* SEARCH BAR - Desktop */}
        <div className="hidden md:flex flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search food..."
              className="w-full pl-10 pr-4 py-2 rounded-lg text-black focus:outline-none"
            />
          </div>
        </div>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex gap-6 items-center">
          <Link href="/" className="hover:text-green-200">
            Home
          </Link>

          <Link href="/" className="hover:text-green-200">
          <Menubar/>
          </Link>

          <Link href="/shop" className="hover:text-green-200">
            Shop
          </Link>
          <Link href="/categories" className="hover:text-green-200">
            Categories
          </Link>
          <Link href="/contact" className="hover:text-green-200">
            Contact
          </Link>
        </div>

        {/* CART + MENU ICON */}
        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative">
            <ShoppingCart className="h-6 w-6" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-1.5 py-0.5 rounded-full">
              2
            </span>
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-green-700 px-4 pb-4 space-y-3">

          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 rounded-lg text-black focus:outline-none"
            />
          </div>

          <Link href="/" className="block py-1">
            Home
          </Link>
          <Link href="/shop" className="block py-1">
            Shop
          </Link>
          <Link href="/categories" className="block py-1">
            Categories
          </Link>
          <Link href="/contact" className="block py-1">
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
