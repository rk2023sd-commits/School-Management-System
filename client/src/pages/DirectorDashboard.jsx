import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users,
    TrendingUp,
    Calendar,
    CheckCircle,
    Activity,
    Award,
    Briefcase,
    Building2,
    BookOpen,
    ArrowUpRight,
    ArrowDownRight,
    Bell,
    CheckSquare,
    Clock,
    MoreVertical,
    Download,
    Search,
    ChevronRight
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area, Cell, Legend
} from 'recharts';
import toast from 'react-hot-toast';

const DEPT_PERFORMANCE = [
    { name: 'Computer Sci', value: 88, attendance: 92 },
    { name: 'Mechanical', value: 76, attendance: 85 },
    { name: 'Electrical', value: 82, attendance: 89 },
    { name: 'Civil Eng', value: 74, attendance: 84 },
    { name: 'Management', value: 91, attendance: 95 },
];

const ADMISSION_TREND = [
    { year: '2019', admissions: 420 },
    { year: '2020', admissions: 480 },
    { year: '2021', admissions: 520 },
    { year: '2022', admissions: 590 },
    { year: '2023', admissions: 680 },
    { year: '2024', admissions: 745 },
];

const RECENT_APPROVALS = [
    { id: 1, title: 'Faculty Recruitment Drive', dept: 'HR Dept', status: 'Approved', time: '2h ago' },
    { id: 2, title: 'Lab Equipment Purchase', dept: 'CS Dept', status: 'Pending', time: '5h ago' },
    { id: 3, title: 'Annual Fest Sponsorship', dept: 'Events', status: 'Approved', time: 'Yesterday' },
];

const ANNOUNCEMENTS = [
    { id: 1, title: 'Global Tech Con-2024', message: 'University wide technical conference scheduled for next month.', type: 'Academic' },
    { id: 2, title: 'New Research Grant', message: 'Directorate announces $50k grant for innovations for Green Energy.', type: 'Research' },
];

const CountUp = ({ to, prefix = "", suffix = "", decimals = 0 }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        let start = 0;
        const duration = 2000;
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
    return <span>{prefix}{count.toFixed(decimals)}{suffix}</span>;
}

