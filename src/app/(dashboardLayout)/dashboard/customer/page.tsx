import Link from "next/link";
import React from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCheckCircle,
  FaTimesCircle,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: "active" | "inactive";
}

const customers: Customer[] = [
  {
    id: 1,
    name: "Hamim",
    email: "ahidamimahid@gmail.com",
    phone: "01711111111",
    status: "active",
  },
  {
    id: 2,
    name: "Jahid",
    email: "ahidamim@gmail.com",
    phone: "01822222222",
    status: "inactive",
  },
  {
    id: 3,
    name: "Rabia",
    email: "amimabia@gmail.com",
    phone: "01933333333",
    status: "active",
  },
  {
    id: 4,
    name: "Aysah",
    email: "ysahamim@gmail.com",
    phone: "01644444444",
    status: "active",
  },
];

export default function CustomersPage() {
  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="flex justify-between items-center flex-wrap gap-3">
        <Link
          href="/dashboard"
          className="text-2xl md:text-3xl font-bold flex items-center gap-2 text-[#0F3C3C]"
        >
          <FaUser /> Customers
        </Link>
        <button className="px-4 py-2 bg-[#00C4CC] text-white font-medium rounded-xl hover:bg-[#0F3C3C] transition">
          + Add Customer
        </button>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto bg-white shadow-xl rounded-2xl">
        <table className="w-full text-left border-collapse">
          {/* Table Head */}
          <thead className="bg-[#0F3C3C] text-white text-sm uppercase tracking-wide">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Phone</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-100 text-sm md:text-base">
            {customers.map((customer) => (
              <tr key={customer.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-semibold text-gray-800">
                  {customer.name}
                </td>
                <td className="px-6 py-4 flex items-center gap-2 text-gray-600">
                  <FaEnvelope className="text-gray-400" /> {customer.email}
                </td>
                <td className="px-6 py-4 flex items-center gap-2 text-gray-600">
                  <FaPhone className="text-gray-400" /> {customer.phone}
                </td>
                <td className="px-6 py-4">
                  {customer.status === "active" ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-green-700 bg-green-100 text-xs font-semibold">
                      <FaCheckCircle /> Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-red-700 bg-red-100 text-xs font-semibold">
                      <FaTimesCircle /> Inactive
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 flex justify-end gap-2">
                  <button className="flex items-center gap-1 bg-[#00C4CC] hover:bg-[#0F3C3C] text-white px-3 py-1.5 rounded-lg text-sm transition">
                    <FaEdit /> Edit
                  </button>
                  <button className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm transition">
                    <FaTrash /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="grid gap-4 md:hidden">
        {customers.map((customer) => (
          <div
            key={customer.id}
            className="bg-white shadow-md rounded-xl p-4 border border-gray-200"
          >
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-2">
              <FaUser className="text-[#0F3C3C]" /> {customer.name}
            </h2>
            <p className="flex items-center gap-2 text-sm text-gray-600 mb-1">
              <FaEnvelope className="text-gray-400" /> {customer.email}
            </p>
            <p className="flex items-center gap-2 text-sm text-gray-600 mb-1">
              <FaPhone className="text-gray-400" /> {customer.phone}
            </p>
            <p className="mt-2">
              {customer.status === "active" ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-green-700 bg-green-100 text-xs font-semibold">
                  <FaCheckCircle /> Active
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-red-700 bg-red-100 text-xs font-semibold">
                  <FaTimesCircle /> Inactive
                </span>
              )}
            </p>
            <div className="flex gap-2 mt-3">
              <button className="flex items-center gap-1 bg-[#00C4CC] hover:bg-[#0F3C3C] text-white px-3 py-1.5 rounded-lg text-sm transition">
                <FaEdit /> Edit
              </button>
              <button className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm transition">
                <FaTrash /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
