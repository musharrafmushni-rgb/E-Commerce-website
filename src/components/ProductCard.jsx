import React from 'react';
import { useTheme } from '../context/ThemeContext';

const EmployeeCard = ({ employee }) => {
  const { theme } = useTheme();

  return (
    <div className={`p-5 rounded-2xl shadow-md border transition ${theme === 'dark' ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-100 text-gray-800'}`}>
      <div className="flex items-center gap-4 mb-4">
        <img src={employee.image} alt={employee.name} className="w-12 h-12 rounded-full" />
        <div>
          <h3 className="font-bold">{employee.name}</h3>
          <p className="text-sm text-indigo-500">{employee.designation}</p>
        </div>
      </div>
      <p className="text-sm mb-1"><strong>Dept:</strong> {employee.department}</p>
      <p className="text-sm mb-1"><strong>Email:</strong> {employee.email}</p>
      <p className="text-sm mb-4"><strong>Phone:</strong> {employee.phone}</p>
      <span className={`px-3 py-1 rounded-full text-xs font-bold ${employee.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
        {employee.status}
      </span>
    </div>
  );
};

export default EmployeeCard;