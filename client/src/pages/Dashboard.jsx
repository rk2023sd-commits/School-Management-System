import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { MOCK_STATS_BY_ROLE, RECENT_ACTIVITY } from '../utils/mockData.js';
import { TrendingUp, Users, Calendar, Plus, Download } from 'lucide-react';
import { useUserRole } from '../context/UserRoleContext';
import Modal from '../components/Modal'; // Ensure this path is correct
import toast from 'react-hot-toast';
import StudentDashboard from './StudentDashboard';

// Mock Data for Charts
const admissionData = [
    { name: 'Jan', students: 40 },
    { name: 'Feb', students: 30 },
    { name: 'Mar', students: 20 },
    { name: 'Apr', students: 27 },
    { name: 'May', students: 18 },
    { name: 'Jun', students: 23 },
    { name: 'Jul', students: 34 },
];

const feeData = [
    { name: 'Jan', collected: 4000, pending: 2400 },
    { name: 'Feb', collected: 3000, pending: 1398 },
    { name: 'Mar', collected: 2000, pending: 9800 },
    { name: 'Apr', collected: 2780, pending: 3908 },
    { name: 'May', collected: 1890, pending: 4800 },
    { name: 'Jun', collected: 2390, pending: 3800 },
    { name: 'Jul', collected: 3490, pending: 4300 },
];

