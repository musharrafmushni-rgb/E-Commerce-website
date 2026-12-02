import React from 'react';
import { useStudent } from '../context/StudentContext';

const StudentCard = ({ student }) => {
  const { theme } = useStudent();

  return (
    <div className={`p-4 rounded-xl shadow-sm border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
      <div className="flex items-center gap-3 mb-2">
        <img src={student.image} className="w-10 h-10 rounded-full" alt={student.name} />
        <div>
          <h3 className="font-bold">{student.name}</h3>
          <p className="text-xs text-indigo-500">{student.course}</p>
        </div>
      </div>
      <p className="text-sm">ID: {student.studentId}</p>
      <p className="text-sm">Batch: {student.batch}</p>
    </div>
  );
};
export default StudentCard;