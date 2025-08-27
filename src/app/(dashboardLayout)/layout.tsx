"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import {
  FaHome,
  FaUsers,
  FaShoppingCart,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaSearch,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-slate-900 text-gray-200 flex flex-col shadow-lg transform transition-transform duration-300 z-50
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 md:static`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-center border-b border-slate-700">
          <Link href="/" className="text-2xl font-bold text-[#FF3811]">
            Car-Doctor
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {[
            { href: "/dashboard", icon: <FaHome />, label: "Dashboard" },
            { href: "/dashboard/customer", icon: <FaUsers />, label: "Customers" },
            { href: "/dashboard/order", icon: <FaShoppingCart />, label: "Orders" },
            { href: "/dashboard/settings", icon: <FaCog />, label: "Settings" },
          ].map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              onClick={() => setIsOpen(false)} // মোবাইলে ক্লিক করলে sidebar বন্ধ হবে
              className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition group"
            >
              <span className="text-lg group-hover:text-[#FF3811]">
                {item.icon}
              </span>
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-700">
          <button
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#FF3811] text-white hover:bg-red-600 transition cursor-pointer"
            onClick={() => signOut()}
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Main Area */}
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-6 shadow-sm">
          <div className="flex items-center gap-4">
            {/* Hamburger Button (Mobile Only) */}
            <button
              className="md:hidden text-gray-600"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
            <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <FaSearch className="absolute left-3 top-2.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FF3811]"
              />
            </div>
            <button className="relative">
              <FaBell className="text-gray-500 text-lg" />
              <span className="absolute -top-1 -right-1 bg-[#FF3811] text-white text-xs px-1.5 py-0.5 rounded-full">
                3
              </span>
            </button>
            <div className="w-10 h-10 rounded-full bg-gray-300"></div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto bg-gray-50">
          {/* Stats Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6 shadow hover:shadow-md border-l-4 border-[#FF3811]">
              <h2 className="text-sm text-gray-500">Total Orders</h2>
              <p className="text-2xl font-bold text-gray-800 mt-2">1,240</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow hover:shadow-md border-l-4 border-[#FF3811]">
              <h2 className="text-sm text-gray-500">Customers</h2>
              <p className="text-2xl font-bold text-gray-800 mt-2">320</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow hover:shadow-md border-l-4 border-[#FF3811]">
              <h2 className="text-sm text-gray-500">Revenue</h2>
              <p className="text-2xl font-bold text-gray-800 mt-2">$12,800</p>
            </div>
          </div>

          {/* Dynamic Content */}
          <div className="bg-white rounded-xl p-6 shadow">{children}</div>
        </main>
      </div>
    </div>
  );
}
