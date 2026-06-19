import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FileText,
    Filter,
    Download,
    Calendar,
    ChevronRight,
    BarChart3,
    PieChart,
    TrendingUp,
    Users,
    BookOpen,
    CheckCircle2,
    FileSpreadsheet,
    FilePieChart,
    ArrowDownToLine,
    Loader2,
    X,
    Search
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Cell, PieChart as RePieChart, Pie, Legend
} from 'recharts';
import toast from 'react-hot-toast';

const ATTENDANCE_DATA = [
    { name: 'Dr. Sarah', class: 'CS-4A', rate: 98 },
    { name: 'Prof. James', class: 'CS-4B', rate: 85 },
    { name: 'Dr. Emily', class: 'CS-6A', rate: 92 },
    { name: 'Prof. Alan', class: 'M.Tech-1', rate: 96 },
];

const RESULT_ANALYSIS = [
    { name: 'Pass', value: 85, color: '#10b981' },
    { name: 'Fail', value: 8, color: '#f43f5e' },
    { name: 'Incomplete', value: 7, color: '#f59e0b' },
];

const SUBJECT_PERFORMANCE = [
    { subject: 'ML', avg: 88, top: 98 },
    { subject: 'DBMS', avg: 76, top: 95 },
    { subject: 'OS', avg: 82, top: 96 },
    { subject: 'Cloud', avg: 91, top: 99 },
];

const WORKLOAD_DATA = [
    { faculty: 'Dr. Miller', hours: 18, subjects: 2 },
    { faculty: 'Prof. Wilson', hours: 22, subjects: 3 },
    { faculty: 'Dr. Chen', hours: 16, subjects: 2 },
    { faculty: 'Prof. Davis', hours: 20, subjects: 2 },
];

