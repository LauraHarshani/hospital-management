import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Booking = () => {
  const [selectedTime, setSelectedTime] = useState('11:30AM');
  const timeSlots = ['09:00AM', '10:30AM', '11:30AM', '12:30PM'];

  return (
    <div className="flex h-screen bg-gray-200">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-blue-600 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold flex items-center gap-2">
          <span className="bg-white text-blue-600 px-2 py-1 rounded">+</span> MEDI HELP
        </div>
        <nav className="flex-1 px-4 mt-6 space-y-2">
          <Link to="/patient" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Dashboard</Link>
          <Link to="/booking" className="flex items-center gap-3 bg-blue-900 text-white p-3 rounded font-semibold">My Appointments</Link>
          <Link to="/medical-records" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Medical Records</Link>
          <Link to="/prescriptions" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Prescriptions</Link>
          <Link to="/lab-reports" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Lab Reports</Link>
          <Link to="/payments" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Payments</Link>
        </nav>
        <div className="p-4">
          <Link to="/login" className="flex items-center gap-3 text-white hover:text-gray-200 font-semibold">Logout</Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8">
        {/* Header with white background */}
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h1 className="text-3xl font-bold text-blue-900">Book a New Appointment</h1>
          <div className="flex items-center gap-4">
             <span className="text-xl">🔔</span>
             <div className="w-10 h-10 rounded-full bg-gray-400"></div>
             <span className="font-semibold text-gray-800">Laura Harshi</span>
          </div>
        </header>

        {/* Booking Card */}
        <div className="bg-white p-8 rounded-lg shadow-sm w-full max-w-2xl mx-auto border border-gray-200">
          <h2 className="text-2xl font-bold text-blue-900 mb-6">Step-by-Step Booking</h2>
          
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block font-semibold mb-2">Select Department</label>
              <select className="w-full border p-2 rounded bg-white">
                <option>Cardiology</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-2">Select Doctor</label>
              <select className="w-full border p-2 rounded bg-white">
                <option>Dr. Upul Rathnayake</option>
              </select>
            </div>
          </div>

          <div className="mb-6">
            <label className="block font-semibold mb-2">Select Date 📅</label>
            <input type="date" className="w-full border p-2 rounded bg-white" defaultValue="2026-10-30" />
          </div>

          <div className="mb-8">
            <label className="block font-semibold mb-3">Available Time Slots:</label>
            <div className="flex gap-4">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`px-4 py-2 border rounded font-semibold ${
                    selectedTime === time 
                      ? 'bg-blue-900 text-white border-blue-900' 
                      : 'bg-white text-gray-700 hover:border-gray-400'
                  }`}
                >
                  [{time}]
                </button>
              ))}
            </div>
          </div>

          <button className="w-full bg-green-700 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-800 transition">
            Confirm Booking
          </button>
        </div>
      </main>
    </div>
  );
};

export default Booking;