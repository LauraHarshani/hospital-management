import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-blue-600 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold flex items-center gap-2">
          <span className="bg-white text-blue-600 px-2 py-1 rounded">+</span> MEDI HELP
        </div>
        <nav className="flex-1 px-4 mt-6 space-y-2">
          <a href="#" className="flex items-center gap-3 bg-white text-blue-600 p-3 rounded font-semibold">Dashboard</a>
          <a href="#" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Doctors</a>
          <a href="#" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Medical Records</a>
          <a href="#" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Appointments</a>
          <a href="#" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Payments</a>
          <a href="#" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Settings</a>
        </nav>
        <div className="p-4">
          <Link to="/login" className="flex items-center gap-3 text-white hover:text-gray-200 font-semibold">Logout</Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-8 bg-white p-4 rounded shadow-sm">
          <h1 className="text-2xl font-bold text-blue-900">Welcome Back, Admin!</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-xl cursor-pointer">🔔</span>
            <button className="bg-blue-500 text-white px-4 py-2 rounded font-bold hover:bg-blue-600">
              + Add Doctor
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded shadow-sm text-center border-t-4 border-gray-300">
            <h3 className="font-bold text-gray-800">Total Patients</h3>
            <p className="text-3xl font-bold mt-2">1,245</p>
          </div>
          <div className="bg-white p-6 rounded shadow-sm text-center border-t-4 border-gray-300">
            <h3 className="font-bold text-gray-800">Today's Appointment</h3>
            <p className="text-3xl font-bold mt-2">42</p>
          </div>
          <div className="bg-white p-6 rounded shadow-sm text-center border-t-4 border-gray-300">
            <h3 className="font-bold text-gray-800">Available Doctors</h3>
            <p className="text-3xl font-bold mt-2">10</p>
          </div>
          <div className="bg-white p-6 rounded shadow-sm text-center border-t-4 border-gray-300">
            <h3 className="font-bold text-gray-800">Today's Revenue</h3>
            <p className="text-3xl font-bold mt-2">Rs: 150000.00</p>
          </div>
        </div>

        {/* Hospital Schedule Table */}
        <div className="bg-white p-6 rounded shadow-sm">
          <h3 className="font-bold text-xl text-blue-900 mb-4">Today's Hospital Schedule</h3>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-300 text-gray-700">
                <th className="p-3">Patient Name</th>
                <th className="p-3">Doctor</th>
                <th className="p-3">Time</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-3">1. Nimal Silva</td>
                <td className="p-3">Dr. Upul Rathnayake</td>
                <td className="p-3">10:00 A.M</td>
                <td className="p-3">
                  <span className="bg-green-200 text-green-800 px-3 py-1 rounded text-sm font-semibold">Completed</span>
                </td>
              </tr>
              <tr className="border-b bg-gray-50">
                <td className="p-3">2. Nirasha Bandara</td>
                <td className="p-3">Dr. Namali Silva</td>
                <td className="p-3">11:30 A.M</td>
                <td className="p-3">
                  <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded text-sm font-semibold">Pending</span>
                </td>
              </tr>
              <tr className="border-b">
                <td className="p-3">3. Harshani Rodrigo</td>
                <td className="p-3">Dr. Amila Wijewardhana</td>
                <td className="p-3">01:00 P.M</td>
                <td className="p-3">
                  <span className="bg-red-200 text-red-800 px-3 py-1 rounded text-sm font-semibold">Cancelled</span>
                </td>
              </tr>
              <tr className="border-b bg-gray-50">
                <td className="p-3">4. Sithu Rathnayka</td>
                <td className="p-3">Dr. Upul Rathnayake</td>
                <td className="p-3">02:00 P.M</td>
                <td className="p-3">
                  <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded text-sm font-semibold">Pending</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;