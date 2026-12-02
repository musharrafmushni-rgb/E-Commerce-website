import React from 'react';
import { useStudent } from '../context/StudentContext';

export const Profile = () => {
  const { theme } = useStudent();
  return (
    <div className={`p-6 min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'}`}>
      <h1 className="text-2xl font-bold mb-6">Profile</h1>
      <div className={`p-6 rounded-xl shadow-sm max-w-md ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" className="w-24 h-24 rounded-full mb-4" alt="Admin" />
        <h2 className="text-xl font-bold">Admin User</h2>
        <p>Email: admin@school.com</p>
        <p>Department: IT</p>
        <p>Role: Administrator</p>
      </div>
    </div>
  );
};

export const Settings = () => {
  const { theme, toggleTheme } = useStudent();
  return (
    <div className={`p-6 min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'}`}>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      <div className={`p-6 rounded-xl shadow-sm max-w-md ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <span>Dark Mode</span>
          <button onClick={toggleTheme} className={`px-4 py-1 rounded-full ${theme === 'dark' ? 'bg-green-500' : 'bg-gray-300'}`}>
            {theme === 'dark' ? 'ON' : 'OFF'}
          </button>
        </div>
        <button className="w-full bg-red-500 text-white p-2 rounded-lg mt-4">Logout</button>
      </div>
    </div>
  );
};