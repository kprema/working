import React, { createContext, useContext, useState } from 'react';
import { roles } from '../RBAC/APIData';

const UserContext = createContext();
const { Provider } = UserContext;

const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    role: 'customer', // Default role; in a real application, this would come from authentication
    permissions: roles['customer'],
  });

  const login = (role) => {
    setUser({
      role: role,
      permissions: roles[role],
    });
  };

  return <Provider value={{ user, login }}>{children}</Provider>;
};

const useUserContext = () => useContext(UserContext);

export { UserContext, UserProvider, useUserContext };
