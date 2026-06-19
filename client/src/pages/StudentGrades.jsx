import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    TrendingUp,
    Download,
    ChevronDown,
    Award,
    BookOpen,
    GraduationCap,
    BarChart3,
    CheckCircle2,
    FileText,
    Search,
    Calendar
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from 'recharts';

const PERFORMANCE_DATA = [
    { sem: 'Sem 1', gpa: 8.2, cgpa: 8.2 },
    { sem: 'Sem 2', gpa: 8.5, cgpa: 8.35 },
    { sem: 'Sem 3', gpa: 7.9, cgpa: 8.2 },
    { sem: 'Sem 4', gpa: 8.8, cgpa: 8.35 },
];

const SEMESTER_RESULTS = {
    'Semester 4': [
        { subject: 'Machine Learning', code: 'CS401', internal: 24, external: 68, total: 92, grade: 'O', status: 'Pass' },
        { subject: 'Database Systems', code: 'CS402', internal: 22, external: 62, total: 84, grade: 'A+', status: 'Pass' },
        { subject: 'Computer Networks', code: 'CS403', internal: 19, external: 55, total: 74, grade: 'B+', status: 'Pass' },
        { subject: 'Software Engineering', code: 'CS404', internal: 23, external: 65, total: 88, grade: 'A+', status: 'Pass' },
        { subject: 'Open Elective', code: 'OE401', internal: 25, external: 70, total: 95, grade: 'O', status: 'Pass' },
    ],
    'Semester 3': [
        { subject: 'Data Structures', code: 'CS301', internal: 20, external: 58, total: 78, grade: 'A', status: 'Pass' },
        { subject: 'Discrete Math', code: 'CS302', internal: 18, external: 52, total: 70, grade: 'B', status: 'Pass' },
        { subject: 'Operating Systems', code: 'CS303', internal: 21, external: 60, total: 81, grade: 'A', status: 'Pass' },
        { subject: 'COA', code: 'CS304', internal: 22, external: 59, total: 81, grade: 'A', status: 'Pass' },
    ]
};

const AnimatedNumber = ({ value, duration = 1.5 }) => {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = parseFloat(value);
        if (start === end) return;

        let totalMiliseconds = duration * 1000;
        let incrementTime = (totalMiliseconds / end) / 50;

        let timer = setInterval(() => {
            start += 0.1;
            if (start >= end) {
                setDisplayValue(end.toFixed(2));
                clearInterval(timer);
            } else {
                setDisplayValue(start.toFixed(2));
            }
        }, incrementTime);

        return () => clearInterval(timer);
    }, [value, duration]);

    return <span>{displayValue}</span>;
};

