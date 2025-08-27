import { AuthOptions } from '@/Servise/actions/AuthOptions';
import { getServerSession } from 'next-auth';
import Image from 'next/image';

const DashboardHome = async () => {
  const session = await getServerSession(AuthOptions);
  return (
    <div>
      <main className="flex-1 flex flex-col md:ml-20">
        {/* Top Navbar */}
        <header className="bg-white shadow-md border-b px-6 py-4 flex justify-between items-center sticky top-0 z-20">
          <h1 className="text-2xl font-bold text-[#0F3C3C] tracking-wide">
            Car Service Dashboard
          </h1>
          {session?.user && (
            <div className="flex items-center gap-3">
              <Image
                src={session.user.image || "/default-avatar.png"}
                width={42}
                height={42}
                alt="profile"
                className="rounded-full border-2 border-[#00C4CC]"
              />
              <span className="hidden sm:block font-medium text-gray-700">
                {session.user.name}
              </span>
            </div>
          )}
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 grid grid-cols-1 xl:grid-cols-3 gap-8 p-8">
          {/* Stats + Orders */}
          <div className="xl:col-span-2 space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "Total Customers", value: "1,250" },
                { label: "Orders", value: "320" },
                { label: "Revenue", value: "$12,400", color: "text-green-600" },
                { label: "Services", value: "15" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <h2 className="text-sm text-gray-500">{stat.label}</h2>
                  <p
                    className={`text-3xl font-extrabold ${
                      stat.color || "text-[#0F3C3C]"
                    }`}
                  >
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-lg font-semibold text-[#0F3C3C] mb-4">
                Recent Orders
              </h2>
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
                      { service: "Oil Change", customer: "Abrar Khan", status: "Completed", color: "bg-green-100 text-green-700" },
                      { service: "Brake Service", customer: "Osman Goni", status: "Pending", color: "bg-yellow-100 text-yellow-700" },
                      { service: "Tire Replacement", customer: "Rifat Rasid", status: "Processing", color: "bg-blue-100 text-blue-700" },
                    ].map((order, idx) => (
                      <tr key={idx} className="border-b hover:bg-gray-50 transition">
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
          {session?.user && (
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center sticky top-24">
              <Image
                src={session.user.image || "/default-avatar.png"}
                width={100}
                height={100}
                alt="profile"
                className="rounded-full mx-auto border-4 border-[#00C4CC] shadow"
              />
              <h2 className="text-xl font-bold mt-4 text-[#0F3C3C]">
                {session.user.name}
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                {session.user.email}
              </p>
              <div className="flex gap-3 mt-6 justify-center flex-wrap">
                <button className="px-5 py-2 bg-[#00C4CC] text-white font-medium rounded-xl hover:bg-[#0F3C3C] transition">
                  Edit Profile
                </button>
                <button className="px-5 py-2 bg-red-500 text-white font-medium rounded-xl hover:bg-red-600 transition">
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DashboardHome;
