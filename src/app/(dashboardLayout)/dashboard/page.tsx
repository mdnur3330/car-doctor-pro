
import { AuthOptions } from "@/Servise/actions/AuthOptions";
import { getServerSession } from "next-auth";
import Image from "next/image";
import Link from "next/link";
import {
  FaHome,
  FaUsers,
  FaShoppingCart,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

export default async function DashboardPage() {
  const session = await getServerSession(AuthOptions);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      {/* Sidebar */}
      <aside className="fixed md:static inset-y-0 left-0 w-64 md:w-20 bg-[#0F3C3C] text-white shadow-lg flex flex-col items-center py-6 z-20">
        <div className="text-2xl font-extrabold mb-8 md:mb-12">CS</div>

        {/* Nav */}
        <nav className="flex flex-col gap-6 w-full items-center">
          {[
            { href: "/dashboard", icon: <FaHome size={20} />, label: "Dashboard" },
            { href: "/dashboard/customer", icon: <FaUsers size={20} />, label: "Customers" },
            { href: "/dashboard/order", icon: <FaShoppingCart size={20} />, label: "Orders" },
            { href: "/dashboard/settings", icon: <FaCog size={20} />, label: "Settings" },
          ].map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="group relative flex items-center md:justify-center gap-3 w-full px-6 md:px-0 py-3 rounded-xl hover:bg-[#00C4CC] transition"
            >
              {item.icon}
              <span className="md:hidden">{item.label}</span>
              <span className="absolute left-full ml-2 hidden md:group-hover:block bg-[#0F3C3C] text-white text-xs px-2 py-1 rounded">
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="mt-auto">
          <button className="p-3 rounded-xl hover:bg-red-500 transition" >
            <FaSignOutAlt size={20} />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:ml-20">
        {/* Top Navbar */}
        <header className="bg-white shadow-sm border-b px-4 md:px-8 py-4 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-xl md:text-2xl font-bold text-[#0F3C3C]">
            Car Service Dashboard
          </h1>
          {session?.user && (
            <div className="flex items-center gap-3">
              <Image
                src={session.user.image || "/default-avatar.png"}
                width={40}
                height={40}
                alt="profile"
                className="rounded-full border"
              />
              <span className="hidden sm:block font-medium text-gray-700">
                {session.user.name}
              </span>
            </div>
          )}
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 grid grid-cols-1 xl:grid-cols-3 gap-6 p-6">
          {/* Stats Section */}
          <div className="xl:col-span-2 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "Total Customers", value: "1,250" },
                { label: "Orders", value: "320" },
                { label: "Revenue", value: "$12,400", color: "text-green-600" },
                { label: "Services", value: "15" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl shadow hover:shadow-lg hover:-translate-y-1 transition"
                >
                  <h2 className="text-sm text-gray-500">{stat.label}</h2>
                  <p
                    className={`text-2xl md:text-3xl font-bold ${
                      stat.color || "text-[#0F3C3C]"
                    }`}
                  >
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Orders List */}
            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm md:text-base">
                  <thead>
                    <tr className="text-left text-gray-600 border-b">
                      <th className="py-3">Service</th>
                      <th className="py-3">Customer</th>
                      <th className="py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { service: "Oil Change", customer: "John Doe", status: "Completed", color: "bg-green-100 text-green-700" },
                      { service: "Brake Service", customer: "Jane Smith", status: "Pending", color: "bg-yellow-100 text-yellow-700" },
                      { service: "Tire Replacement", customer: "Alex Ray", status: "Processing", color: "bg-blue-100 text-blue-700" },
                    ].map((order, idx) => (
                      <tr key={idx} className="border-b hover:bg-gray-50">
                        <td className="py-3">{order.service}</td>
                        <td>{order.customer}</td>
                        <td>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${order.color}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Profile Section */}
          <div>
            {session?.user && (
              <div className="bg-white rounded-2xl shadow p-6 text-center sticky top-20">
                <Image
                  src={session.user.image || "/default-avatar.png"}
                  width={90}
                  height={90}
                  alt="profile"
                  className="rounded-full mx-auto border-4 border-[#0F3C3C]"
                />
                <h2 className="text-lg md:text-xl font-bold mt-4">
                  {session.user.name}
                </h2>
                <p className="text-gray-600 text-sm md:text-base">
                  {session.user.email}
                </p>
                <div className="flex gap-3 mt-6 justify-center flex-wrap">
                  <button className="px-4 py-2 bg-[#00C4CC] text-white rounded-xl hover:bg-[#0F3C3C] transition text-sm md:text-base">
                    Edit Profile
                  </button>
                  <button className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition text-sm md:text-base">
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
