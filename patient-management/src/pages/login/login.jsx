import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (email === '' || password === '') {
      setError(true);
      return;
    }

    // Getting registered users from localStorage (Our Demo Database)
    let users = JSON.parse(localStorage.getItem('hospital_users')) || [];

    // Adding default users just for testing purposes easily
    const defaultUsers = [
      { email: 'admin@gmail.com', password: '123', role: 'admin' },
      { email: 'patient@gmail.com', password: '123', role: 'patient' }
    ];
    
    const allUsers = [...users, ...defaultUsers];

    // Check if entered email and password match any user
    const foundUser = allUsers.find(u => u.email === email && u.password === password);

    if (foundUser) {
      setError(false);
      // Redirect based on the role
      if (foundUser.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/patient');
      }
    } else {
      // Show error if invalid credentials
      setError(true);
    }
  };

  return (
    <div className="login-container flex h-screen">
      <div className="image-section w-1/2 bg-cover bg-center" style={{ backgroundImage: "url('/surgery.jpeg')" }}>
      </div>

      <div className="form-section w-1/2 flex flex-col justify-center items-center bg-white">
        <div className="w-3/5">
          <div className="header text-center mb-8">
            <h2 className="text-blue-900 font-bold text-xl flex items-center justify-center gap-2">
              <span className="bg-blue-900 text-white px-2 py-1">+</span> MEDI HELP
            </h2>
            <h1 className="text-3xl font-bold text-blue-900 mt-4">WELCOME BACK</h1>
            <p className="text-gray-500 italic mt-2">Please sign in to continue</p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="input-group">
              <label className="block text-sm font-semibold mb-1">Email Address</label>
              <div className="relative">
                <input 
                  type="email" 
                  className="w-full bg-gray-200 p-3 rounded pl-10" 
                  placeholder="admin@gmail.com or patient@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <span className="absolute left-3 top-3 text-gray-600">👤</span>
              </div>
            </div>

            <div className="input-group">
              <label className="block text-sm font-semibold mb-1">Password</label>
              <div className="relative">
                <input 
                  type="password" 
                  className="w-full bg-gray-200 p-3 rounded pl-10 pr-10" 
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span className="absolute left-3 top-3 text-gray-600">🔒</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-sm mt-2">
              <a href="#" className="text-blue-500 hover:underline text-xs">Forget Password?</a>
            </div>

            {error && (
              <div className="bg-red-100 text-red-600 p-2 rounded text-sm flex items-center gap-2">
                <span>❌</span> Invalid email or password. Please try again.
              </div>
            )}

            <div className="flex items-center gap-2 mt-2">
              <input type="checkbox" id="remember" className="rounded" />
              <label htmlFor="remember" className="text-sm font-semibold">Remember me</label>
            </div>

            <button type="submit" className="w-full bg-blue-700 text-white p-3 rounded font-bold mt-4 hover:bg-blue-800">
              Sign In
            </button>
          </form>

          <p className="text-center text-sm mt-6 font-semibold">
            New to the system? <Link to="/register" className="border-b border-black hover:text-blue-600">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;