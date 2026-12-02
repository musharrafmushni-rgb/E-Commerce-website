import React from 'react';
import { NavLink } from 'react-router-dom';
import { useStudent } from '../context/StudentContext';

const Sidebar = () => {
  const { theme } = useStudent();
  const links = [
    { path: "/", name: "Dashboard", icon: "fa-chart-pie" },
    { path: "/students", name: "Students", icon: "fa-users" },
    { path: "/add-student", name: "Add Student", icon: "fa-user-plus" },
    { path: "/attendance", name: "Attendance", icon: "fa-calendar-check" },
    { path: "/reports", name: "Reports", icon: "fa-file-lines" },
    { path: "/profile", name: "Profile", icon: "fa-user" },
    { path: "/settings", name: "Settings", icon: "fa-gear" },
  ];

  return (
    <aside className={`w-64 min-h-screen p-4 hidden md:block ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}`}>
      <div className="space-y-2">
        {links.map(link => (
          <NavLink key={link.path} to={link.path} end
            className={({ isActive }) => `flex items-center gap-3 px-4 py-2 rounded-lg transition ${isActive ? 'bg-indigo-600 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
            <i className={`fa-solid ${link.icon}`}></i> {link.name}
          </NavLink>
        ))}
      </div>
    </aside>
  );
};
export default Sidebar;