import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Target,
    TrendingUp,
    Layers,
    Map,
    BarChart3,
    Zap,
    Plus,
    StickyNote,
    ChevronRight,
    ArrowUpRight,
    ArrowDownRight,
    Search,
    Download,
    Filter,
    Flame,
    PieChart as LucidePieChart
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    ComposedChart, Line, Area, Cell, PieChart, Pie, Legend
} from 'recharts';
import toast from 'react-hot-toast';

const DEPT_GROWTH = [
    { name: 'Computer Sci', intake: 120, capacity: 150, growth: 12 },
    { name: 'Mechanical', intake: 80, capacity: 100, growth: -5 },
    { name: 'Electrical', intake: 95, capacity: 120, growth: 8 },
    { name: 'Civil Eng', intake: 70, capacity: 100, growth: -2 },
    { name: 'Management', intake: 140, capacity: 150, growth: 15 },
];

const TARGET_VS_ACTUAL = [
    { month: 'Jan', target: 200, actual: 180 },
    { month: 'Feb', target: 250, actual: 240 },
    { month: 'Mar', target: 300, actual: 320 },
    { month: 'Apr', target: 350, actual: 330 },
    { month: 'May', target: 400, actual: 410 },
];

const COURSE_DEMAND = [
    { subject: 'AI/ML', A: 120, fullMark: 150 },
    { subject: 'CyberSec', A: 98, fullMark: 150 },
    { subject: 'FinTech', A: 86, fullMark: 150 },
    { subject: 'Blockchain', A: 110, fullMark: 150 },
    { subject: 'Cloud Computing', A: 115, fullMark: 150 },
];

const PERFORMANCE_HEATMAP = [
    { label: 'CS', acad: 92, placement: 95, faculty: 88, research: 90 },
    { label: 'ME', acad: 78, placement: 70, faculty: 82, research: 65 },
    { label: 'EE', acad: 85, placement: 80, faculty: 85, research: 75 },
    { label: 'CE', acad: 75, placement: 65, faculty: 78, research: 60 },
    { label: 'MBA', acad: 90, placement: 92, faculty: 90, research: 85 },
];

const STRATEGIC_GOALS = [
    { id: 1, title: 'Achieve 95% Placement', progress: 84, priority: 'High', deadline: 'Dec 2024' },
    { id: 2, title: 'Tier-1 Accreditation', progress: 76, priority: 'Critical', deadline: 'Aug 2024' },
    { id: 3, title: 'Research Grant Expansion', progress: 45, priority: 'Medium', deadline: 'Mar 2025' },
];

