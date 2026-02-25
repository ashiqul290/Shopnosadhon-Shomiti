import React from "react";
import { motion } from "framer-motion";
import { Home, Wallet, History, User, LogOut } from "lucide-react";

export default function UserDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-xl p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-8 text-blue-600">Somiti User</h2>
          <nav className="space-y-4">
            <SidebarItem icon={<Home size={18} />} label="Dashboard" />
            <SidebarItem icon={<Wallet size={18} />} label="Withdraw" />
            <SidebarItem icon={<History size={18} />} label="History" />
            <SidebarItem icon={<User size={18} />} label="Profile" />
          </nav>
        </div>
        <button variant="destructive" className="mt-6 flex items-center gap-2">
          <LogOut size={18} /> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">User Dashboard</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <DashboardCard title="Total Balance" value="৳ 25,000" />
          <DashboardCard title="Today's Deposit" value="৳ 500" />
          <DashboardCard title="Pending Withdraw" value="৳ 2,000" />
        </div>

        {/* Recent Transactions */}
        <div className="rounded-2xl shadow-lg">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-2">Date</th>
                  <th className="py-2">Type</th>
                  <th className="py-2">Amount</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                <TransactionRow date="2026-02-20" type="Deposit" amount="৳ 500" status="Success" />
                <TransactionRow date="2026-02-18" type="Withdraw" amount="৳ 2,000" status="Pending" />
                <TransactionRow date="2026-02-15" type="Deposit" amount="৳ 500" status="Success" />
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
    <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-blue-50 cursor-pointer transition">
      {icon}
      <span className="text-gray-700 font-medium">{label}</span>
    </div>
  );
}

function DashboardCard({ title, value }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white p-6 rounded-2xl shadow-md"
    >
      <h3 className="text-gray-500 text-sm mb-2">{title}</h3>
      <p className="text-2xl font-bold text-blue-600">{value}</p>
    </motion.div>
  );
}

function TransactionRow({ date, type, amount, status }) {
  return (
    <tr className="border-b hover:bg-gray-50 transition">
      <td className="py-3">{date}</td>
      <td className="py-3">{type}</td>
      <td className="py-3">{amount}</td>
      <td className="py-3">
        <span
          className={`px-3 py-1 rounded-full text-sm ${
            status === "Success"
              ? "bg-green-100 text-green-600"
              : "bg-yellow-100 text-yellow-600"
          }`}
        >
          {status}
        </span>
      </td>
    </tr>
  );
}
