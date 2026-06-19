import React, { useState } from 'react';
import { Search, Bell, Menu, User, Settings, LogOut, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import RoleSwitcher from './RoleSwitcher';

const Header = ({ sidebarOpen, setSidebarOpen }) => {
    const [profileOpen, setProfileOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);

    return (
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-20">
            {/* Left Section: Mobile Menu & Search */}
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="p-2 -ml-2 text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 hover:text-gray-900 focus:outline-none"
                >
                    <Menu className="h-6 w-6" />
                </button>

                <div className="hidden lg:flex w-full max-w-md">
                    <div className="relative w-full">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Type to search..."
                            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl leading-5 bg-gray-50/50 text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 sm:text-sm transition-all"
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                            <span className="text-gray-400 text-xs border border-gray-200 rounded px-1.5 py-0.5">Ctrl K</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Section: Actions & Profile */}
            <div className="flex items-center justify-end gap-3 sm:gap-4">
                <div className="hidden sm:block">
                    <RoleSwitcher />
                </div>

                {/* Notifications */}
                <div className="relative">
                    <button
                        onClick={() => setNotificationsOpen(!notificationsOpen)}
                        className="p-2 text-gray-500 rounded-full hover:bg-gray-100 hover:text-indigo-600 transition-colors relative"
                    >
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                    </button>

                    <AnimatePresence>
                        {notificationsOpen && (
                            <>
                                <div onClick={() => setNotificationsOpen(false)} className="fixed inset-0 z-30" />
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl ring-1 ring-black ring-opacity-5 z-40 overflow-hidden"
                                >
                                    <div className="p-4 border-b border-gray-50 flex justify-between items-center">
                                        <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
                                        <button className="text-xs text-indigo-600 hover:text-indigo-800 font-medium">Mark all read</button>
                                    </div>
                                    <div className="max-h-96 overflow-y-auto">
                                        {[1, 2, 3].map((_, i) => (
                                            <div key={i} className="p-4 hover:bg-gray-50 border-b border-gray-50 transition-colors cursor-pointer">
                                                <div className="flex gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                                                        <Bell className="w-4 h-4" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-800 line-clamp-2">New assignment graded in Mathematics.</p>
                                                        <p className="text-xs text-gray-500 mt-1">2 mins ago</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-3 bg-gray-50 text-center">
                                        <button className="text-xs text-gray-500 hover:text-gray-700 font-medium">View detailed logs</button>
                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setProfileOpen(!profileOpen)}
                        className="flex items-center gap-2 focus:outline-none"
                    >
                        <div className="h-9 w-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold border-2 border-white shadow-sm ring-1 ring-gray-100">
                            AM
                        </div>
                        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                        {profileOpen && (
                            <>
                                <div onClick={() => setProfileOpen(false)} className="fixed inset-0 z-30" />
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 z-40 overflow-hidden text-sm font-medium"
                                >
                                    <div className="p-4 border-b border-gray-50 bg-gray-50/50">
                                        <p className="text-gray-900 font-semibold">Alex Morgan</p>
                                        <p className="text-xs text-gray-500">alex.morgan@college.edu</p>
                                    </div>
                                    <div className="p-2">
                                        <a href="#" className="flex items-center px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-indigo-600 transition-colors">
                                            <User className="mr-3 h-4 w-4" /> Profile
                                        </a>
                                        <a href="#" className="flex items-center px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-indigo-600 transition-colors">
                                            <Settings className="mr-3 h-4 w-4" /> Account Settings
                                        </a>
                                    </div>
                                    <div className="p-2 border-t border-gray-50">
                                        <a href="#" className="flex items-center px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors">
                                            <LogOut className="mr-3 h-4 w-4" /> Sign out
                                        </a>
                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    );
};

export default Header;