const DirectorDashboard = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [activeTab, setActiveTab] = useState('Overview');

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const handleAction = (msg) => {
        toast.success(msg, {
            style: { borderRadius: '15px', background: '#111827', color: '#fff' }
        });
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8 max-w-7xl mx-auto pb-16"
        >
            {/* Header Section */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8 mb-10">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-200">
                            <Activity className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Executive Directorate</h1>
                    </div>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] ml-1">Institutional Oversight • real-time intelligence</p>
                </div>

                <div className="flex items-center gap-4 bg-white p-2 rounded-[2rem] shadow-soft border border-gray-100 self-start xl:self-center">
                    {['Overview', 'Analytics', 'Governance'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                {[
                    { label: 'Students', val: 3240, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50', change: '+12%' },
                    { label: 'Faculty', val: 148, icon: Briefcase, color: 'text-emerald-600', bg: 'bg-emerald-50', change: '+4%' },
                    { label: 'Dept', val: 8, icon: Building2, color: 'text-blue-600', bg: 'bg-blue-50', change: 'Stable' },
                    { label: 'Courses', val: 34, icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50', change: '+2' },
                    { label: 'Attendance', val: 92.4, icon: Activity, color: 'text-orange-600', bg: 'bg-orange-50', suffix: '%', change: '+1.2%' },
                    { label: 'Pass Rate', val: 88.5, icon: Award, color: 'text-rose-600', bg: 'bg-rose-50', suffix: '%', change: '+3.4%' },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        whileHover={{ y: -10 }}
                        className="bg-white p-6 rounded-[2.5rem] shadow-soft border border-gray-100 flex flex-col justify-between group h-64 hover:shadow-card transition-all"
                    >
                        <div className="flex justify-between items-start">
                            <div className={`p-4 rounded-2xl ${stat.bg}`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-widest">{stat.change}</span>
                        </div>
                        <div>
                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</h4>
                            <div className="text-3xl font-black text-gray-900 tracking-tighter">
                                <CountUp to={stat.val} suffix={stat.suffix || ""} />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Visual Intelligence Section */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                {/* Departmental Performance Matrix */}
                <motion.div
                    variants={itemVariants}
                    className="xl:col-span-8 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100"
                >
                    <div className="flex justify-between items-center mb-10">
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Departmental Performance Matrix</h2>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Cross-Functional Efficiency Comparison</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 rounded-lg">
                                <div className="w-2 h-2 rounded-full bg-indigo-600" />
                                <span className="text-[9px] font-black text-indigo-600 uppercase tracking-widest">Attendance</span>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded-lg">
                                <div className="w-2 h-2 rounded-full bg-emerald-600" />
                                <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Result Index</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-96 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={DEPT_PERFORMANCE} barGap={12}>
                                <defs>
                                    <linearGradient id="barIndigo" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" />
                                        <stop offset="100%" stopColor="#818cf8" />
                                    </linearGradient>
                                    <linearGradient id="barEmerald" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#10b981" />
                                        <stop offset="100%" stopColor="#34d399" />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
                                    dy={15}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
                                    dx={-15}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '25px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)' }}
                                    cursor={{ fill: 'transparent' }}
                                />
                                <Bar dataKey="attendance" name="Attendance" radius={[8, 8, 0, 0]} barSize={24}>
                                    {DEPT_PERFORMANCE.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill="url(#barIndigo)" />
                                    ))}
                                </Bar>
                                <Bar dataKey="value" name="Result Index" radius={[8, 8, 0, 0]} barSize={24}>
                                    {DEPT_PERFORMANCE.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill="url(#barEmerald)" />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Admission Trends */}
                <motion.div
                    variants={itemVariants}
                    className="xl:col-span-4 bg-gray-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-transparent opacity-50"></div>
                    <div className="relative z-10 flex flex-col h-full">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h2 className="text-2xl font-black tracking-tight leading-none mb-2">Admission Velocity</h2>
                                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Yearly Growth Analysis</p>
                            </div>
                            <div className="p-3 bg-white/10 rounded-2xl">
                                <TrendingUp className="w-5 h-5 text-indigo-400" />
                            </div>
                        </div>

                        <div className="flex-1 min-h-[250px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={ADMISSION_TREND}>
                                    <defs>
                                        <linearGradient id="areaWhite" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#fff" stopOpacity={0.2} />
                                            <stop offset="100%" stopColor="#fff" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#818cf8', fontSize: 10, fontWeight: 900 }} dy={15} />
                                    <YAxis hide />
                                    <Tooltip
                                        contentStyle={{ background: '#111827', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Area type="monotone" dataKey="admissions" stroke="#fff" strokeWidth={3} fill="url(#areaWhite)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/10 flex justify-between items-center">
                            <div>
                                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Current Session Peak</p>
                                <p className="text-3xl font-black">745 <span className="text-xs text-emerald-400 ml-1">+9.8%</span></p>
                            </div>
                            <button className="p-4 bg-indigo-600 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/30">
                                <Download className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Lower Governance Section */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

                {/* Recent Approvals Registry */}
                <motion.div
                    variants={itemVariants}
                    className="xl:col-span-7 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                            <CheckSquare className="w-7 h-7 text-emerald-600" /> Approvals Registry
                        </h2>
                        <button className="text-[10px] font-black text-indigo-600 hover:underline uppercase tracking-widest">View All Files</button>
                    </div>

                    <div className="space-y-4">
                        {RECENT_APPROVALS.map((approval) => (
                            <div key={approval.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-gray-50/50 rounded-[2rem] border border-gray-100 hover:bg-white hover:shadow-soft transition-all group cursor-pointer">
                                <div className="flex items-center gap-6">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xs ${approval.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'}`}>
                                        {approval.status === 'Approved' ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-black text-gray-900 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{approval.title}</h4>
                                        <p className="text-[10px] font-bold text-gray-400 mt-0.5 uppercase tracking-widest">{approval.dept} • {approval.time}</p>
                                    </div>
                                </div>
                                <div className="mt-4 md:mt-0 flex items-center gap-4">
                                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${approval.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-orange-50 text-orange-600 border border-orange-100'}`}>
                                        {approval.status}
                                    </span>
                                    <button className="p-2 text-gray-300 hover:text-indigo-600 transition-colors">
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Announcements Feed */}
                <motion.div
                    variants={itemVariants}
                    className="xl:col-span-5 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100 flex flex-col"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                            <Bell className="w-7 h-7 text-indigo-600" /> Announcements
                        </h2>
                        <button
                            onClick={() => handleAction('Dispatching global broadcast...')}
                            className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100 hover:translate-y-[-2px] transition-all"
                        >
                            <TrendingUp className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 space-y-6">
                        {ANNOUNCEMENTS.map((news) => (
                            <div key={news.id} className="p-6 rounded-[2rem] bg-indigo-50/50 border border-indigo-100/50 relative group">
                                <div className="absolute top-6 right-6 p-2 bg-white rounded-xl text-gray-300 group-hover:text-indigo-600 transition-all opacity-0 group-hover:opacity-100 shadow-sm cursor-pointer">
                                    <MoreVertical className="w-4 h-4" />
                                </div>
                                <span className="text-[9px] font-black text-indigo-600 bg-white px-3 py-1 rounded-full uppercase tracking-widest border border-indigo-100/50 mb-3 inline-block shadow-sm">
                                    {news.type}
                                </span>
                                <h4 className="text-lg font-black text-gray-900 mb-2 leading-tight">{news.title}</h4>
                                <p className="text-xs font-bold text-gray-500 leading-relaxed uppercase tracking-tight">{news.message}</p>
                            </div>
                        ))}
                    </div>

                    <button className="mt-8 w-full py-5 bg-gray-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl flex items-center justify-center gap-3 hover:translate-x-2 transition-all">
                        Launch Broadcast Hub <ArrowUpRight className="w-4 h-4" />
                    </button>
                </motion.div>

            </div>
        </motion.div>
    );
};

export default DirectorDashboard;
