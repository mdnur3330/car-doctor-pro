import Link from "next/link";
import React from "react";
import { FaUser, FaBell, FaMoon } from "react-icons/fa";

export default function Settings() {
  return (
    <div className="p-4 sm:p-6 min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      {/* Header */}
      <div className="bg-white shadow-md rounded-2xl p-6 mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 flex items-center gap-2">
          ⚙️ Settings
        </h1>
        <Link
          href="/dashboard"
          className="text-blue-600 hover:text-blue-800 hover:underline font-semibold transition"
        >
          ← Back to Dashboard
        </Link>
      </div>

      {/* Settings Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* Profile Settings */}
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 bg-blue-100 rounded-full">
              <FaUser className="text-blue-500 text-xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700">Profile</h3>
          </div>
          <p className="text-gray-600 mb-5 text-sm">
            Update your personal information
          </p>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition"
            />
            <button className="w-full py-2 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition">
              Save Changes
            </button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 bg-yellow-100 rounded-full">
              <FaBell className="text-yellow-500 text-xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700">
              Notifications
            </h3>
          </div>
          <p className="text-gray-600 mb-5 text-sm">
            Manage how you receive alerts
          </p>

          <div className="space-y-4">
            {["Email Notifications", "SMS Alerts", "Push Notifications"].map(
              (label, i) => (
                <label
                  key={i}
                  className="flex items-center justify-between text-gray-700 text-sm font-medium"
                >
                  <span>{label}</span>
                  <input
                    type="checkbox"
                    className="h-5 w-5 accent-yellow-500 cursor-pointer"
                  />
                </label>
              )
            )}
          </div>
        </div>

        {/* Theme Settings */}
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 bg-purple-100 rounded-full">
              <FaMoon className="text-purple-500 text-xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700">Theme</h3>
          </div>
          <p className="text-gray-600 mb-5 text-sm">
            Choose your preferred theme
          </p>

          <select className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-purple-400 outline-none transition">
            <option value="light">🌞 Light Mode</option>
            <option value="dark">🌙 Dark Mode</option>
            <option value="system">💻 System Default</option>
          </select>
        </div>
      </div>
    </div>
  );
}
