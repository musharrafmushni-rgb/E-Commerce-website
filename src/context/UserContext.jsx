import React, { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user] = useState({
    name: "Musharraf",
    id: "EMP001",
    email: "musharraf@company.com",
    department: "IT",
    designation: "Frontend Developer",
    role: "Admin",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop"
  });

  return <UserContext.Provider value={{ user }}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);