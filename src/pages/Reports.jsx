import React from 'react';
import { useStudent } from '../context/StudentContext';

const Reports = () => {
  const { students, theme } = useStudent();
  const courseSummary = students.reduce((acc, s) => {
    acc[s.course] = (acc[s.course] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className={`p-6 min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'}`}>
      <h1 className="text-2xl font-bold mb-6">Reports</h1>
      <div className={`p-6 rounded-xl shadow-sm ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h2 className="text-xl font-bold mb-4">Course Summary</h2>
        <ul>
          {Object.entries(courseSummary).map(([course, count]) => (
            <li key={course} className="mb-2"><strong>{course}:</strong> {count} students</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default Reports;