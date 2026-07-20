import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MedicalRecords = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const records = [
    { date: 'July 28, 2026', type: 'Blood Test', doctor: 'Dr.Upul Rathnayake' },
    { date: 'July 20, 2026', type: 'Prescription', doctor: 'Dr.Namali Silva' },
    { date: 'July 03, 2026', type: 'X-Ray Report', doctor: 'Dr.Amila wijewardhana' },
    { date: 'June 21, 2026', type: 'ECG Result', doctor: 'Dr.Upul Rathnayake' },
    { date: 'June 10, 2026', type: 'Full Blood Count', doctor: 'Dr.Amila wijewardhana' },
    { date: 'June 02, 2026', type: 'Prescription', doctor: 'Dr.Namali Silva' },
  ];

  const filteredRecords = records.filter((record) =>
    record.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <Link to="/medical-records" className="flex items-center gap-3 bg-blue-900 text-white p-3 rounded font-semibold">Medical Records</Link>
          <Link to="/medical-records" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Prescriptions</Link>
          <Link to="/medical-records" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Lab Reports</Link>
          <Link to="/payments" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Payments</Link>
        </nav>
        <div className="p-4">
          <Link to="/login" className="flex items-center gap-3 text-white hover:text-gray-200 font-semibold">Logout</Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Header with white background and styling */}
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h1 className="text-3xl font-bold text-blue-900">Medical Records & Reports</h1>
          <div className="flex items-center gap-4">
            <span className="text-xl cursor-pointer">🔔</span>
            <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gray-300"></div>
                <span className="font-semibold">Laura Harshi</span>
            </div>
          </div>
        </header>

        {/* Content Card */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">My Health Records</h2>
          <p className="text-gray-500 text-sm mb-6">View and Download your Medical Documents</p>
          
          <div className="flex gap-4 mb-6">
            <input 
              type="text" 
              placeholder="Search..." 
              className="border p-2 rounded-md w-64 px-4" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} 
            />
            <select className="border p-2 rounded-md px-4">
                <option>Filter by Type</option>
            </select>
          </div>

          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 border-b">
                <th className="p-4">Date</th>
                <th className="p-4">Record Type</th>
                <th className="p-4">Doctor</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-4">{record.date}</td>
                  <td className="p-4">{record.type}</td>
                  <td className="p-4">{record.doctor}</td>
                  <td className="p-4 text-center">
                    <button className="mr-3 hover:text-blue-600">👁️</button>
                    <button className="hover:text-green-600">⬇️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Load More Button */}
          <div className="flex justify-center mt-6">
            <button className="bg-gray-200 text-gray-700 px-6 py-2 rounded-md font-semibold hover:bg-gray-300">
              Load More
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MedicalRecords;