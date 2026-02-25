import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, UserPlus, Settings, BarChart3, LogOut } from "lucide-react";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("general");
  const [interestRate, setInterestRate] = useState(5);
  const [withdrawApproval, setWithdrawApproval] = useState(true);

  const stats = [
    { title: "Total Users", value: 120 },
    { title: "Total Merchants", value: 8 },
    { title: "Total Collection", value: "৳ 5,20,000" },
    { title: "Total Withdraw", value: "৳ 1,75,000" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-xl p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-8 text-purple-600">
            Admin Panel
          </h2>
          <nav className="space-y-4">
            <SidebarItem icon={<BarChart3 size={18} />} label="Dashboard" />
            <SidebarItem icon={<Users size={18} />} label="Manage Users" />
            <SidebarItem icon={<UserPlus size={18} />} label="Add Merchant" />
            <SidebarItem icon={<Settings size={18} />} label="Settings" />
          </nav>
        </div>
        <button variant="destructive" className="mt-6 flex items-center gap-2">
          <LogOut size={18} /> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 space-y-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-2xl shadow-md"
            >
              <h3 className="text-gray-500 text-sm mb-2">{item.title}</h3>
              <p className="text-2xl font-bold text-purple-600">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SidebarItem({ icon, label }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex items-center gap-3 p-2 rounded-xl hover:bg-purple-50 cursor-pointer transition"
    >
      {icon}
      <span className="text-gray-700 font-medium">{label}</span>
    </motion.div>
  );
}