const StudentGrades = () => {
    const [selectedSem, setSelectedSem] = useState('Semester 4');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const results = SEMESTER_RESULTS[selectedSem] || [];
    const currentGPA = PERFORMANCE_DATA.find(d => d.sem === (selectedSem === 'Semester 4' ? 'Sem 4' : 'Sem 3'))?.gpa || 0;

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-12">

            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-indigo-600 rounded-[1.5rem] shadow-xl shadow-indigo-100 flex-shrink-0">
                        <Award className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Academic Report</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Grading & Result Portal</p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    {/* Semester Selector */}
                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="flex items-center gap-3 px-6 py-3 bg-white border border-gray-100 rounded-2xl shadow-soft hover:shadow-card transition-all font-bold text-sm text-gray-700 whitespace-nowrap"
                        >
                            <Calendar className="w-4 h-4 text-indigo-500" />
                            {selectedSem}
                            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {isDropdownOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 overflow-hidden"
                                >
                                    {Object.keys(SEMESTER_RESULTS).map((sem) => (
                                        <button
                                            key={sem}
                                            onClick={() => {
                                                setSelectedSem(sem);
                                                setIsDropdownOpen(false);
                                            }}
                                            className={`w-full text-left px-6 py-3 text-sm font-bold transition-colors hover:bg-indigo-50 ${selectedSem === sem ? 'text-indigo-600 bg-indigo-50/50' : 'text-gray-600'}`}
                                        >
                                            {sem}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <button className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-2xl font-bold text-sm hover:bg-gray-800 shadow-xl shadow-gray-200 transition-all active:scale-95">
                        <Download className="w-4 h-4" />
                        Download Marksheet
                    </button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "Current GPA", value: currentGPA, icon: GraduationCap, color: "text-indigo-600", bg: "bg-indigo-50", animate: true },
                    { label: "CGPA", value: "8.35", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50", animate: true },
                    { label: "Credits Earned", value: "64", icon: BookOpen, color: "text-blue-600", bg: "bg-blue-50" },
                    { label: "Rank", value: "#04", icon: Award, color: "text-orange-600", bg: "bg-orange-50" },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -5 }}
                        className="bg-white p-6 rounded-[2rem] shadow-soft border border-gray-100 transition-all group"
                    >
                        <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <h4 className="text-3xl font-black text-gray-900">
                            {stat.animate ? <AnimatedNumber value={stat.value} /> : stat.value}
                        </h4>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{stat.label}</p>
                    </motion.div>
                ))}
            </div>

            {/* Chart & Tables */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

                {/* Performance Chart */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="xl:col-span-12 lg:col-span-12 bg-white p-8 rounded-[2.5rem] shadow-soft border border-gray-100"
                >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                        <div>
                            <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-indigo-600" /> Performance Analytics
                            </h2>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Academic Progress Comparison</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">GPA</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">CGPA</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={PERFORMANCE_DATA}>
                                <defs>
                                    <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                                <XAxis
                                    dataKey="sem"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 700 }}
                                    dy={10}
                                />
                                <YAxis
                                    domain={[0, 10]}
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 700 }}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ fontWeight: 800, fontSize: '12px' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="gpa"
                                    stroke="#6366f1"
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#colorGpa)"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="cgpa"
                                    stroke="#10b981"
                                    strokeWidth={2}
                                    strokeDasharray="5 5"
                                    fill="none"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Grade Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="xl:col-span-12 bg-white rounded-[2.5rem] shadow-soft border border-gray-100 overflow-hidden"
                >
                    <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                        <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-2">
                            <FileText className="w-5 h-5 text-indigo-600" /> Result Details
                        </h2>
                        <div className="hidden sm:flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                            <CheckCircle2 className="w-3.5 h-3.5" /> All Records Verified
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50/50">
                                <tr>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Subject</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Internal</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">External</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Total</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Grade</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {results.map((item, idx) => (
                                    <motion.tr
                                        key={idx}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="group hover:bg-gray-50/50 transition-colors"
                                    >
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black text-xs">
                                                    {item.code}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-gray-900">{item.subject}</p>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-0.5">Theory + Practical</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-black text-gray-700">{item.internal}</span>
                                                <span className="text-[10px] font-bold text-gray-300">/ 25</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-black text-gray-700">{item.external}</span>
                                                <span className="text-[10px] font-bold text-gray-300">/ 75</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-sm font-black border border-indigo-100/50">
                                                {item.total}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center text-sm font-black ${item.grade === 'O' ? 'bg-indigo-100 text-indigo-700 shadow-sm' : 'bg-gray-100 text-gray-700'
                                                }`}>
                                                {item.grade}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                                                {item.status}
                                            </span>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-8 bg-gray-50/30 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-gray-50">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Last updated: Mar 02, 2026</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="text-right">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Pass Percentage</p>
                                <p className="text-lg font-black text-gray-900 tracking-tight">100%</p>
                            </div>
                            <div className="w-px h-10 bg-gray-200 hidden md:block" />
                            <div className="text-right">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Credits</p>
                                <p className="text-lg font-black text-indigo-600 tracking-tight">18 Credits</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};

export default StudentGrades;
