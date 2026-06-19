import React from 'react';
import { useUserRole } from '../context/UserRoleContext';

const RoleSwitcher = () => {
    const { role, setRole, availableRoles } = useUserRole();

    return (
        <div className="flex items-center space-x-2 mr-4 bg-gray-100 p-1 rounded-lg">
            <span className="text-xs font-semibold text-gray-500 pl-2">View as:</span>
            <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-transparent border-none text-sm font-medium text-indigo-600 focus:ring-0 cursor-pointer py-1"
            >
                {availableRoles.map((r) => (
                    <option key={r} value={r}>{r}</option>
                ))}
            </select>
        </div>
    );
};

export default RoleSwitcher;
