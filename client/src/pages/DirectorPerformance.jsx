import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users,
    TrendingUp,
    Award,
    AlertTriangle,
    ChevronRight,
    Search,
    Filter,
    CheckCircle2,
    BookOpen,
    Activity,
    ArrowUpRight,
    Star,
    MoreVertical,
    BarChart3
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, Cell, Legend, Radar, RadarChart, PolarGrid, PolarAngleAxis
} from 'recharts';
import toast from 'react-hot-toast';

const DEPT_COMPARISON = [
    { name: 'Computer Sci', avgResult: 88, attendance: 92, assignments: 95 },
    { name: 'Mechanical', avgResult: 76, attendance: 85, assignments: 80 },
    { name: 'Electrical', avgResult: 82, attendance: 89, assignments: 88 },
    { name: 'Civil Eng', avgResult: 74, attendance: 84, assignments: 78 },
    { name: 'Management', avgResult: 91, attendance: 95, assignments: 96 },
];

const TOP_FACULTY = [
    { id: 1, name: 'Dr. Sarah Miller', dept: 'Computer Sci', score: 98, result: 96, image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { id: 2, name: 'Prof. Alan Turing', dept: 'Management', score: 97, result: 94, image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alan' },
    { id: 3, name: 'Dr. Emily Chen', dept: 'Computer Sci', score: 95, result: 92, image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily' },
];

const PERFORMANCE_ALERTS = [
    { id: 1, name: 'Prof. James Wilson', dept: 'Mechanical', issue: 'Low result average (62%)', priority: 'High' },
    { id: 2, name: 'Dr. John Doe', dept: 'Civil Eng', issue: 'Low attendance handling (74%)', priority: 'Medium' },
];

const PerformanceRing = ({ score, size = 60, strokeWidth = 5 }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (score / 100) * circumference;

    const getColor = (s) => {
        if (s >= 90) return '#10b981';
        if (s >= 80) return '#6366f1';
        if (s >= 70) return '#f59e0b';
        return '#f43f5e';
    };

    return (
        <div className="relative flex items-center justify-center">
            <svg width={size} height={size} className="transform -rotate-90">
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="#f1f5f9"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                />
                <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={getColor(score)}
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                />
            </svg>
            <span className="absolute text-[10px] font-black">{score}%</span>
        </div>
    );
};

const DirectorPerformance = () => {
    const [selectedDept, setSelectedDept] = useState('All Departments');
    const [searchTerm, setSearchTerm] = useState('');

    const departments = ['All Departments', 'Computer Sci', 'Mechanical', 'Electrical', 'Civil Eng', 'Management'];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-16">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-indigo-600 rounded-[1.5rem] shadow-xl shadow-indigo-100/50">
                        <Activity className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight italic uppercase">Staff Performance Intelligence</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-[0.2em] leading-none">Global Faculty Efficiency & Academic Impact</p>
                    </div>
                </div>

                <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-soft border border-gray-100">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Identify faculty..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-50 rounded-xl text-xs font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 w-48"
                        />
                    </div>
                    <select
                        value={selectedDept}
                        onChange={(e) => setSelectedDept(e.target.value)}
                        className="bg-transparent text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-indigo-600 cursor-pointer focus:outline-none px-2"
                    >
                        {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                    </select>
                </div>
            </div>

            {/* Performance KPIs & Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Global Performance Comparison (Left) */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-8 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100"
                >
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Departmental Efficiency Registry</h2>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Cross-Functional Success Metrics</p>
                        </div>
                        <div className="flex gap-6">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-indigo-600" />
                                <span className="text-[9px] font-black text-gray-400 uppercase">Avg Result</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                                <span className="text-[9px] font-black text-gray-400 uppercase">Attendance</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={DEPT_COMPARISON} barGap={12}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dy={15} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dx={-15} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '25px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)' }}
                                    cursor={{ fill: 'transparent' }}
                                />
                                <Bar dataKey="avgResult" name="Avg Result" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={24} />
                                <Bar dataKey="attendance" name="Attendance Handling" fill="#10b981" radius={[8, 8, 0, 0]} barSize={24} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Performance Mix (Right) */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="lg:col-span-4 bg-gray-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden h-full flex flex-col"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <BarChart3 className="w-32 h-32" />
                    </div>
                    <div className="relative z-10 flex flex-col h-full">
                        <h2 className="text-xl font-black tracking-tight mb-2 uppercase italic">Success Matrix</h2>
                        <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-10">Department-wide Impact Analysis</p>

                        <div className="flex-1 min-h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={DEPT_COMPARISON}>
                                    <PolarGrid stroke="rgba(255,255,255,0.05)" />
                                    <PolarAngleAxis dataKey="name" tick={{ fill: '#818cf8', fontSize: 8, fontWeight: 900 }} />
                                    <Radar name="Assignments" dataKey="assignments" stroke="#818cf8" fill="#818cf8" fillOpacity={0.4} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/5 space-y-4 text-center">
                            <button className="w-full py-4 bg-indigo-600 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20">
                                Detailed Academic Audit
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Highlights & Alerts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Top Performers Highlight (Left) */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    className="lg:col-span-8 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                            <Award className="w-7 h-7 text-emerald-600" /> Excellence Spotlight
                        </h2>
                        <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Q3 - Best Performing Faculty</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {TOP_FACULTY.map((faculty, idx) => (
                            <motion.div
                                key={faculty.id}
                                variants={itemVariants}
                                whileHover={{ y: -10 }}
                                className="bg-gray-50/50 p-6 rounded-[2.5rem] border border-gray-100 text-center relative group overflow-hidden"
                            >
                                <div className="absolute top-6 right-6">
                                    <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                                </div>
                                <div className="w-20 h-20 mx-auto rounded-3xl overflow-hidden mb-4 border-2 border-white shadow-md">
                                    <img src={faculty.image} alt={faculty.name} className="w-full h-full object-cover" />
                                </div>
                                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight mb-1">{faculty.name}</h4>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">{faculty.dept}</p>

                                <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-gray-100">
                                    <PerformanceRing score={faculty.score} size={45} />
                                    <div className="text-left">
                                        <p className="text-[8px] font-black text-gray-400 uppercase tracking-[0.1em]">Impact</p>
                                        <p className="text-xs font-black text-gray-900">{faculty.result}% Result</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Critical Alerts (Right) */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="lg:col-span-4 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100 flex flex-col"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                            <AlertTriangle className="w-7 h-7 text-rose-500" /> Alert Feed
                        </h2>
                    </div>

                    <div className="flex-1 space-y-4">
                        {PERFORMANCE_ALERTS.map((alert) => (
                            <div key={alert.id} className="p-6 bg-rose-50/30 rounded-[2rem] border border-rose-100/50 group hover:bg-rose-50 transition-all">
                                <div className="flex justify-between items-start mb-2">
                                    <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${alert.priority === 'High' ? 'bg-rose-500 text-white shadow-lg shadow-rose-100' : 'bg-amber-400 text-white shadow-lg shadow-amber-100'}`}>
                                        {alert.priority} Priority
                                    </span>
                                    <MoreVertical className="w-4 h-4 text-gray-300 cursor-pointer" />
                                </div>
                                <h4 className="text-sm font-black text-gray-900 group-hover:text-rose-600 transition-colors uppercase tracking-tight">{alert.name}</h4>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">{alert.dept}</p>
                                <p className="text-xs font-bold text-gray-500 mt-4 leading-relaxed uppercase tracking-tight">Issue: {alert.issue}</p>
                                <button className="mt-4 flex items-center gap-2 text-[9px] font-black text-rose-600 uppercase tracking-widest hover:underline">
                                    Initiate Performance Review <ChevronRight className="w-3 h-3" />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 p-6 bg-gray-50 rounded-[2rem] text-center">
                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Global Review Threshold: 70% Efficiency</p>
                    </div>
                </motion.div>
            </div>

            {/* Faculty Efficiency Matrix footer Snapshot */}
            <div className="bg-gray-900 p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-10">
                    <TrendingUp className="w-40 h-40" />
                </div>
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-black tracking-tight leading-none italic uppercase">Performance Summary Hub</h2>
                        <div className="flex flex-wrap gap-8">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Global Peak Accuracy</p>
                                <p className="text-2xl font-black text-emerald-400">93.2%</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Active Faculty Tracked</p>
                                <p className="text-2xl font-black text-indigo-400">148 Employees</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">System Sync Confidence</p>
                                <p className="text-2xl font-black">99.98%</p>
                            </div>
                        </div>
                    </div>
                    <button className="px-10 py-5 bg-white text-gray-900 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-emerald-400 hover:text-white transition-all shadow-2xl">
                        Download Directorate Staff Audit
                    </button>
                </div>
            </div>

        </div>
    );
};

export default DirectorPerformance;
