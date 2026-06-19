import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, Users, Lock, ChevronDown, ChevronRight,
    Check, X, Activity, UserPlus, Settings, Save, AlertCircle,
    Eye, Edit3, Trash2
} from 'lucide-react';
import toast from 'react-hot-toast';

// Mock Data
const ROLES = [
    { id: 1, name: 'Admin', description: 'Full access to all modules', users: 3, isSystem: true },
    { id: 2, name: 'Dean', description: 'Academic oversight & faculty management', users: 1, isSystem: false },
    { id: 3, name: 'HOD', description: 'Department level management', users: 4, isSystem: false },
    { id: 4, name: 'Faculty', description: 'Class & Student management', users: 42, isSystem: false },
    { id: 5, name: 'Student', description: 'View grades & attendance', users: 2400, isSystem: false },
    { id: 6, name: 'Parent', description: 'View student progress & fees', users: 2400, isSystem: false },
];

const MODULES = [
    { id: 'students', name: 'Student Management' },
    { id: 'faculty', name: 'Faculty Management' },
    { id: 'courses', name: 'Course Management' },
    { id: 'finance', name: 'Fees & Finance' },
    { id: 'reports', name: 'Reports & Analytics' },
    { id: 'settings', name: 'System Settings' },
];

// Initial Permissions State Helper
const generatePermissions = () => {
    const perms = {};
    ROLES.forEach(role => {
        perms[role.name] = {};
        MODULES.forEach(mod => {
            if (role.name === 'Admin') {
                perms[role.name][mod.id] = { view: true, create: true, edit: true, delete: true };
            } else {
                perms[role.name][mod.id] = { view: false, create: false, edit: false, delete: false };
            }
        });
    });
    // Set some defaults for demo
    perms['Dean']['faculty'] = { view: true, create: true, edit: true, delete: false };
    perms['HOD']['students'] = { view: true, create: false, edit: true, delete: false };
    return perms;
};

const RoleManagement = () => {
    const [selectedRole, setSelectedRole] = useState(ROLES[0]);
    const [permissions, setPermissions] = useState(generatePermissions());
    const [isSaving, setIsSaving] = useState(false);

    const handleToggle = (roleName, moduleId, action) => {
        if (roleName === 'Admin') return; // Prevent editing Admin

        setPermissions(prev => ({
            ...prev,
            [roleName]: {
                ...prev[roleName],
                [moduleId]: {
                    ...prev[roleName][moduleId],
                    [action]: !prev[roleName][moduleId][action]
                }
            }
        }));
    };

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            toast.success('Permissions updated successfully!');
        }, 800);
    };

    // Custom Switch Component
    const Switch = ({ checked, onChange, disabled }) => (
        <button
            onClick={onChange}
            disabled={disabled}
            className={`
                relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent 
                transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
                ${checked ? 'bg-indigo-600' : 'bg-gray-200'}
                ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            `}
        >
            <span
                className={`
                    pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 
                    transition duration-200 ease-in-out
                    ${checked ? 'translate-x-5' : 'translate-x-0'}
                `}
            />
        </button>
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Access Control</h1>
                    <p className="text-sm text-gray-500 mt-1">Configure role-based access permissions.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition-all active:scale-95">
                    <UserPlus className="w-4 h-4" /> Add Role
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
                {/* Roles Sidebar */}
                <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
                    <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">System Roles</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto p-2 space-y-1">
                        {ROLES.map((role) => (
                            <button
                                key={role.id}
                                onClick={() => setSelectedRole(role)}
                                className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-all ${selectedRole.id === role.id
                                        ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                                        : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${selectedRole.id === role.id ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-400'}`}>
                                        <Shield className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">{role.name}</p>
                                        <p className="text-[10px] opacity-70">{role.users} Users</p>
                                    </div>
                                </div>
                                {selectedRole.id === role.id && <ChevronRight className="w-4 h-4" />}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Permissions Matrix */}
                <div className="lg:col-span-9 flex flex-col gap-6">
                    <motion.div
                        key={selectedRole.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white rounded-xl shadow-sm border border-gray-100 flex-1 flex flex-col"
                    >
                        {/* Matrix Header */}
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
                            <div>
                                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                    {selectedRole.name} Permissions
                                    {selectedRole.isSystem && (
                                        <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-xs font-medium border border-blue-100">
                                            System Default
                                        </span>
                                    )}
                                </h2>
                                <p className="text-sm text-gray-500 mt-1">{selectedRole.description}</p>
                            </div>
                            <button
                                onClick={handleSave}
                                disabled={isSaving || selectedRole.name === 'Admin'}
                                className={`flex items-center gap-2 px-6 py-2 bg-gray-900 text-white rounded-lg font-medium shadow-sm transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-black`}
                            >
                                {isSaving ? <Activity className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                Save Changes
                            </button>
                        </div>

                        {/* Permission Table */}
                        <div className="p-6 overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="text-gray-500 border-b border-gray-100">
                                        <th className="text-left py-4 font-medium pl-2 w-1/3">Module Access</th>
                                        <th className="text-center py-4 font-medium w-32">View</th>
                                        <th className="text-center py-4 font-medium w-32">Create</th>
                                        <th className="text-center py-4 font-medium w-32">Edit</th>
                                        <th className="text-center py-4 font-medium w-32">Delete</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {MODULES.map((module) => {
                                        const perms = permissions[selectedRole.name][module.id];
                                        return (
                                            <tr key={module.id} className="group hover:bg-gray-50/50 transition-colors">
                                                <td className="py-4 pl-2">
                                                    <div className="font-medium text-gray-900">{module.name}</div>
                                                    <div className="text-xs text-gray-400 font-mono mt-0.5">module:{module.id}</div>
                                                </td>
                                                <td className="py-4 text-center">
                                                    <div className="flex justify-center">
                                                        <Switch
                                                            checked={perms.view}
                                                            onChange={() => handleToggle(selectedRole.name, module.id, 'view')}
                                                            disabled={selectedRole.name === 'Admin'}
                                                        />
                                                    </div>
                                                </td>
                                                <td className="py-4 text-center">
                                                    <div className="flex justify-center">
                                                        <Switch
                                                            checked={perms.create}
                                                            onChange={() => handleToggle(selectedRole.name, module.id, 'create')}
                                                            disabled={selectedRole.name === 'Admin'}
                                                        />
                                                    </div>
                                                </td>
                                                <td className="py-4 text-center">
                                                    <div className="flex justify-center">
                                                        <Switch
                                                            checked={perms.edit}
                                                            onChange={() => handleToggle(selectedRole.name, module.id, 'edit')}
                                                            disabled={selectedRole.name === 'Admin'}
                                                        />
                                                    </div>
                                                </td>
                                                <td className="py-4 text-center">
                                                    <div className="flex justify-center">
                                                        <Switch
                                                            checked={perms.delete}
                                                            onChange={() => handleToggle(selectedRole.name, module.id, 'delete')}
                                                            disabled={selectedRole.name === 'Admin'}
                                                        />
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Admin Warning Footer */}
                        {selectedRole.name === 'Admin' && (
                            <div className="mx-6 mb-6 p-4 bg-amber-50 rounded-xl border border-amber-100 flex items-start gap-3 text-amber-800 text-sm">
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                <p>
                                    <strong>Super Admin Access:</strong> Permissions for the Admin role cannot be modified to prevent system lockout.
                                    Admins have full access to all modules by default.
                                </p>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default RoleManagement;
