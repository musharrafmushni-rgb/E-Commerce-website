import React from 'react';
import { useStudent } from '../context/StudentContext';

const Attendance = () => {
  const { students, updateAttendance, theme } = useStudent();
  return (
    <div className={`p-6 min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'}`}>
      <h1 className="text-2xl font-bold mb-6">Attendance</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {students.map(s => {
          const total = s.attendance.present + s.attendance.absent;
          const pct = total === 0 ? 0 : Math.round((s.attendance.present / total) * 100);
          return (
            <div key={s.id} className={`p-4 rounded-xl shadow-sm flex justify-between items-center ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
              <div>
                <h3 className="font-bold">{s.name}</h3>
                <p className="text-sm">Present: {s.attendance.present} | Absent: {s.attendance.absent}</p>
                <p className="text-sm font-semibold text-indigo-500">Attendance: {pct}%</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => updateAttendance(s.id, 'present')} className="bg-green-500 text-white p-2 rounded">Present</button>
                <button onClick={() => updateAttendance(s.id, 'absent')} className="bg-red-500 text-white p-2 rounded">Absent</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Attendance;