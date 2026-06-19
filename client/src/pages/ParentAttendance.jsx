import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar,
    AlertTriangle,
    CheckCircle2,
    XCircle,
    Clock,
    TrendingUp,
    ChevronRight,
    Search,
    Filter,
    ArrowUpRight,
    User,
    BookOpen,
    Info
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const ATTENDANCE_DATA = {
    overall: 82,
    threshold: 75,
    subjects: [
        { name: 'Computer Networks', total: 40, present: 38, absent: 2, percentage: 95 },
        { name: 'Software Engineering', total: 35, present: 32, absent: 3, percentage: 91 },
        { name: 'Theory of Computation', total: 45, present: 31, absent: 14, percentage: 68 }, // Low attendance
        { name: 'Mobile Computing', total: 30, present: 26, absent: 4, percentage: 86 },
        { name: 'Cloud Computing', total: 32, present: 28, absent: 4, percentage: 87 },
    ],
    monthlyTrend: [
        { month: 'Sep', attendance: 90 },
        { month: 'Oct', attendance: 88 },
        { month: 'Nov', attendance: 85 },
        { month: 'Dec', attendance: 78 },
        { month: 'Jan', attendance: 82 },
        { month: 'Feb', attendance: 82 },
    ]
};

const ParentAttendance = () => {
    const lowAttendanceSubjects = ATTENDANCE_DATA.subjects.filter(s => s.percentage < ATTENDANCE_DATA.threshold);

    return (
        <div className="space-y-10 max-w-7xl mx-auto pb-20">

            {/* Header section with Student Identity */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-emerald-600 rounded-[1.5rem] shadow-xl shadow-emerald-100">
                        <Calendar className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-gray-900 tracking-tight uppercase italic underline decoration-emerald-400 decoration-4 underline-offset-8 underline">Compliance Terminal</h1>
                        <p className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-[0.2em] leading-none italic">Attendance Health & Participation Registry</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="bg-white px-6 py-3 rounded-[2rem] shadow-soft border border-gray-100 flex items-center gap-3">
                        <User className="w-4 h-4 text-emerald-500" />
                        <span className="text-xs font-black text-gray-900 uppercase italic">Alex Johnson</span>
                        <div className="w-px h-4 bg-gray-200" />
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">CS2024042</span>
                    </div>
                </div>
            </div>

            {/* Top Insight Rows */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Overall Health Ring */}
                <div className="lg:col-span-4 bg-white p-10 rounded-[3.5rem] shadow-soft border border-gray-100 flex flex-col items-center justify-center text-center relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:rotate-12 transition-transform duration-700">
                        <div className="w-32 h-32 bg-emerald-400 rounded-full blur-3xl" />
                    </div>

                    <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.3em] mb-8">Executive Integrity</h3>

                    <div className="relative w-56 h-56 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle className="text-gray-100" strokeWidth="12" stroke="currentColor" fill="transparent" r="90" cx="112" cy="112" />
                            <motion.circle
                                initial={{ strokeDasharray: "0, 565" }}
                                animate={{ strokeDasharray: `${(ATTENDANCE_DATA.overall / 100) * 565}, 565` }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="text-emerald-500"
                                strokeWidth="12"
                                strokeDashcap="round"
                                stroke="currentColor"
                                fill="transparent"
                                r="90"
                                cx="112"
                                cy="112"
                            />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                            <span className="text-5xl font-black text-gray-900 tracking-tighter italic">{ATTENDANCE_DATA.overall}%</span>
                            <span className="text-[9px] font-black text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-widest mt-2">{ATTENDANCE_DATA.overall >= ATTENDANCE_DATA.threshold ? 'Compliant' : 'Warning'}</span>
                        </div>
                    </div>

                    <div className="mt-8 space-y-2">
                        <p className="text-xs font-black text-gray-900 uppercase italic">Institutional Status: Satisfactory</p>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed px-4 italic">Alex remains above the mandatory 75% engagement threshold.</p>
                    </div>
                </div>

                {/* Trend Analysis */}
                <div className="lg:col-span-8 bg-white p-10 rounded-[3.5rem] shadow-soft border border-gray-100">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h3 className="text-xl font-black text-gray-900 italic uppercase">Participation Trend</h3>
                            <p className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-widest italic tracking-[0.2em]">6-Month Institutional Audit</p>
                        </div>
                        <TrendingUp className="w-6 h-6 text-emerald-500" />
                    </div>

                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={ATTENDANCE_DATA.monthlyTrend}>
                                <defs>
                                    <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} />
                                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: '900' }}
                                />
                                <Area type="monotone" dataKey="attendance" stroke="#10b981" strokeWidth={5} fillOpacity={1} fill="url(#colorAttendance)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Critical Alerts Row */}
            <AnimatePresence>
                {lowAttendanceSubjects.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-rose-50 border-2 border-dashed border-rose-200 p-8 rounded-[3rem] flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform">
                            <AlertTriangle className="w-24 h-24 text-rose-600" />
                        </div>
                        <div className="p-5 bg-rose-600 text-white rounded-[2rem] shadow-xl ring-8 ring-rose-100 z-10">
                            <AlertTriangle className="w-8 h-8" />
                        </div>
                        <div className="flex-1 text-center md:text-left z-10">
                            <h3 className="text-xl font-black text-rose-900 uppercase italic">Critical Participation Alert</h3>
                            <p className="text-sm font-bold text-rose-600 mt-2 italic">Institutional data indicates low engagement in {lowAttendanceSubjects.length} subject(s). This may impact final assessment eligibility.</p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-4 z-10">
                            {lowAttendanceSubjects.map(s => (
                                <div key={s.name} className="px-6 py-3 bg-white border border-rose-200 rounded-2xl flex items-center gap-3 shadow-md">
                                    <span className="text-xs font-black text-rose-700 uppercase italic">{s.name}</span>
                                    <span className="px-2 py-1 bg-rose-600 text-white text-[9px] font-black rounded-lg">{s.percentage}%</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Detailed Subject Table */}
            <div className="bg-white rounded-[3.5rem] shadow-soft border border-gray-100 overflow-hidden">
                <div className="p-10 border-b border-gray-50 bg-gray-50/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h3 className="text-2xl font-black text-gray-900 uppercase italic tracking-tighter">Academic Compliance Audit</h3>
                        <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest italic tracking-[0.2em]">Subject-wise Participation Details</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input type="text" placeholder="Search registry..." className="pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl text-xs font-black text-gray-700 w-64 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm" />
                        </div>
                        <button className="p-4 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-emerald-500 transition-all shadow-sm">
                            <Filter className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="text-left py-6 px-10 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Subject Mapping</th>
                                <th className="text-center py-6 px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Classes</th>
                                <th className="text-center py-6 px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest italic text-emerald-500">Present</th>
                                <th className="text-center py-6 px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest italic text-rose-500">Absent</th>
                                <th className="text-center py-6 px-10 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Compliance Status</th>
                                <th className="text-right py-6 px-10 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Detailed Logs</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {ATTENDANCE_DATA.subjects.map((sub, i) => (
                                <tr key={i} className="group hover:bg-emerald-50/30 transition-all duration-300">
                                    <td className="py-6 px-10">
                                        <div className="flex items-center gap-6">
                                            <div className="w-12 h-12 rounded-2xl bg-gray-50 text-gray-400 flex items-center justify-center border border-gray-100 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-400 transition-all shadow-sm">
                                                <BookOpen className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-gray-900 uppercase italic tracking-tight">{sub.name}</p>
                                                <p className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-widest">Core Technical Unit</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-6 px-4 text-center">
                                        <span className="text-sm font-black text-gray-900 italic tracking-tighter">{sub.total}</span>
                                    </td>
                                    <td className="py-6 px-4 text-center">
                                        <span className="text-sm font-black text-emerald-600 italic tracking-tighter bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">{sub.present}</span>
                                    </td>
                                    <td className="py-6 px-4 text-center">
                                        <span className="text-sm font-black text-rose-600 italic tracking-tighter bg-rose-50 px-3 py-1 rounded-lg border border-rose-100">{sub.absent}</span>
                                    </td>
                                    <td className="py-6 px-10 text-center">
                                        <div className="flex flex-col items-center gap-2">
                                            <span className={`text-base font-black italic tracking-tighter ${sub.percentage < ATTENDANCE_DATA.threshold ? 'text-rose-500 underline decoration-rose-200' : 'text-emerald-500 underline decoration-emerald-200'}`}>
                                                {sub.percentage}%
                                            </span>
                                            <div className="w-24 h-1 bg-gray-100 rounded-full overflow-hidden">
                                                <div className={`h-full rounded-full ${sub.percentage < ATTENDANCE_DATA.threshold ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${sub.percentage}%` }} />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-6 px-10 text-right">
                                        <button className="p-3 bg-white border border-gray-100 text-gray-300 hover:text-emerald-600 hover:border-emerald-200 rounded-xl transition-all shadow-sm active:scale-90">
                                            <ArrowUpRight className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Table Footer Insight */}
                <div className="p-8 bg-gray-50/50 flex items-center justify-between border-t border-gray-100">
                    <div className="flex items-center gap-4 text-gray-400">
                        <Info className="w-5 h-5" />
                        <p className="text-[10px] font-bold uppercase tracking-widest italic">Data updated on 03 Mar 2026 • Real-time synchronization active • Audited by Registrar Hub</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-500" />
                            <span className="text-[10px] font-black text-gray-500 uppercase">Compliant</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-rose-500" />
                            <span className="text-[10px] font-black text-gray-500 uppercase">Below Threshold</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ParentAttendance;