const DirectorStrategy = () => {
    const [selectedMetric, setSelectedMetric] = useState('acad');
    const [isSaving, setIsSaving] = useState(false);
    const [note, setNote] = useState('');

    const handleSaveStrategy = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            toast.success("Strategic goals updated for FY-2024", {
                icon: '🚀',
                style: { borderRadius: '15px', background: '#111827', color: '#fff' }
            });
        }, 1500);
    };

    const getColor = (value) => {
        if (value >= 90) return 'bg-emerald-500';
        if (value >= 80) return 'bg-indigo-500';
        if (value >= 70) return 'bg-amber-500';
        return 'bg-rose-500';
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-16">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-gray-900 rounded-[1.5rem] shadow-xl shadow-gray-200">
                        <Target className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight italic uppercase">Institutional Strategy</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-[0.2em]">Framework for Growth & Performance Metrics</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-600 hover:text-indigo-600 transition-all shadow-sm">
                        <Download className="w-4 h-4" /> Global Audit Report
                    </button>
                    <button className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center gap-2">
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Top Analysis Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Admission Target Tracker (Left) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:col-span-8 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100"
                >
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Admission Analytics</h2>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Targets vs Real-world Enrollment Acquisition</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-indigo-100" />
                                <span className="text-[9px] font-black text-gray-400 uppercase">Target</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-indigo-600" />
                                <span className="text-[9px] font-black text-gray-400 uppercase">Actual</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={TARGET_VS_ACTUAL}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dy={15} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dx={-15} />
                                <Tooltip contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                                <Area type="monotone" dataKey="target" fill="#f5f7ff" stroke="#e0e7ff" />
                                <Line type="monotone" dataKey="actual" stroke="#6366f1" strokeWidth={4} dot={{ r: 6, fill: '#6366f1' }} />
                                <Bar dataKey="actual" barSize={20} fill="#6366f1" radius={[10, 10, 0, 0]} opacity={0.1} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Course Demand Analytics (Right) */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="lg:col-span-4 bg-gray-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden h-full flex flex-col"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Flame className="w-32 h-32" />
                    </div>
                    <div className="relative z-10 flex flex-col h-full">
                        <h2 className="text-xl font-black tracking-tight mb-2">Demand Intelligence</h2>
                        <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-10">High-Velocity Course Interests</p>

                        <div className="flex-1 min-h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={COURSE_DEMAND}>
                                    <PolarGrid stroke="rgba(255,255,255,0.05)" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#818cf8', fontSize: 8, fontWeight: 900 }} />
                                    <Radar name="Demand" dataKey="A" stroke="#818cf8" fill="#818cf8" fillOpacity={0.4} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Growth Peak</span>
                                <span className="text-lg font-black text-emerald-400">AI/ML (85%)</span>
                            </div>
                            <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all text-indigo-400">
                                Expand Curriculum Strategy
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Performance Heatmap & Growth Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Departmental Efficiency Heatmap (Left) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="lg:col-span-12 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100"
                >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Performance Heatmap (Sector-Wise)</h2>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1 italic leading-none">Global Efficiency Mapping per Departmental Sector</p>
                        </div>
                        <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-gray-100">
                            {['acad', 'placement', 'faculty', 'research'].map(m => (
                                <button
                                    key={m}
                                    onClick={() => setSelectedMetric(m)}
                                    className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${selectedMetric === m ? 'bg-gray-900 text-white shadow-xl' : 'text-gray-400 hover:text-gray-600'}`}
                                >
                                    {m}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                        {PERFORMANCE_HEATMAP.map((item, idx) => (
                            <motion.div
                                key={idx}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="relative group cursor-pointer"
                            >
                                <div className={`aspect-square rounded-[2rem] flex flex-col items-center justify-center p-8 transition-all duration-500 hover:scale-105 hover:rotate-2 shadow-sm ${getColor(item[selectedMetric])}`}>
                                    <span className="text-4xl font-black text-white tracking-tighter">{item[selectedMetric]}%</span>
                                    <span className="text-[10px] font-black text-white/60 uppercase tracking-widest mt-2">{item.label}</span>

                                    <div className="absolute inset-0 bg-white/20 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px] flex items-center justify-center">
                                        <span className="text-[9px] font-black text-white uppercase tracking-[0.2em]">Drill Data</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-12 flex items-center justify-center gap-10">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-3 rounded-full bg-emerald-500" />
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Critical Excellence (90+)</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-3 rounded-full bg-indigo-500" />
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Strong Performance (80+)</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-3 rounded-full bg-amber-500" />
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Action Required (70-)</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Strategic Outcomes & Goal Setting */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Goal Setting (Left) */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="lg:col-span-7 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100"
                >
                    <h2 className="text-2xl font-black text-gray-900 tracking-tight mb-8">Strategic Goal Matrix</h2>
                    <div className="space-y-6">
                        {STRATEGIC_GOALS.map(goal => (
                            <div key={goal.id} className="p-6 bg-gray-50 rounded-[2rem] border border-gray-50 hover:bg-white hover:border-indigo-100 transition-all group">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-indigo-600 shadow-sm">
                                            <Zap className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight">{goal.title}</h4>
                                            <p className="text-[10px] font-bold text-gray-400 tracking-widest">DEADLINE: {goal.deadline}</p>
                                        </div>
                                    </div>
                                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${goal.priority === 'Critical' ? 'bg-rose-50 text-rose-600' : 'bg-indigo-50 text-indigo-600'}`}>
                                        {goal.priority}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between items-end">
                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Progress Momentum</span>
                                        <span className="text-xs font-black text-gray-900 uppercase tracking-wide">{goal.progress}% Achieved</span>
                                    </div>
                                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${goal.progress}%` }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            className="h-full bg-indigo-600 rounded-full"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Strategic Notes (Right) */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="lg:col-span-5 bg-indigo-600 p-10 rounded-[3rem] text-white shadow-2xl flex flex-col"
                >
                    <div className="flex items-center gap-3 mb-8">
                        <StickyNote className="w-7 h-7" />
                        <h2 className="text-2xl font-black tracking-tight">Director's Directive</h2>
                    </div>

                    <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Draft strategic notes for the board meeting..."
                        className="flex-1 bg-white/10 border border-white/10 rounded-[2rem] p-8 text-sm font-bold placeholder:text-white/30 focus:outline-none focus:ring-4 focus:ring-white/10 transition-all resize-none shadow-inner"
                    />

                    <button
                        onClick={handleSaveStrategy}
                        disabled={isSaving}
                        className="mt-8 py-5 bg-gray-900 text-white rounded-[2rem] font-black text-[10px] uppercase tracking-widest shadow-2xl flex items-center justify-center gap-3 hover:translate-x-2 transition-all active:scale-95 transition-all"
                    >
                        {isSaving ? <Layers className="w-5 h-5 animate-spin" /> : <Target className="w-5 h-5" />}
                        {isSaving ? 'Syncing Framework...' : 'Authorize Strategy'}
                    </button>
                </motion.div>
            </div>

            {/* Department Growth Footer Snapshot */}
            <div className="bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100">
                <div className="flex items-center justify-between mb-10">
                    <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight italic">Global Growth Snapshot</h3>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-2">
                            <LucidePieChart className="w-4 h-4 text-emerald-500" />
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Retention Index: 98.4%</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    {DEPT_GROWTH.map((dept, i) => (
                        <div key={i} className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{dept.name}</span>
                                <div className={`flex items-center gap-1 ${dept.growth > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                    <span className="text-[9px] font-black">{dept.growth > 0 ? '+' : ''}{dept.growth}%</span>
                                    {dept.growth > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                </div>
                            </div>
                            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gray-900 rounded-full" style={{ width: `${(dept.intake / dept.capacity) * 100}%` }} />
                            </div>
                            <p className="text-[9px] font-bold text-gray-400 uppercase text-center">{dept.intake}/{dept.capacity} Intake</p>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default DirectorStrategy;
