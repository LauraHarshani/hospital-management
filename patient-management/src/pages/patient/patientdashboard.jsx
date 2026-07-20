import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const PatientDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-blue-600 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold flex items-center gap-2">
          <span className="bg-white text-blue-600 px-2 py-1 rounded">+</span> MEDI HELP
        </div>
        <nav className="flex-1 px-4 mt-6 space-y-2">
          <Link to="/patient" className="flex items-center gap-3 bg-blue-900 text-white p-3 rounded font-semibold">Dashboard</Link>
          <Link to="/appointment" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">My Appointments</Link>
          <Link to="/medical-records" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Medical Records</Link>
          <Link to="#" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Prescriptions</Link>
          <Link to="#" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Lab Reports</Link>
          <Link to="/payments" className="flex items-center gap-3 text-white p-3 hover:bg-blue-700 rounded">Payments</Link>
        </nav>
        <div className="p-4">
          <Link to="/login" className="flex items-center gap-3 text-white hover:text-gray-200 font-semibold">Logout</Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Header - White Background Design */}
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-300"></div>
            <h1 className="text-2xl font-bold text-blue-900">Welcome Back, Laura !</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xl cursor-pointer">🔔</span>
            <Link to="/appointment" className="bg-green-700 text-white px-4 py-2 rounded font-bold hover:bg-green-800">
              Book Appointment
            </Link>
          </div>
        </header>

        {/* Info Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg mb-2">Upcoming Appointment</h3>
            <p className="font-semibold text-gray-800">Dr.Upul Rathnayake</p>
            <p className="text-sm text-gray-500 mb-2">Cardiologist</p>
            <p className="text-sm font-semibold flex items-center gap-2 mb-4">📅 July 28,2026 |11.30 A.M</p>
            <button className="bg-gray-200 px-4 py-2 rounded font-semibold w-full hover:bg-gray-300">Reschedule</button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg mb-2">Latest Lab Reports</h3>
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold">Blood Test</span>
              <span className="bg-green-200 text-green-800 px-2 py-1 rounded text-xs font-bold">Ready</span>
            </div>
            <div className="flex justify-end mt-6">
              <button 
                onClick={() => navigate('/medical-records')} 
                className="bg-blue-800 text-white px-6 py-2 rounded font-semibold hover:bg-blue-900"
              >
                View
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg mb-2">Pending Payments</h3>
            <p className="font-semibold text-gray-800 mb-1">Due:Rs.2000.00</p>
            <p className="text-sm text-gray-500 mb-4">Due July 30</p>
            <div className="flex justify-end mt-2">
              <Link to="/payments" className="bg-blue-800 text-white px-6 py-2 rounded font-semibold hover:bg-blue-900">Pay Now</Link>
            </div>
          </div>
        </div>

        {/* Recent Appointments Table */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="font-bold text-xl text-blue-900 mb-4">My Recent Appointments</h3>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-100 text-gray-600 border-b">
                <th className="p-4">Date</th>
                <th className="p-4">Doctor</th>
                <th className="p-4">Reason</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { date: 'Jul 28,2026', doctor: 'Dr.Upul Rathnayake', reason: 'Cardiologist', status: 'Completed' },
                { date: 'Jul 25,2026', doctor: 'Dr.Upul Rathnayake', reason: 'Cardiologist', status: 'Completed' },
                { date: 'Jul 20,2026', doctor: 'Dr.Upul Rathnayake', reason: 'Cardiologist', status: 'Completed' },
                { date: 'Jul 15,2026', doctor: 'Dr.Upul Rathnayake', reason: 'Cardiologist', status: 'Completed' }
              ].map((item, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-4">{item.date}</td>
                  <td className="p-4">{item.doctor}</td>
                  <td className="p-4">{item.reason}</td>
                  <td className="p-4">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default PatientDashboard;