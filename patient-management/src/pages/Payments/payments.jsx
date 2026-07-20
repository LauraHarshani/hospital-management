import React from 'react';
import { Link } from 'react-router-dom';

const Payments = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-blue-600 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold flex items-center gap-2">
          <span className="bg-white text-blue-600 px-2 py-1 rounded">+</span> MEDI HELP
        </div>
        <nav className="flex-1 px-4 mt-6 space-y-2">
          <Link to="/patient" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Dashboard</Link>
          <Link to="/appointment" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">My Appointments</Link>
          <Link to="/medical-records" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Medical Records</Link>
          <Link to="/medical-records" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Prescriptions</Link>
          <Link to="/medical-records" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Lab Reports</Link>
          <Link to="/payments" className="flex items-center gap-3 bg-blue-900 text-white p-3 rounded font-semibold">Payments</Link>
        </nav>
        <div className="p-4">
          <Link to="/login" className="flex items-center gap-3 text-white hover:text-gray-200 font-semibold">Logout</Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header with white background */}
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-lg shadow-sm">
          <h1 className="text-3xl font-bold text-blue-800 flex items-center gap-2">
            Secure Online Payment 🔒
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-xl cursor-pointer">🔔</span>
            <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gray-300"></div>
                <span className="font-semibold">Laura Harshi</span>
            </div>
          </div>
        </header>

        {/* Payment Sections */}
        <div className="flex gap-8 justify-center">
          {/* Bill Summary */}
          <div className="bg-white p-8 rounded-lg shadow-sm w-96 border border-gray-200">
            <h2 className="text-2xl font-bold mb-6">Bill Summary</h2>
            <div className="flex justify-between mb-4">
              <span className="font-semibold">Doctor Fee</span>
              <span>Rs.1500.00</span>
            </div>
            <div className="flex justify-between mb-6">
              <span className="font-semibold">Hospital Fee</span>
              <span>Rs.500.00</span>
            </div>
            <hr className="mb-6 border-gray-300" />
            <div className="flex justify-between text-lg font-bold">
              <span>Total Amount:</span>
              <span>Rs.2000.00</span>
            </div>
          </div>

          {/* Card Details */}
          <div className="bg-white p-8 rounded-lg shadow-sm w-96 border border-gray-200">
            <h2 className="text-2xl font-bold mb-6">Card Details</h2>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-1">Name on card</label>
              <input type="text" className="w-full bg-gray-50 p-3 rounded border border-gray-300" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-1">Card Number</label>
              <input type="text" className="w-full bg-gray-50 p-3 rounded border border-gray-300" />
            </div>
            <div className="flex gap-4">
              <div className="w-1/2">
                <label className="block text-sm font-semibold mb-1">Expiry(MM/YY)</label>
                <input type="text" className="w-full bg-gray-50 p-3 rounded border border-gray-300" />
              </div>
              <div className="w-1/2">
                <label className="block text-sm font-semibold mb-1">CVV</label>
                <input type="text" className="w-full bg-gray-50 p-3 rounded border border-gray-300" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-center gap-8 items-center mt-8">
            <button className="bg-green-700 text-white px-12 py-3 rounded font-bold text-lg hover:bg-green-800 transition">
                Pay Rs.2000.00
            </button>
            <div className="flex items-center gap-2 text-gray-600 font-semibold">
                <span>🔒</span> Encrypted & Secure
            </div>
        </div>
      </main>
    </div>
  );
};

export default Payments;