const HODReports = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [selectedReport, setSelectedReport] = useState('attendance');
    const [isExporting, setIsExporting] = useState(false);
    const [filterCourse, setFilterCourse] = useState('All Courses');
    const [filterSem, setFilterSem] = useState('All Semesters');

    const handleExport = (type) => {
        setIsExporting(true);
        toast.success(`Preparing ${type} Report...`, {
            style: { borderRadius: '15px', background: '#111827', color: '#fff' }
        });

        setTimeout(() => {
            setIsExporting(false);
            toast.success(`${type} Report Exported!`, { icon: '✅' });
        }, 2000);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-12 relative overflow-hidden">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-indigo-600 rounded-[1.5rem] shadow-xl shadow-indigo-100">
                        <FilePieChart className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Intelligence Reports</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Academic & Operational Audits</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="flex items-center gap-3 px-6 py-3 bg-white border border-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-600 hover:text-indigo-600 hover:shadow-soft transition-all"
                    >
                        <Filter className="w-4 h-4" /> Comprehensive Filters
                    </button>
                    <div className="flex gap-2">
                        <button
                            onClick={() => handleExport('PDF')}
                            disabled={isExporting}
                            className={`p-3 rounded-2xl border border-gray-100 transition-all ${isExporting ? 'bg-gray-50 text-gray-300' : 'bg-white text-rose-500 hover:bg-rose-50 hover:border-rose-100 shadow-sm'}`}
                        >
                            {isExporting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
                        </button>
                        <button
                            onClick={() => handleExport('Excel')}
                            disabled={isExporting}
                            className={`p-3 rounded-2xl border border-gray-100 transition-all ${isExporting ? 'bg-gray-50 text-gray-300' : 'bg-white text-emerald-500 hover:bg-emerald-50 hover:border-emerald-100 shadow-sm'}`}
                        >
                            <FileSpreadsheet className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Quick Report Selectors */}
            <div className="flex flex-wrap gap-4">
                {[
                    { id: 'attendance', label: 'Attendance', icon: Users },
                    { id: 'results', label: 'Final Results', icon: CheckCircle2 },
                    { id: 'subjects', label: 'Subject Performance', icon: BookOpen },
                    { id: 'workload', label: 'Faculty Workload', icon: BarChart3 },
                ].map((rpt) => (
                    <button
                        key={rpt.id}
                        onClick={() => setSelectedReport(rpt.id)}
                        className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3 transition-all border ${selectedReport === rpt.id ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100' : 'bg-white text-gray-500 border-gray-100 hover:bg-gray-50'}`}
                    >
                        <rpt.icon className="w-3.5 h-3.5" />
                        {rpt.label}
                    </button>
                ))}
            </div>

            {/* Main Report Canvas */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
                {/* Visualizer (Left) */}
                <motion.div variants={itemVariants} className="lg:col-span-8 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight capitalize">{selectedReport.replace('-', ' ')} Visual Insights</h2>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Real-time Departmental Synchronization</p>
                        </div>
                    </div>

                    <div className="h-96 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            {selectedReport === 'attendance' ? (
                                <BarChart data={ATTENDANCE_DATA}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dy={15} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dx={-15} />
                                    <Tooltip contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                                    <Bar dataKey="rate" name="Attendance %" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={40}>
                                        {ATTENDANCE_DATA.map((entry, index) => (
                                            <Cell key={index} fill={entry.rate > 90 ? '#6366f1' : '#f59e0b'} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            ) : selectedReport === 'results' ? (
                                <RePieChart>
                                    <Pie
                                        data={RESULT_ANALYSIS}
                                        innerRadius={80}
                                        outerRadius={120}
                                        paddingAngle={10}
                                        dataKey="value"
                                    >
                                        {RESULT_ANALYSIS.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend verticalAlign="bottom" height={36} />
                                </RePieChart>
                            ) : selectedReport === 'subjects' ? (
                                <AreaChart data={SUBJECT_PERFORMANCE}>
                                    <defs>
                                        <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dy={15} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dx={-15} />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="avg" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorAvg)" />
                                    <Area type="monotone" dataKey="top" stroke="#6366f1" strokeWidth={2} strokeDasharray="5 5" fill="none" />
                                </AreaChart>
                            ) : (
                                <BarChart data={WORKLOAD_DATA} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                                    <XAxis type="number" hide />
                                    <YAxis dataKey="faculty" type="category" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} width={100} />
                                    <Tooltip />
                                    <Bar dataKey="hours" name="Lec Hours/Week" fill="#6366f1" radius={[0, 8, 8, 0]} barSize={30} />
                                </BarChart>
                            )}
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Data Overview (Right) */}
                <motion.div variants={itemVariants} className="lg:col-span-4 space-y-6">
                    <div className="bg-gray-900 p-10 rounded-[3rem] text-white shadow-xl h-full flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                                    <TrendingUp className="w-5 h-5 text-indigo-400" />
                                </div>
                                <h3 className="text-xl font-black tracking-tight">Report Summary</h3>
                            </div>

                            <div className="space-y-8">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Active Report Scope</p>
                                    <p className="text-lg font-black text-white">{filterCourse} • {filterSem}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                                        <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Last Sync</p>
                                        <p className="text-sm font-black mt-1">12 Min Ago</p>
                                    </div>
                                    <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                                        <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Confidence</p>
                                        <p className="text-sm font-black mt-1 text-emerald-400">99.8%</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 space-y-4">
                            <p className="text-[10px] font-bold text-gray-400 leading-relaxed uppercase tracking-wider">Note: Reports are generated based on the current academic semester and real-time attendance triggers.</p>
                            <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest transition-all">
                                Schedule Automatic Report
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Detailed Table Section */}
            <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                className="bg-white rounded-[3rem] shadow-soft border border-gray-100 overflow-hidden"
            >
                <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
                    <h3 className="text-xl font-black text-gray-900 tracking-tight">Granular Audit Trail</h3>
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase">Live Feed</span>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-50">
                                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Entity</th>
                                <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Identifier</th>
                                <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Metric Value</th>
                                <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {[1, 2, 3, 4].map((i) => (
                                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-[10px] font-black text-gray-400">0{i}</div>
                                            <span className="text-sm font-bold text-gray-900">Academic Entity #{i}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 text-sm font-bold text-gray-500 uppercase tracking-tighter tracking-widest">AUD-2024-00{i}</td>
                                    <td className="px-6 py-6 font-black text-gray-900">{(90 - i * 2.5).toFixed(1)}%</td>
                                    <td className="px-6 py-6 font-black text-gray-900">
                                        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-lg border border-emerald-100 text-[10px] font-black">
                                            <CheckCircle2 className="w-3 h-3" /> VERIFIED
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            {/* Slide-in Filter Panel */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsSidebarOpen(false)}
                            className="fixed inset-0 bg-black/40 backdrop-blur-md z-[100]"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl p-10 flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-12">
                                <h2 className="text-2xl font-black text-gray-900 tracking-tight">Report Config</h2>
                                <button onClick={() => setIsSidebarOpen(false)} className="p-3 bg-gray-50 text-gray-400 rounded-2xl hover:text-gray-900 transition-colors">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="flex-1 space-y-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Select Course</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {['All Courses', 'B.Tech', 'M.Tech', 'PhD'].map(c => (
                                            <button
                                                key={c}
                                                onClick={() => setFilterCourse(c)}
                                                className={`py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest border transition-all ${filterCourse === c ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg' : 'bg-gray-50 text-gray-500 border-gray-50 hover:bg-white hover:border-indigo-100'}`}
                                            >
                                                {c}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Academic Cycle</label>
                                    <select
                                        value={filterSem}
                                        onChange={(e) => setFilterSem(e.target.value)}
                                        className="w-full p-4 bg-gray-50 border border-gray-50 rounded-2xl font-bold text-sm text-gray-700 focus:outline-none focus:ring-4 focus:ring-indigo-100"
                                    >
                                        <option>All Semesters</option>
                                        <option>Sem 1</option>
                                        <option>Sem 2</option>
                                        <option>Sem 3</option>
                                        <option>Sem 4</option>
                                    </select>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Global Date Range</label>
                                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-50">
                                        <Calendar className="w-5 h-5 text-gray-400" />
                                        <span className="text-sm font-bold text-gray-700">Feb 01, 2024 - Jul 30, 2024</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsSidebarOpen(false)}
                                className="w-full py-5 bg-gray-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl hover:translate-y-[-4px] transition-all"
                            >
                                Apply Filters & Refresh
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

        </div>
    );
};

export default HODReports;