const attendanceData = [
    { name: 'Present', value: 85, color: '#10B981' },
    { name: 'Absent', value: 10, color: '#EF4444' },
    { name: 'Leave', value: 5, color: '#F59E0B' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

import TeacherDashboard from './TeacherDashboard';
import HODDashboard from './HODDashboard';
import DirectorDashboard from './DirectorDashboard';
import AccountantDashboard from './AccountantDashboard';
import ParentDashboard from './ParentDashboard';
import AdminDashboard from './AdminDashboard';

const Dashboard = () => {
    const { role } = useUserRole();
    const stats = MOCK_STATS_BY_ROLE[role] || MOCK_STATS_BY_ROLE.Admin;
    const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);

    if (role === 'Student') {
        return <StudentDashboard />;
    }

    if (role === 'Admin') {
        return <AdminDashboard />;
    }

    if (role === 'Teacher') {
        return <TeacherDashboard />;
    }
    if (role === 'HOD') return <HODDashboard />;
    if (role === 'Director') return <DirectorDashboard />;
    if (role === 'Accountant') return <AccountantDashboard />;
    if (role === 'Parent') return <ParentDashboard />;

    const handleDownloadReport = () => {
        toast.success("Downloading report...", {
            icon: '📄',
            style: {
                borderRadius: '10px',
                background: '#333',
                color: '#fff',
            },
        });
        setTimeout(() => toast.success("Report downloaded successfully!"), 2000);
    };

    const handleAddStudent = () => {
        setIsAdmissionModalOpen(true);
    };

    const submitAdmission = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setIsAdmissionModalOpen(false);
            toast.success("Student admitted successfully!", {
                duration: 4000,
                position: 'top-center',
            });
        }, 800);
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6 pb-10"
        >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{role} Dashboard</h1>
                    <p className="text-sm text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
                </div>
                <div className="flex space-x-3 w-full sm:w-auto">
                    <button
                        onClick={handleDownloadReport}
                        className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-sm transition-all active:scale-95"
                    >
                        <Download className="w-4 h-4" /> Report
                    </button>
                    {role === 'Admin' && (
                        <button
                            onClick={handleAddStudent}
                            className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-4 py-2 bg-indigo-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-sm transition-all active:scale-95"
                        >
                            <Plus className="w-4 h-4" /> Add Student
                        </button>
                    )}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {stats.map((stat) => (
                    <motion.div
                        key={stat.title}
                        variants={itemVariants}
                        className="bg-white overflow-hidden shadow-soft rounded-2xl border border-gray-100 p-5 hover:shadow-card transition-shadow duration-300 relative group"
                    >
                        <div className="flex items-center">
                            <div className={`flex-shrink-0 rounded-xl p-3 ${stat.color} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}>
                                <stat.icon className={`h-6 w-6 ${stat.color.replace('bg-', 'text-')}`} aria-hidden="true" />
                            </div>
                            <div className="ml-4 w-0 flex-1">
                                <dl>
                                    <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">{stat.title}</dt>
                                    <dd className="flex items-baseline mt-1">
                                        <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                                    </dd>
                                </dl>
                            </div>
                        </div>
                        {stat.change && (
                            <div className={`absolute top-4 right-4 flex items-center text-xs font-bold ${stat.change.includes('+') ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
                                } px-2 py-1 rounded-full`}>
                                {stat.change}
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Charts Section - Only show for Admin/Director/Accountant usually, but showing for demo */}
            {(role === 'Admin' || role === 'Director' || role === 'Accountant') && (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {/* Admission Trends */}
                    <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl shadow-soft border border-gray-100 xl:col-span-2">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Admissions Overview</h3>
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={admissionData}>
                                    <defs>
                                        <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Area type="monotone" dataKey="students" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorStudents)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Attendance Pie Chart */}
                    <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl shadow-soft border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Today's Attendance</h3>
                        <div className="h-64 w-full relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={attendanceData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {attendanceData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-3xl font-bold text-gray-900">95%</span>
                                <span className="text-xs text-gray-500">Present</span>
                            </div>
                        </div>
                        <div className="flex justify-center gap-4 mt-4">
                            {attendanceData.map((entry) => (
                                <div key={entry.name} className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
                                    <span className="text-xs font-medium text-gray-600">{entry.name}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Fee Collection Bar Chart */}
                    <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl shadow-soft border border-gray-100 xl:col-span-3">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-gray-900">Fee Collection Analysis</h3>
                            <select className="text-sm border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 cursor-pointer bg-gray-50 px-3 py-1">
                                <option>Last 6 Months</option>
                                <option>Last Year</option>
                            </select>
                        </div>
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={feeData} barSize={20}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                    <Tooltip
                                        cursor={{ fill: 'transparent' }}
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Bar dataKey="collected" name="Collected" fill="#10B981" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="pending" name="Pending" fill="#EF4444" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>
            )}

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* Recent Activity */}
                <motion.div
                    variants={itemVariants}
                    className="bg-white shadow-soft rounded-2xl border border-gray-100 overflow-hidden"
                >
                    <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                        <h3 className="text-lg leading-6 font-bold text-gray-900">Recent Activity</h3>
                        <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 hover:underline">View all</a>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {RECENT_ACTIVITY.map((activity, idx) => (
                            <div key={idx} className="px-6 py-4 hover:bg-gray-50 transition-colors duration-200 bg-white">
                                <div className="flex items-center space-x-4">
                                    <div className="flex-shrink-0">
                                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-100 to-white flex items-center justify-center text-indigo-600 font-bold text-sm border border-indigo-100 shadow-sm">
                                            {activity.user.substring(0, 2)}
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-gray-900 truncate">{activity.user}</p>
                                        <p className="text-sm text-gray-500 truncate">{activity.action}</p>
                                    </div>
                                    <div className="inline-flex items-center text-xs font-semibold text-gray-400 bg-gray-50 px-2 py-1 rounded-full">
                                        {activity.time}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Upcoming Events */}
                <motion.div
                    variants={itemVariants}
                    className="bg-white shadow-soft rounded-2xl border border-gray-100 overflow-hidden"
                >
                    <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                        <h3 className="text-lg leading-6 font-bold text-gray-900">Upcoming Schedule</h3>
                        <Calendar className="h-5 w-5 text-gray-400" />
                    </div>
                    <div className="p-6 bg-white">
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center p-4 rounded-xl border border-gray-100 hover:border-indigo-200 hover:shadow-sm transition-all cursor-pointer group bg-white">
                                    <div className="flex-shrink-0 bg-indigo-50 text-indigo-600 rounded-xl p-3 text-center w-14 group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-sm">
                                        <span className="block text-xs font-bold uppercase opacity-80">FEB</span>
                                        <span className="block text-xl font-bold">{10 + i}</span>
                                    </div>
                                    <div className="ml-4 flex-1">
                                        <h4 className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">Parent Teacher Meeting</h4>
                                        <p className="text-xs text-gray-500 mt-0.5">10:00 AM - 12:00 PM • Main Hall</p>
                                    </div>
                                    <div className="ml-2">
                                        <div className="h-2.5 w-2.5 rounded-full bg-green-500 ring-4 ring-green-100"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Admission Modal */}
            <Modal
                isOpen={isAdmissionModalOpen}
                onClose={() => setIsAdmissionModalOpen(false)}
                title="New Student Admission"
            >
                <form onSubmit={submitAdmission} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input
                            type="text"
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
                            placeholder="e.g. Alice Johnson"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Class</label>
                        <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border">
                            <option>Class 1</option>
                            <option>Class 2</option>
                            <option>Class 3</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Guardian Contact</label>
                        <input
                            type="tel"
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
                            placeholder="+1 (555) 000-0000"
                        />
                    </div>

                    <div className="flex justify-end pt-4">
                        <button
                            type="button"
                            onClick={() => setIsAdmissionModalOpen(false)}
                            className="mr-3 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-indigo-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none shadow-sm"
                        >
                            Confirm Admission
                        </button>
                    </div>
                </form>
            </Modal>
        </motion.div>
    );
};

export default Dashboard;
