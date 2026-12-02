import React from 'react';
import { useStudent } from '../context/StudentContext';
import { Link } from 'react-router-dom';

const Students = () => {
  const { students, deleteStudent, theme } = useStudent();

  return (
    <div className={`p-6 min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'}`}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">All Students</h1>
        <Link to="/add-student" className="bg-indigo-600 text-white px-4 py-2 rounded-lg">Add New</Link>
      </div>
      
      <div className={`overflow-x-auto rounded-xl shadow-sm ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <table className="w-full text-left">
          <thead className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
            <tr><th className="p-4">Name</th><th className="p-4">Course</th><th className="p-4">Status</th><th className="p-4">Actions</th></tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-100'}`}>
                <td className="p-4">{s.name}</td>
                <td className="p-4">{s.course}</td>
                <td className="p-4">{s.status}</td>
                <td className="p-4 flex gap-2">
                  <Link to={`/edit-student/${s.id}`} className="text-blue-500"><i className="fa-solid fa-pen"></i></Link>
                  <button onClick={() => deleteStudent(s.id)} className="text-red-500"><i className="fa-solid fa-trash"></i></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default Students;