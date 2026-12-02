import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import StudentCard from '../components/StudentCard';

const Dashboard = () => {
  const { students, theme } = useStudent();
  const [search, setSearch] = useState('');

  const filtered = students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  
  const stats = {
    total: students.length,
    active: students.filter(s => s.status === 'Active').length,
    inactive: students.filter(s => s.status === 'Inactive').length,
    react: students.filter(s => s.course === 'React').length,
    js: students.filter(s => s.course === 'JavaScript').length,
    next: students.filter(s => s.course === 'Next.js').length,
  };

  return (
    <div className={`p-6 min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'}`}>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      
      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {Object.entries(stats).map(([key, val]) => (
          <div key={key} className={`p-4 rounded-xl shadow-sm ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <p className="text-xs opacity-70 capitalize">{key}</p>
            <h2 className="text-xl font-bold">{val}</h2>
          </div>
        ))}
      </div>

      {/* Search Bar */}
      <input type="text" placeholder="Search students..." value={search} onChange={(e) => setSearch(e.target.value)}
        className={`w-full p-3 rounded-lg mb-6 border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`} />

      {/* Recent Students */}
      <h2 className="text-xl font-bold mb-4">Recent Students</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.slice(0, 4).map(s => <StudentCard key={s.id} student={s} />)}
      </div>
    </div>
  );
};
export default Dashboard;