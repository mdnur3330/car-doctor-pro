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
    <div className="p-6">
      {/* Page Title */}
      <Link href="/dashboard" className="text-3xl font-bold mb-6 flex items-center gap-2 text-[#102c2d]">
        <FaUser /> Customers
      </Link>

      {/* Table Wrapper */}
      <div className="overflow-x-auto bg-white shadow-lg rounded-xl">
        <table className="w-full text-left border-collapse">
          {/* Table Head */}
          <thead className="bg-[#102c2d] text-white sticky top-0">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Phone</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {customers.map((customer) => (
              <tr
                key={customer.id}
                className="border-b hover:bg-gray-50 transition"
              >
                {/* Name */}
                <td className="px-6 py-4 font-medium">{customer.name}</td>

                {/* Email */}
                <td className="px-6 py-4 flex items-center gap-2 text-gray-700">
                  <FaEnvelope className="text-gray-400" /> {customer.email}
                </td>

                {/* Phone */}
                <td className="px-6 py-4 flex items-center gap-2 text-gray-700">
                  <FaPhone className="text-gray-400" /> {customer.phone}
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  {customer.status === "active" ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-green-700 bg-green-100 text-sm font-semibold">
                      <FaCheckCircle /> Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-red-700 bg-red-100 text-sm font-semibold">
                      <FaTimesCircle /> Inactive
                    </span>
                  )}
                </td>

                {/* Actions */}
                <td className="px-6 py-4 flex justify-end gap-2">
                  <button className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-sm transition">
                    <FaEdit /> Edit
                  </button>
                  <button className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-sm transition">
                    <FaTrash /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
