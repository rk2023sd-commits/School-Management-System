import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users,
    BookOpen,
    GraduationCap,
    Layers,
    Activity,
    CheckCircle2,
    Clock,
    ArrowUpRight,
    Plus,
    FileText,
    ChevronRight,
    TrendingUp,
    ShieldCheck,
    Briefcase,
    Bell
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
import toast from 'react-hot-toast';

const DEPT_PERFORMANCE_DATA = [
    { name: 'Sem 1', attendance: 85, result: 72 },
    { name: 'Sem 2', attendance: 88, result: 75 },
    { name: 'Sem 3', attendance: 92, result: 82 },
    { name: 'Sem 4', attendance: 90, result: 80 },
    { name: 'Sem 5', attendance: 94, result: 88 },
    { name: 'Sem 6', attendance: 96, result: 92 },
];

const RECENT_ACTIVITIES = [
    { id: 1, action: "Syllabus Update", details: "Dr. Sarah Miller updated 'Advanced AI' content", time: "2h ago", type: "faculty" },
    { id: 2, action: "Marks Uploaded", details: "Sem 4 - Internal marks for Data Structures", time: "5h ago", type: "result" },
    { id: 3, action: "Subject Allocated", details: "Cloud Computing assigned to Prof. James", time: "Yesterday", type: "subject" },
    { id: 4, action: "Result Published", details: "Mid-Sem Final Results for CSE Dept", time: "2 days ago", type: "result" },
];

const CountUp = ({ to, suffix = "", decimals = 0 }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        let start = 0;
        const duration = 1500;
        const increment = to / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= to) {
                setCount(to);
                clearInterval(timer);
            } else {
                setCount(start);
            }
        }, 16);
        return () => clearInterval(timer);
    }, [to]);
    return <span>{count.toFixed(decimals)}{suffix}</span>;
};

