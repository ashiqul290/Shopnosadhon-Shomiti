import React, { useState } from "react";
import { motion } from "framer-motion";
import { Home, Users, Wallet, CheckCircle, LogOut } from "lucide-react";

export default function MerchantPanel() {
  const [search, setSearch] = useState("");

  const users = [
    { id: 1, name: "Rahim", phone: "01700000000", balance: 5000 },
    { id: 2, name: "Karim", phone: "01800000000", balance: 8000 },
  ];

  const withdrawRequests = [
    { id: 1, name: "Rahim", amount: 2000 },
    { id: 2, name: "Karim", amount: 1500 },
  ];

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-xl p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-8 text-green-600">Merchant Panel</h2>
          <nav className="space-y-4">
            <SidebarItem icon={<Home size={18} />} label="Dashboard" />
            <SidebarItem icon={<Users size={18} />} label="User List" />
            <SidebarItem icon={<Wallet size={18} />} label="Collect Money" />
            <SidebarItem icon={<CheckCircle size={18} />} label="Withdraw Approve" />
          </nav>
        </div>
        <button variant="destructive" className="mt-6 flex items-center gap-2">
          <LogOut size={18} /> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 space-y-8">
        <h1 className="text-3xl font-bold">Merchant Dashboard</h1>

        {/* Daily Collection Section */}
        <div className="rounded-2xl shadow-md">
          <div className="p-6 space-y-4">
            <h2 className="text-xl font-semibold">Daily Money Collection</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <input placeholder="User Name" />
              <input placeholder="Amount" type="number" />
              <button className="bg-green-600 hover:bg-green-700">Submit Payment</button>
            </div>
          </div>
        </div>

        {/* User List Section */}
        <div className="rounded-2xl shadow-md">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">User List</h2>
              <input
                placeholder="Search user..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-64"
              />
            </div>

            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-2">Name</th>
                  <th className="py-2">Phone</th>
                  <th className="py-2">Balance</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="py-3">{user.name}</td>
                    <td className="py-3">{user.phone}</td>
                    <td className="py-3">৳ {user.balance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Withdraw Approval Section */}
        <div className="rounded-2xl shadow-md">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Pending Withdraw Requests</h2>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-2">User</th>
                  <th className="py-2">Amount</th>
                  <th className="py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {withdrawRequests.map((req) => (
                  <tr key={req.id} className="border-b hover:bg-gray-50">
                    <td className="py-3">{req.name}</td>
                    <td className="py-3">৳ {req.amount}</td>
                    <td className="py-3">
                      <button className="bg-blue-600 hover:bg-blue-700">
                        Approve
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarItem({ icon, label }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex items-center gap-3 p-2 rounded-xl hover:bg-green-50 cursor-pointer transition"
    >
      {icon}
      <span className="text-gray-700 font-medium">{label}</span>
    </motion.div>
  );
}
