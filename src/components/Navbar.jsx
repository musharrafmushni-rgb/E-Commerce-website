import React from 'react';
import { useStudent } from '../context/StudentContext';
import { useUser } from '../context/UserContext';

const Navbar = () => {
  const { theme } = useStudent();
  const { user } = useUser();

  return (
    <nav className={`p-4 flex justify-between items-center shadow-md ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}>
      <h1 className="text-xl font-bold">Student MS</h1>
      <div className="flex items-center gap-2">
        <img src={user.image} className="w-8 h-8 rounded-full" alt="Admin" />
        <span className="text-sm">{user.name}</span>
      </div>
    </nav>
  );
};
export default Navbar;