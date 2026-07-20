import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient'); // Default role
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    
    if (name && email && password) {
      const newUser = { name, email, password, role };
      
      // Get existing users from demo database or create an empty array
      const existingUsers = JSON.parse(localStorage.getItem('hospital_users')) || [];
      
      // Save new user
      localStorage.setItem('hospital_users', JSON.stringify([...existingUsers, newUser]));
      
      alert('Account created successfully! Please login.');
      navigate('/login'); // Redirect to login page
    } else {
      alert('Please fill in all the fields.');
    }
  };

  return (
    <div className="register-container flex h-screen">
      <div className="image-section w-1/2 bg-cover bg-center" style={{ backgroundImage: "url('/surgery.jpeg')" }}>
      </div>

      <div className="form-section w-1/2 flex flex-col justify-center items-center bg-white">
        <div className="w-3/5">
          <div className="header text-center mb-8">
            <h2 className="text-blue-900 font-bold text-xl flex items-center justify-center gap-2">
              <span className="bg-blue-900 text-white px-2 py-1">+</span> MEDI HELP
            </h2>
            <h1 className="text-3xl font-bold text-blue-900 mt-4">CREATE ACCOUNT</h1>
            <p className="text-gray-500 italic mt-2">Join our healthcare system</p>
          </div>

          <form onSubmit={handleRegister} className="flex flex-col gap-4">
            <div className="input-group">
              <label className="block text-sm font-semibold mb-1">Full Name</label>
              <input 
                type="text" 
                className="w-full bg-gray-200 p-3 rounded" 
                placeholder="user name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label className="block text-sm font-semibold mb-1">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-gray-200 p-3 rounded" 
                placeholder="user@gmail.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label className="block text-sm font-semibold mb-1">Password</label>
              <input 
                type="password" 
                className="w-full bg-gray-200 p-3 rounded" 
                placeholder="********" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label className="block text-sm font-semibold mb-1">Register As</label>
              <select 
                className="w-full bg-gray-200 p-3 rounded cursor-pointer"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="patient">Patient</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button type="submit" className="w-full bg-blue-700 text-white p-3 rounded font-bold mt-4 hover:bg-blue-800">
              Sign Up
            </button>
          </form>

          <p className="text-center text-sm mt-6 font-semibold">
            Already have an account? <Link to="/login" className="border-b border-black hover:text-blue-600">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;