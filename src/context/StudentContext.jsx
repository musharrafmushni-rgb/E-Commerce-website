import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { initialStudents } from '../data/students';

const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useLocalStorage('studentsData', initialStudents);
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  // CRUD Operations
  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now(), attendance: { present: 0, absent: 0 }, status: 'Active' }]);
  };

  const updateStudent = (id, updatedData) => {
    setStudents(students.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const updateAttendance = (id, type) => {
    setStudents(students.map(s => {
      if (s.id === id) {
        return {
          ...s,
          attendance: {
            ...s.attendance,
            [type]: s.attendance[type] + 1
          }
        };
      }
      return s;
    }));
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <StudentContext.Provider value={{ students, addStudent, updateStudent, deleteStudent, updateAttendance, theme, toggleTheme }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudent = () => useContext(StudentContext);