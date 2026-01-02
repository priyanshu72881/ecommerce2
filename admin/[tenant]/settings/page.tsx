"use client";

import { useState } from "react";

// 🔥 Reusable Toggle Component
const ToggleSwitch = ({ title, enabled, onChange, color = "blue" }: { title: string; enabled: boolean; onChange: (enabled: boolean) => void; color?: "blue" | "green" | "red" | "yellow" }) => {
  const colors = {
    blue: "bg-blue-600",
    green: "bg-green-600",
    red: "bg-red-600",
    yellow: "bg-yellow-500",
  };

  return (
    <div className="flex items-center justify-between py-2">
      <p className="text-black font-medium">{title}</p>
      <button
        onClick={() => onChange(!enabled)}
        className={`w-14 h-7 flex items-center rounded-full px-1 transition ${
          enabled ? colors[color] : "bg-gray-300"
        }`}
      >
        <span
          className={`w-6 h-6 bg-white rounded-full shadow transform transition ${
            enabled ? "translate-x-7" : ""
          }`}
        />
      </button>
    </div>
  );
};

export default function SettingsPage() {
  const [storeName, setStoreName] = useState("My Fashion Store");
  const [email, setEmail] = useState("admin@example.com");
  const [phone, setPhone] = useState("+91 9876543210");
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8 text-black">
      <h1 className="text-3xl font-bold text-blue-600">Settings</h1>

      {/* ---------------- PROFILE SETTINGS ---------------- */}
      <div className="border rounded-xl p-5 shadow bg-white">
        <h2 className="text-xl font-semibold text-black mb-4">
          Profile Settings
        </h2>

        <div className="grid grid-cols-1 gap-5">
          <div>
            <label className="font-medium text-black">Admin Name</label>
            <input
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              className="w-full mt-1 p-3 border rounded-lg text-black focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="font-medium text-black">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 p-3 border rounded-lg text-black focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="font-medium text-black">Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mt-1 p-3 border rounded-lg text-black focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button className="bg-blue-600 text-white w-fit px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Save Changes
          </button>
        </div>
      </div>

      {/* ---------------- APPEARANCE SETTINGS ---------------- */}
      <div className="border rounded-xl p-5 shadow bg-white">
        <h2 className="text-xl font-semibold text-black mb-4">Appearance</h2>
        <ToggleSwitch
          title="Dark Mode"
          enabled={darkMode}
          onChange={() => setDarkMode(!darkMode)}
          color="blue"
        />
      </div>

      {/* ---------------- NOTIFICATIONS SETTINGS ---------------- */}
      <div className="border rounded-xl p-5 shadow bg-white">
        <h2 className="text-xl font-semibold text-black mb-4">Notifications</h2>
        <ToggleSwitch
          title="Enable Notifications"
          enabled={notifications}
          onChange={() => setNotifications(!notifications)}
          color="green"
        />
      </div>

      {/* ---------------- SECURITY SETTINGS ---------------- */}
      <div className="border rounded-xl p-5 shadow bg-white">
        <h2 className="text-xl font-semibold text-black mb-4">Security</h2>

        <div className="space-y-4">
          <div>
            <label className="font-medium text-black">Old Password</label>
            <input
              type="password"
              className="w-full mt-1 p-3 border rounded-lg text-black focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="font-medium text-black">New Password</label>
            <input
              type="password"
              className="w-full mt-1 p-3 border rounded-lg text-black focus:ring-2 focus:ring-red-500"
            />
          </div>

          <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
            Update Password
          </button>
        </div>
      </div>
    </div>
  );
}
