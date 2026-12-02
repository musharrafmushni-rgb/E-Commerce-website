import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import { useNavigate } from 'react-router-dom';

const AddStudent = () => {
  const { addStudent, theme } = useStudent();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', studentId: '', email: '', phone: '', course: 'React', batch: '2024', gender: 'Male', age: '', address: '', image: 'https://via.placeholder.com/150' });

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent(form);
    navigate('/students');
  };

  return (
    <div className={`p-6 min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'}`}>
      <h1 className="text-2xl font-bold mb-6">Add Student</h1>
      <form onSubmit={handleSubmit} className={`p-6 rounded-xl shadow-sm max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        {Object.keys(form).map(key => key !== 'image' && (
          <input key={key} type="text" placeholder={key} value={form[key]} onChange={(e) => setForm({...form, [key]: e.target.value})}
            className={`p-2 border rounded-lg ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`} />
        ))}
        <button type="submit" className="col-span-1 md:col-span-2 bg-indigo-600 text-white p-2 rounded-lg">Save Student</button>
      </form>
    </div>
  );
};
export default AddStudent;