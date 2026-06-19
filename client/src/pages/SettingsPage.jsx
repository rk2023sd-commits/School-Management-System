import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    School, BookOpen, Bell, Shield, Database, Save, Key,
    Upload, Smartphone, Mail, Globe, Clock, AlertTriangle, CheckCircle, RefreshCcw, Camera, Download
} from 'lucide-react';
import toast from 'react-hot-toast';

const ToggleSwitch = ({ checked, onChange }) => (
    <button
        type="button"
        onClick={onChange}
        className={`
            relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent 
            transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
            ${checked ? 'bg-indigo-600' : 'bg-gray-200'}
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

const SettingsPage = () => {
    const [activeTab, setActiveTab] = useState('school');
    const [isSaving, setIsSaving] = useState(false);

    // School Profile State
    const [schoolInfo, setSchoolInfo] = useState({
        name: 'Excellence Academy',
        address: '123 Education Lane, Springfield',
        phone: '+1 234 567 8900',
        email: 'admin@excellence.edu',
        website: 'www.excellence.edu',
        logo: null
    });

    // Notification State
    const [notifications, setNotifications] = useState({
        emailAlerts: true,
        smsAlerts: false,
        whatsappAlerts: true,
        feeReminders: true,
        eventUpdates: true
    });

    // Security State
    const [security, setSecurity] = useState({
        twoFactor: false,
        sessionTimeout: '30',
        passwordExpiry: '90'
    });

    const handleSave = () => {
        setIsSaving(true);
        // Simulate API call
        setTimeout(() => {
            setIsSaving(false);
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-white shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-black ring-opacity-5`}>
                    <div className="flex-1 w-0 p-4">
                        <div className="flex items-start">
                            <div className="flex-shrink-0 pt-0.5">
                                <CheckCircle className="h-10 w-10 text-green-500" />
                            </div>
                            <div className="ml-3 flex-1">
                                <p className="text-sm font-medium text-gray-900">Changes Saved!</p>
                                <p className="mt-1 text-sm text-gray-500">Your settings have been updated successfully.</p>
                            </div>
                        </div>
                    </div>
                </div>
            ));
        }, 1500);
    };

    const tabs = [
        { id: 'school', label: 'School Profile', icon: School },
        { id: 'academic', label: 'Academic & Structure', icon: BookOpen }, // Updated Label
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'backup', label: 'Backup & Restore', icon: Database },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
                    <p className="text-sm text-gray-500 mt-1">Configure general, academic, and security settings.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className={`
                        flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium 
                        hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95 disabled:opacity-70
                    `}
                >
                    {isSaving ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
            </div>

            <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden min-h-[600px] flex flex-col md:flex-row">
                {/* Sidebar Navigation */}
                <div className="w-full md:w-64 bg-gray-50/50 border-r border-gray-100 p-4 space-y-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                                w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                                ${activeTab === tab.id ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-gray-200' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}
                            `}
                        >
                            <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-indigo-600' : 'text-gray-400'}`} />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                            className="max-w-3xl"
                        >
                            {activeTab === 'school' && (
                                <div className="space-y-8">
                                    <div className="flex items-center gap-6">
                                        <div className="relative group cursor-pointer">
                                            <div className="w-24 h-24 rounded-full bg-indigo-50 border-2 border-indigo-100 flex items-center justify-center overflow-hidden">
                                                {schoolInfo.logo ? (
                                                    <img src={schoolInfo.logo} alt="School Logo" className="w-full h-full object-cover" />
                                                ) : (
                                                    <School className="w-10 h-10 text-indigo-300" />
                                                )}
                                            </div>
                                            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Camera className="w-6 h-6 text-white" />
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">School Branding</h3>
                                            <p className="text-sm text-gray-500 mb-3">Upload your school's logo here. Recommended size 500x500px.</p>
                                            <button className="text-sm text-indigo-600 font-medium hover:text-indigo-800 flex items-center gap-2">
                                                <Upload className="w-4 h-4" /> Upload New Logo
                                            </button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">School Name</label>
                                            <input type="text" value={schoolInfo.name} onChange={(e) => setSchoolInfo({ ...schoolInfo, name: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                                            <div className="relative">
                                                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                <input type="text" value={schoolInfo.website} onChange={(e) => setSchoolInfo({ ...schoolInfo, website: e.target.value })} className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none" />
                                            </div>
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                            <input type="text" value={schoolInfo.address} onChange={(e) => setSchoolInfo({ ...schoolInfo, address: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Contact</label>
                                            <div className="relative">
                                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                <input type="email" value={schoolInfo.email} onChange={(e) => setSchoolInfo({ ...schoolInfo, email: e.target.value })} className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                            <div className="relative">
                                                <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                <input type="tel" value={schoolInfo.phone} onChange={(e) => setSchoolInfo({ ...schoolInfo, phone: e.target.value })} className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'academic' && (
                                <div className="space-y-8">
                                    <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-start gap-3">
                                        <AlertTriangle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="text-sm font-bold text-indigo-900">Academic Structure Alert</h4>
                                            <p className="text-sm text-indigo-700 mt-1">Changes here affect the entire student database. Ensure all grades are finalized before promoting academic years.</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Academic Year</label>
                                            <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                                                <option>2023-2024</option>
                                                <option>2024-2025</option>
                                                <option>2025-2026</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Active Semester/Term</label>
                                            <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                                                <option>Term 1 (Fall)</option>
                                                <option>Term 2 (Spring)</option>
                                                <option>Summer Session</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Department & Course Setup Section */}
                                    <div className="pt-4 border-t border-gray-100">
                                        <h4 className="text-base font-bold text-gray-900 mb-4">Structure Configuration</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="p-4 border border-gray-200 rounded-xl hover:border-indigo-300 transition-colors cursor-pointer group bg-gray-50/50">
                                                <h5 className="font-semibold text-gray-900">Departments</h5>
                                                <p className="text-xs text-gray-500 mt-1">Manage faculties and department heads.</p>
                                                <button className="mt-3 text-xs font-medium text-indigo-600 group-hover:underline">Manage Departments &rarr;</button>
                                            </div>
                                            <div className="p-4 border border-gray-200 rounded-xl hover:border-indigo-300 transition-colors cursor-pointer group bg-gray-50/50">
                                                <h5 className="font-semibold text-gray-900">Courses & Credits</h5>
                                                <p className="text-xs text-gray-500 mt-1">Set credit limits and course prerequisites.</p>
                                                <button className="mt-3 text-xs font-medium text-indigo-600 group-hover:underline">Configure Courses &rarr;</button>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-bold text-gray-900 mb-3">Grading & Credit System</h4>
                                        <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                                            <table className="w-full text-sm text-left">
                                                <thead className="bg-gray-100 text-gray-600 font-medium">
                                                    <tr>
                                                        <th className="px-4 py-2">Grade Point</th>
                                                        <th className="px-4 py-2">Percentage Range</th>
                                                        <th className="px-4 py-2">Description</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-200">
                                                    {[
                                                        { g: '4.0 (A+)', r: '90 - 100%', d: 'Outstanding' },
                                                        { g: '3.7 (A)', r: '85 - 89%', d: 'Excellent' },
                                                        { g: '3.3 (B+)', r: '80 - 84%', d: 'Very Good' },
                                                        { g: '3.0 (B)', r: '75 - 79%', d: 'Good' },
                                                    ].map((row, i) => (
                                                        <tr key={i}>
                                                            <td className="px-4 py-2 font-bold text-gray-900">{row.g}</td>
                                                            <td className="px-4 py-2 text-gray-600">{row.r}</td>
                                                            <td className="px-4 py-2 text-gray-600">{row.d}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'notifications' && (
                                <div className="space-y-6">
                                    <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
                                        {[
                                            { id: 'emailAlerts', title: 'Email Notifications', desc: 'Receive daily summary and system alerts via email.' },
                                            { id: 'smsAlerts', title: 'SMS Alerts', desc: 'Get urgent notifications like attendance and emergency alerts via SMS.' },
                                            { id: 'whatsappAlerts', title: 'WhatsApp Integration', desc: 'Send fee reminders and report cards directly to WhatsApp.' },
                                            { id: 'feeReminders', title: 'Fee Payment Reminders', desc: 'Automatically remind parents 3 days before due date.' },
                                            { id: 'eventUpdates', title: 'Event Updates', desc: 'Notify parents about upcoming school events and holidays.' }
                                        ].map((item) => (
                                            <div key={item.id} className="p-4 flex items-center justify-between">
                                                <div>
                                                    <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                                                    <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                                                </div>
                                                <ToggleSwitch
                                                    checked={notifications[item.id]}
                                                    onChange={() => setNotifications({ ...notifications, [item.id]: !notifications[item.id] })}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'security' && (
                                <div className="space-y-8">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-4">Login Security</h3>
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl bg-white">
                                                <div className="flex items-center gap-4">
                                                    <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                                                        <Smartphone className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm font-bold text-gray-900">Two-Factor Authentication</h4>
                                                        <p className="text-xs text-gray-500">Secure admin accounts with 2FA.</p>
                                                    </div>
                                                </div>
                                                <ToggleSwitch
                                                    checked={security.twoFactor}
                                                    onChange={() => setSecurity({ ...security, twoFactor: !security.twoFactor })}
                                                />
                                            </div>

                                            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl bg-white">
                                                <div className="flex items-center gap-4">
                                                    <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                                                        <Key className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm font-bold text-gray-900">Password Policy</h4>
                                                        <p className="text-xs text-gray-500">Require strong passwords and regular rotation.</p>
                                                    </div>
                                                </div>
                                                <button className="text-sm text-indigo-600 font-medium hover:underline">Configure</button>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Login Activity</h3>
                                        <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                                            <table className="w-full text-sm text-left">
                                                <thead className="bg-gray-100 text-gray-600 font-medium">
                                                    <tr>
                                                        <th className="px-4 py-2">Device</th>
                                                        <th className="px-4 py-2">Location</th>
                                                        <th className="px-4 py-2">Time</th>
                                                        <th className="px-4 py-2">Status</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-200">
                                                    {[
                                                        { d: 'Windows PC (Chrome)', l: 'Springfield, USA', t: 'Just now', s: 'Active' },
                                                        { d: 'iPhone 13 (Mobile)', l: 'Springfield, USA', t: '2 hours ago', s: 'Logged Out' },
                                                        { d: 'MacBook Pro (Safari)', l: 'New York, USA', t: 'Yesterday', s: 'Logged Out' },
                                                    ].map((row, i) => (
                                                        <tr key={i}>
                                                            <td className="px-4 py-2 font-medium text-gray-900">{row.d}</td>
                                                            <td className="px-4 py-2 text-gray-600">{row.l}</td>
                                                            <td className="px-4 py-2 text-gray-600">{row.t}</td>
                                                            <td className="px-4 py-2">
                                                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${row.s === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>
                                                                    {row.s}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'backup' && (
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between p-6 bg-indigo-900 rounded-xl text-white">
                                        <div>
                                            <h3 className="text-lg font-bold">Cloud Backup is Active</h3>
                                            <p className="text-indigo-200 text-sm mt-1">Last backup: Today at 04:00 AM</p>
                                        </div>
                                        <div className="p-3 bg-white/10 rounded-full">
                                            <CheckCircle className="w-8 h-8 text-green-400" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="p-6 border border-gray-200 rounded-xl bg-white hover:border-indigo-300 transition-colors cursor-pointer group">
                                            <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                <Download className="w-6 h-6 text-indigo-600" />
                                            </div>
                                            <h4 className="font-bold text-gray-900">Download Backup</h4>
                                            <p className="text-sm text-gray-500 mt-1">Export full database snapshot as SQL file.</p>
                                        </div>
                                        <div className="p-6 border border-gray-200 rounded-xl bg-white hover:border-indigo-300 transition-colors cursor-pointer group">
                                            <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                <RefreshCcw className="w-6 h-6 text-indigo-600" />
                                            </div>
                                            <h4 className="font-bold text-gray-900">Restore Data</h4>
                                            <p className="text-sm text-gray-500 mt-1">Upload a backup file to restore system state.</p>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-bold text-gray-900 mb-3">Backup History</h4>
                                        <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                                            <table className="w-full text-sm text-left">
                                                <thead className="bg-gray-100 text-gray-600 font-medium">
                                                    <tr>
                                                        <th className="px-4 py-2">Date & Time</th>
                                                        <th className="px-4 py-2">Size</th>
                                                        <th className="px-4 py-2">Type</th>
                                                        <th className="px-4 py-2">Status</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-200">
                                                    {[
                                                        { d: 'Oct 24, 2023 04:00 AM', s: '450 MB', t: 'Automated', st: 'Success' },
                                                        { d: 'Oct 23, 2023 04:00 AM', s: '448 MB', t: 'Automated', st: 'Success' },
                                                        { d: 'Oct 22, 2023 02:15 PM', s: '448 MB', t: 'Manual', st: 'Success' },
                                                    ].map((row, i) => (
                                                        <tr key={i}>
                                                            <td className="px-4 py-2 font-medium text-gray-900">{row.d}</td>
                                                            <td className="px-4 py-2 text-gray-600">{row.s}</td>
                                                            <td className="px-4 py-2 text-gray-600">{row.t}</td>
                                                            <td className="px-4 py-2">
                                                                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                                                                    {row.st}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