const HODDashboard = () => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const handleQuickAction = (action) => {
        toast.success(`Opening ${action} module...`, {
            style: { borderRadius: '15px', background: '#111827', color: '#fff' }
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8 max-w-7xl mx-auto pb-12"
        >
            {/* Header & Overview Card */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

                {/* Department Overview Card */}
                <motion.div
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="xl:col-span-8 bg-indigo-600 rounded-[3rem] p-10 text-white shadow-[0_20px_50px_rgba(79,70,229,0.3)] relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>

                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div className="flex justify-between items-start mb-12">
                            <div>
                                <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full backdrop-blur-md border border-white/10 mb-4">
                                    <ShieldCheck className="w-4 h-4 text-emerald-300" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-white">Department Head Access</span>
                                </div>
                                <h1 className="text-4xl font-black tracking-tight leading-none mb-2">Computer Science & Engineering</h1>
                                <p className="text-indigo-100 font-bold opacity-80 uppercase tracking-widest text-xs mt-2">School of Information Technology • academic session 2024</p>
                            </div>
                            <div className="hidden md:flex flex-col items-end gap-1">
                                <span className="text-[10px] font-black text-indigo-200 uppercase tracking-widest">Faculty Code</span>
                                <span className="text-2xl font-black">CSE-ADMIN</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-white/10">
                            {[
                                { label: 'Total Students', value: 1240, icon: GraduationCap },
                                { label: 'Active Faculty', value: 48, icon: Users },
                                { label: 'Dept Courses', value: 6, icon: BookOpen },
                                { label: 'Active Subjects', value: 32, icon: Layers },
                            ].map((stat, i) => (
                                <div key={i} className="space-y-1">
                                    <p className="text-[10px] font-black text-indigo-200 uppercase tracking-widest">{stat.label}</p>
                                    <div className="flex items-center gap-3">
                                        <stat.icon className="w-5 h-5 text-emerald-300" />
                                        <span className="text-3xl font-black tabular-nums">
                                            <CountUp to={stat.value} />
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Performance Snapshot */}
                <motion.div
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="xl:col-span-4 bg-white rounded-[3rem] p-10 shadow-soft border border-gray-100 flex flex-col justify-between group hover:shadow-card transition-all duration-500"
                >
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest">Pass Rate Trend</h3>
                        <div className="p-3 bg-emerald-50 rounded-2xl">
                            <ArrowUpRight className="w-5 h-5 text-emerald-600" />
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center py-4">
                        <div className="text-7xl font-black text-gray-900 tracking-tighter mb-2">
                            <CountUp to={94} suffix="%" />
                        </div>
                        <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-4 py-1.5 rounded-full">Outstanding Achievement</p>
                    </div>

                    <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-between text-xs font-bold text-gray-400">
                        <span>L.Y Pass Rate: 91%</span>
                        <span className="text-indigo-600">+3.2% Increase</span>
                    </div>
                </motion.div>
            </div>

            {/* KPI Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Overall Attendance', value: 92, suffix: '%', icon: Activity, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { label: 'Average Result', value: 78, suffix: '%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Pass Rate', value: 94, suffix: '%', icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Active Assignments', value: 15, suffix: '', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
                ].map((kpi, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -8 }}
                        className="bg-white p-7 rounded-[2rem] shadow-soft border border-gray-100 flex flex-col justify-between group"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className={`p-4 rounded-2xl ${kpi.bg}`}>
                                <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
                            </div>
                            <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-widest">+4%</span>
                        </div>
                        <div>
                            <h4 className="text-3xl font-black text-gray-900 mb-1">
                                <CountUp to={kpi.value} suffix={kpi.suffix} />
                            </h4>
                            <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest">{kpi.label}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Analytics & Activities */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

                {/* Main Performance Chart */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="xl:col-span-8 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100"
                >
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Department Performance Metric</h2>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Multi-Semester Correlation Analysis</p>
                        </div>
                        <div className="flex gap-2">
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-xl border border-gray-100">
                                <div className="w-2 h-2 rounded-full bg-indigo-500" />
                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Attendance</span>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-xl border border-gray-100">
                                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Result</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={DEPT_PERFORMANCE_DATA}>
                                <defs>
                                    <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorResult" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 900 }} dy={15} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 900 }} dx={-15} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="attendance" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorAttendance)" />
                                <Area type="monotone" dataKey="result" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorResult)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Recent Activities */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="xl:col-span-4 space-y-6"
                >
                    <div className="bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100 h-full">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                                <Bell className="w-6 h-6 text-orange-500" /> Recent Stream
                            </h2>
                            <button className="text-[10px] font-black text-indigo-600 hover:underline uppercase tracking-widest">Explore</button>
                        </div>

                        <div className="space-y-6">
                            {RECENT_ACTIVITIES.map((activity, idx) => (
                                <div key={activity.id} className="group cursor-pointer">
                                    <div className="flex gap-4">
                                        <div className={`w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center transition-all group-hover:scale-110 
                                            ${activity.type === 'faculty' ? 'bg-indigo-50 text-indigo-600' :
                                                activity.type === 'result' ? 'bg-emerald-50 text-emerald-600' :
                                                    'bg-orange-50 text-orange-600'}
                                        `}>
                                            {activity.type === 'faculty' && <Briefcase className="w-4 h-4" />}
                                            {activity.type === 'result' && <CheckCircle2 className="w-4 h-4" />}
                                            {activity.type === 'subject' && <Layers className="w-4 h-4" />}
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <div className="flex justify-between items-start">
                                                <h4 className="text-sm font-black text-gray-900 leading-tight group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{activity.action}</h4>
                                                <span className="text-[9px] font-bold text-gray-400 whitespace-nowrap">{activity.time}</span>
                                            </div>
                                            <p className="text-xs text-gray-500 leading-tight">{activity.details}</p>
                                        </div>
                                    </div>
                                    {idx !== RECENT_ACTIVITIES.length - 1 && (
                                        <div className="ml-5 mt-4 h-4 border-l border-gray-100" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Quick Action Bar */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-emerald-600/20 opacity-40"></div>
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div>
                        <h2 className="text-2xl font-black tracking-tight mb-2">Administrative Hub Control</h2>
                        <p className="text-gray-400 font-bold opacity-80 uppercase tracking-widest text-[10px]">Execute department tasks and generate compliance documentation</p>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        {[
                            { name: 'Allocate Subject', icon: Layers, color: 'bg-white text-gray-900 hover:bg-indigo-50 hover:text-indigo-600' },
                            { name: 'Approve Request', icon: ShieldCheck, color: 'bg-white/10 text-white border border-white/10 hover:bg-white hover:text-gray-900' },
                            { name: 'View Reports', icon: FileText, color: 'bg-white/10 text-white border border-white/10 hover:bg-white hover:text-gray-900' },
                        ].map((action, i) => (
                            <button
                                key={i}
                                onClick={() => handleQuickAction(action.name)}
                                className={`px-6 py-4 rounded-3xl font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center gap-3 shadow-xl ${action.color}`}
                            >
                                <action.icon className="w-4 h-4" />
                                {action.name}
                            </button>
                        ))}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default HODDashboard;
