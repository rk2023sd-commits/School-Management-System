import React, { createContext, useContext, useState } from 'react';

const UserRoleContext = createContext();

export const UserRoleProvider = ({ children }) => {
    const [role, setRole] = useState('Admin'); // Default role

    const availableRoles = ['Admin', 'Student', 'Teacher', 'HOD', 'Director', 'Accountant', 'Parent'];

    return (
        <UserRoleContext.Provider value={{ role, setRole, availableRoles }}>
            {children}
        </UserRoleContext.Provider>
    );
};

export const useUserRole = () => useContext(UserRoleContext);
