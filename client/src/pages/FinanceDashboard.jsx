import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    DollarSign, Briefcase, FileText, CreditCard, TrendingUp,
    Download, Printer, Search, Filter, CheckCircle, Clock,
    AlertCircle, Plus, ChevronDown, ChevronRight, GraduationCap, X
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';

// Mock Data
const COURSES = [
    { id: 1, name: 'B.Tech CS', totalFee: 150000, collected: 85000, pending: 65000, students: 240 },
    { id: 2, name: 'B.Tech ME', totalFee: 140000, collected: 90000, pending: 50000, students: 180 },
    { id: 3, name: 'MBA', totalFee: 200000, collected: 120000, pending: 80000, students: 120 },
];

const PAYMENT_STATUS = [
    { name: 'Paid Full', value: 450, color: '#10B981' },
    { name: 'Partial', value: 120, color: '#F59E0B' },
    { name: 'Unpaid', value: 50, color: '#EF4444' },
];

const SCHOLARSHIPS = [
    { id: 'S001', name: 'Merit', type: 'Academic', recipients: 45, amount: 25000 },
    { id: 'S002', name: 'Sports', type: 'Athletic', recipients: 12, amount: 15000 },
    { id: 'S003', name: 'Need Based', type: 'Financial Aid', recipients: 28, amount: 20000 },
];

const SEMESTER_PAYMENTS = [
    { semester: 'Sem 1', paid: 85, pending: 15 },
    { semester: 'Sem 2', paid: 70, pending: 30 },
    { semester: 'Sem 3', paid: 60, pending: 40 },
    { semester: 'Sem 4', paid: 40, pending: 60 },
];

const FinanceDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);

    // Expandable Card Component
    const FinanceCard = ({ course }) => {
        const [expanded, setExpanded] = useState(false);
        const percent = Math.round((course.collected / course.totalFee) * 100);

        return (
            <motion.div
                layout
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
            >
                <div
                    onClick={() => setExpanded(!expanded)}
                    className="p-5 cursor-pointer hover:bg-gray-50 transition-colors flex justify-between items-center"
                >
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg flex items-center justify-center ${expanded ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'}`}>
                            <GraduationCap className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-lg">{course.name}</h3>
                            <p className="text-sm text-gray-500">{course.students} Students Enrolled</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="text-right">
                            <p className="text-xs text-gray-400 uppercase font-semibold">Collection Status</p>
                            <div className="flex items-center gap-2">
                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                    <div className={`h-2 rounded-full ${percent > 75 ? 'bg-emerald-500' : 'bg-yellow-500'}`} style={{ width: `${percent}%` }}></div>
                                </div>
                                <span className="text-sm font-bold text-gray-700">{percent}%</span>
                            </div>
                        </div>
                        {expanded ? <ChevronDown className="w-5 h-5 text-gray-400" /> : <ChevronRight className="w-5 h-5 text-gray-400" />}
                    </div>
                </div>

                <AnimatePresence>
                    {expanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-gray-50 border-t border-gray-100"
                        >
                            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-1">
                                    <p className="text-sm text-gray-500">Total Expected Revenue</p>
                                    <h4 className="text-xl font-bold text-gray-900">${course.totalFee.toLocaleString()}</h4>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm text-gray-500">Collected Amount</p>
                                    <h4 className="text-xl font-bold text-emerald-600">${course.collected.toLocaleString()}</h4>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm text-gray-500">Pending Dues</p>
                                    <h4 className="text-xl font-bold text-red-500">${course.pending.toLocaleString()}</h4>
                                </div>
                                <div className="col-span-full pt-4 flex gap-3">
                                    <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-2">
                                        <FileText className="w-4 h-4" /> View Detailed Report
                                    </button>
                                    <button className="text-sm font-medium text-gray-600 hover:text-gray-900 flex items-center gap-2">
                                        <Printer className="w-4 h-4" /> Print Summary
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        );
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Financial Overview</h1>
                    <p className="text-sm text-gray-500 mt-1">Track fee collections, manage scholarships, and analyze revenue.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                        <Download className="w-4 h-4" /> Export Data
                    </button>
                    <button
                        onClick={() => setInvoiceModalOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        <Plus className="w-4 h-4" /> Generate Invoice
                    </button>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Total Revenue', value: '$1.2M', sub: '+12% vs last year', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Outstanding Dues', value: '$85k', sub: '150 Students', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
                    { label: 'Scholarships Given', value: '$120k', sub: '45 Active Grants', icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Avg Collection Rate', value: '92%', sub: 'Healthy', icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50' }
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -4 }}
                        className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between"
                    >
                        <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1 mb-1">{stat.value}</h3>
                            <p className="text-xs font-medium text-gray-400">{stat.sub}</p>
                        </div>
                        <div className={`p-3 rounded-xl ${stat.bg}`}>
                            <stat.icon className={`w-5 h-5 ${stat.color}`} />
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Course-wise Fee Structure (Left Col) */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-gray-900">Course Financials</h3>
                        <button className="text-sm text-indigo-600 font-medium hover:underline">View All Courses</button>
                    </div>
                    <div className="space-y-4">
                        {COURSES.map(course => (
                            <FinanceCard key={course.id} course={course} />
                        ))}
                    </div>

                    {/* Semester Chart */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Payment Status by Semester</h3>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={SEMESTER_PAYMENTS} barGap={0} barSize={32}>
                                    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#F3F4F6" />
                                    <XAxis dataKey="semester" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                    <Tooltip cursor={{ fill: '#F9FAFB' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Bar dataKey="paid" name="Paid %" fill="#10B981" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="pending" name="Pending %" fill="#EF4444" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                    {/* Overall Payment Status Pie */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Collection Status</h3>
                        <div className="h-56 relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={PAYMENT_STATUS}
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {PAYMENT_STATUS.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-3xl font-bold text-gray-900">620</span>
                                <span className="text-xs text-gray-500 uppercase">Students</span>
                            </div>
                        </div>
                        <div className="mt-4 space-y-2">
                            {PAYMENT_STATUS.map((item) => (
                                <div key={item.name} className="flex justify-between items-center text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                        <span className="text-gray-600">{item.name}</span>
                                    </div>
                                    <span className="font-semibold text-gray-900">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Scholarship Indicators */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-gray-900">Scholarships</h3>
                            <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-semibold">Active: 3</span>
                        </div>
                        <div className="space-y-4">
                            {SCHOLARSHIPS.map((schol) => (
                                <div key={schol.id} className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className="font-bold text-gray-800 text-sm">{schol.name}</h4>
                                        <span className="text-xs font-mono text-gray-500">{schol.id}</span>
                                    </div>
                                    <p className="text-xs text-gray-500 mb-2">{schol.type}</p>
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="flex items-center gap-1 text-gray-600">
                                            <Briefcase className="w-3 h-3" /> {schol.recipients} Students
                                        </span>
                                        <span className="font-bold text-emerald-600">${schol.amount.toLocaleString()}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-4 py-2 border border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:bg-gray-50 hover:text-indigo-600 transition-colors">
                            + Add New Scholarship
                        </button>
                    </div>
                </div>
            </div>

            {/* Quick Invoice Modal */}
            <Modal
                isOpen={invoiceModalOpen}
                onClose={() => setInvoiceModalOpen(false)}
                title="Generate Invoice"
            >
                <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm max-w-md mx-auto" id="printable-area">
                    <div className="text-center mb-8">
                        <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3 text-white">
                            <DollarSign className="w-6 h-6" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">Payment Invoice</h2>
                        <p className="text-sm text-gray-500">Invoice #INV-2024-001</p>
                    </div>

                    <div className="space-y-4 mb-8">
                        <div className="flex justify-between text-sm py-2 border-b border-dashed border-gray-200">
                            <span className="text-gray-500">Student Name</span>
                            <span className="font-medium text-gray-900">Alex Johnson</span>
                        </div>
                        <div className="flex justify-between text-sm py-2 border-b border-dashed border-gray-200">
                            <span className="text-gray-500">Course</span>
                            <span className="font-medium text-gray-900">B.Tech CS (Sem 4)</span>
                        </div>
                        <div className="flex justify-between text-sm py-2 border-b border-dashed border-gray-200">
                            <span className="text-gray-500">Amount Paid</span>
                            <span className="font-bold text-emerald-600">$45,000</span>
                        </div>
                        <div className="flex justify-between text-sm py-2 border-b border-dashed border-gray-200">
                            <span className="text-gray-500">Payment Date</span>
                            <span className="font-medium text-gray-900">{new Date().toLocaleDateString()}</span>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={() => setInvoiceModalOpen(false)}
                            className="flex-1 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => toast.success('Invoice Sent!')}
                            className="flex-1 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 shadow-sm"
                        >
                            Print Details
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default FinanceDashboard;
