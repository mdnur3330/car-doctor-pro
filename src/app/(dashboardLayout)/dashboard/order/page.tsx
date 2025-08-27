"use client";

import Link from "next/link";
import React from "react";
import { FaEye, FaTrash } from "react-icons/fa";

interface Order {
  id: number;
  customer: string;
  date: string;
  amount: number;
  status: "completed" | "pending" | "canceled";
  action: string;
}

const orders: Order[] = [
  { id: 101, customer: "John Doe", date: "2025-08-20", amount: 250, status: "completed", action: "View" },
  { id: 102, customer: "Jane Smith", date: "2025-08-22", amount: 120, status: "pending", action: "Delete" },
  { id: 103, customer: "Michael Brown", date: "2025-08-24", amount: 450, status: "completed", action: "View" },
  { id: 104, customer: "Emily Davis", date: "2025-08-25", amount: 300, status: "canceled", action: "Delete" },
];

export default function OrdersPage() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <Link href="/dashboard" className="text-2xl font-bold mb-6">Orders</Link>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="px-6 py-3 text-left">ID</th>
              <th className="px-6 py-3 text-left">Customer</th>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-left">Amount</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-3">{order.id}</td>
                <td className="px-6 py-3">{order.customer}</td>
                <td className="px-6 py-3">{order.date}</td>
                <td className="px-6 py-3">${order.amount}</td>
                <td className="px-6 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium 
                      ${
                        order.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : order.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-3 flex gap-3">
                  {order.action === "View" && (
                    <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm">
                      <FaEye /> {order.action}
                    </button>
                  )}
                  {order.action === "Delete" && (
                    <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm">
                      <FaTrash /> {order.action}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
