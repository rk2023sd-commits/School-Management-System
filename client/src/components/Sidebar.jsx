import React from 'react';
import { NavLink } from 'react-router-dom';
import { X, GraduationCap, ChevronLeft, ChevronRight, LogOut, Settings, User } from 'lucide-react';
import { ROLE_MENUS } from '../utils/mockData.js';
import { useUserRole } from '../context/UserRoleContext';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ sidebarOpen, setSidebarOpen, isCollapsed, setIsCollapsed }) => {
    const { role } = useUserRole();
    const menuItems = ROLE_MENUS[role] || ROLE_MENUS.Admin;

    return (
        <>
            {/* Mobile Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar Container */}
            <motion.div
                className={`fixed inset-y-0 left-0 z-30 flex flex-col bg-white border-r border-gray-100 shadow-xl lg:shadow-none lg:static transition-all duration-300
                    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                    ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}
                `}
            >
                {/* Logo Section */}
                <div className={`flex items-center h-16 px-4 border-b border-gray-100 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
                    <div className="flex items-center gap-3 overflow-hidden">
                        <div className="flex-shrink-0 w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                            <GraduationCap className="w-6 h-6" />
                        </div>
                        {!isCollapsed && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.1 }}
                                className="flex flex-col"
                            >
                                <span className="text-lg font-bold text-gray-900 tracking-tight">EduMaster</span>
                                <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">College System</span>
                            </motion.div>
                        )}
                    </div>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden text-gray-500 hover:text-gray-700"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Desktop Collapse Toggle */}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="hidden lg:flex absolute -right-3 top-20 bg-white border border-gray-200 rounded-full p-1 text-gray-400 hover:text-indigo-600 shadow-sm z-50"
                >
                    {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                    {!isCollapsed && (
                        <div className="px-3 mb-6">
                            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Main Menu</h3>
                        </div>
                    )}

                    {menuItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            title={isCollapsed ? item.name : ''}
                            className={({ isActive }) =>
                                `flex items-center px-3 py-2.5 rounded-xl transition-all duration-200 group relative
                                ${isActive
                                    ? 'bg-indigo-50 text-indigo-600 shadow-sm'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }
                                ${isCollapsed ? 'justify-center' : ''}`
                            }
                        >
                            <item.icon className={`w-5 h-5 flex-shrink-0 transition-colors ${isCollapsed ? '' : 'mr-3'}`} />

                            {!isCollapsed && (
                                <span className="font-medium text-sm whitespace-nowrap">{item.name}</span>
                            )}

                            {isCollapsed && (
                                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                                    {item.name}
                                </div>
                            )}
                        </NavLink>
                    ))}
                </div>

                {/* User Profile */}
                <div className="p-4 border-t border-gray-100">
                    <button className={`flex items-center w-full p-2 rounded-xl hover:bg-gray-50 transition-colors ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5 flex-shrink-0">
                            <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                                <span className="font-bold text-indigo-600 text-sm">{role.substring(0, 2).toUpperCase()}</span>
                            </div>
                        </div>
                        {!isCollapsed && (
                            <div className="text-left overflow-hidden">
                                <p className="text-sm font-semibold text-gray-900 truncate">Alex Morgan</p>
                                <p className="text-xs text-gray-500 truncate">{role}</p>
                            </div>
                        )}
                        {!isCollapsed && <Settings className="w-4 h-4 text-gray-400 ml-auto" />}
                    </button>
                </div>
            </motion.div>
        </>
    );
};

export default Sidebar;
