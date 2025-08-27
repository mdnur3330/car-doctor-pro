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
  { id: 101, customer: "Rakib", date: "2025-08-20", amount: 250, status: "completed", action: "View" },
  { id: 102, customer: "Asif", date: "2025-08-22", amount: 120, status: "pending", action: "Delete" },
  { id: 103, customer: "Musfiq", date: "2025-08-24", amount: 450, status: "completed", action: "View" },
  { id: 104, customer: "Rayhan", date: "2025-08-25", amount: 300, status: "canceled", action: "Delete" },
];

export default function OrdersPage() {
  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Orders</h1>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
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

      {/* Mobile Cards */}
      <div className="space-y-4 md:hidden">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white shadow-md rounded-lg p-4 border border-gray-200"
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-bold text-gray-800">Order #{order.id}</h2>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium 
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
            </div>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Customer:</span> {order.customer}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Date:</span> {order.date}
            </p>
            <p className="text-sm text-gray-600 mb-3">
              <span className="font-medium">Amount:</span> ${order.amount}
            </p>
            <div className="flex gap-2">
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
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
