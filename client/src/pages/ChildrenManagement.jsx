import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users,
    BookOpen,
    User as UserIcon,
    TrendingUp,
    Download,
    ChevronRight,
    ChevronDown,
    GraduationCap,
    Award,
    Calendar,
    Clock,
    School,
    CheckCircle2,
    BarChart3,
    FileText,
    ArrowRight
} from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';

const CHILDREN_DATA = [
    {
        id: 1,
        name: 'Alex Johnson',
        photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=2574&auto=format&fit=crop',
        roll: 'CS2024042',
        dept: 'Computer Science',
        course: 'B.Tech - AI',
        semester: 'Semester 4',
        currentGPA: '3.8',
        attendance: 88,
        faculty: 'Dr. Sarah Miller',
        subjects: [
            { id: 1, name: 'Artificial Intelligence', faculty: 'Dr. Sarah Miller', attendance: 92, grade: 'A', status: 'On Track' },
            { id: 2, name: 'Machine Learning', faculty: 'Prof. James Wilson', attendance: 85, grade: 'A-', status: 'Improving' },
            { id: 3, name: 'Data Structures', faculty: 'Dr. Emily Chen', attendance: 88, grade: 'B+', status: 'Warning' },
            { id: 4, name: 'Database Systems', faculty: 'Prof. Robert Fox', attendance: 90, grade: 'A', status: 'Excellence' },
        ],
        performanceTrend: [
            { name: 'Sem 1', gpa: 3.5, attendance: 85 },
            { name: 'Sem 2', gpa: 3.6, attendance: 87 },
            { name: 'Sem 3', gpa: 3.8, attendance: 90 },
            { name: 'Sem 4', gpa: 3.8, attendance: 88 },
        ]
    },
    {
        id: 2,
        name: 'Emily Johnson',
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2670&auto=format&fit=crop',
        roll: 'BS2025118',
        dept: 'Business School',
        course: 'BBA - Finance',
        semester: 'Semester 2',
        currentGPA: '3.9',
        attendance: 94,
        faculty: 'Prof. David Lee',
        subjects: [
            { id: 1, name: 'Macroeconomics', faculty: 'Prof. David Lee', attendance: 96, grade: 'A+', status: 'Excellence' },
            { id: 2, name: 'Financial Accounting', faculty: 'Dr. Lisa Wong', attendance: 94, grade: 'A', status: 'On Track' },
            { id: 3, name: 'Business Ethics', faculty: 'Prof. Mark Davis', attendance: 92, grade: 'A-', status: 'On Track' },
        ],
        performanceTrend: [
            { name: 'Sem 1', gpa: 3.7, attendance: 92 },
            { name: 'Sem 2', gpa: 3.9, attendance: 94 },
        ]
    }
];

const ChildrenManagement = () => {
    const [selectedChild, setSelectedChild] = useState(CHILDREN_DATA[0]);
    const [expandedSubject, setExpandedSubject] = useState(null);

    return (
        <div className="space-y-10 max-w-7xl mx-auto pb-20">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Family <span className="text-blue-600">Circle</span></h1>
                    <p className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-[0.2em]">Institutional Oversight & Academic Progress</p>
                </div>

                {/* Child Selection Cards */}
                <div className="flex gap-4 p-2 bg-gray-50 border border-gray-100 rounded-[2.5rem] shadow-inner overflow-x-auto no-scrollbar max-w-full">
                    {CHILDREN_DATA.map((child) => (
                        <motion.button
                            key={child.id}
                            onClick={() => {
                                setSelectedChild(child);
                                setExpandedSubject(null);
                            }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`flex items-center gap-4 px-6 py-3 rounded-[2rem] transition-all whitespace-nowrap ${selectedChild.id === child.id
                                    ? 'bg-white shadow-xl text-gray-900 ring-1 ring-gray-100'
                                    : 'text-gray-400 hover:text-gray-600'
                                }`}
                        >
                            <img src={child.photo} alt={child.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                            <div className="text-left">
                                <p className="text-xs font-black uppercase italic leading-none">{child.name}</p>
                                <p className="text-[9px] font-bold mt-1 opacity-60 uppercase tracking-widest leading-none">{child.roll}</p>
                            </div>
                        </motion.button>
                    ))}
                </div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={selectedChild.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-10"
                >

                    {/* Primary Academic Profile */}
                    <div className="lg:col-span-8 space-y-10">

                        {/* Summary Insight Card */}
                        <div className="bg-white rounded-[3.5rem] p-10 shadow-soft border border-gray-100 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50/50 rounded-full -mr-40 -mt-40 transition-transform group-hover:scale-110 duration-700" />

                            <div className="relative flex flex-col md:flex-row items-center gap-10">
                                <img src={selectedChild.photo} alt={selectedChild.name} className="w-48 h-48 rounded-[3.5rem] object-cover shadow-2xl ring-8 ring-gray-50 transition-transform group-hover:rotate-2" />

                                <div className="flex-1 space-y-6">
                                    <div>
                                        <h2 className="text-3xl font-black text-gray-900 uppercase italic tracking-tighter">{selectedChild.name}</h2>
                                        <div className="flex items-center gap-3 mt-2">
                                            <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-widest">{selectedChild.roll}</span>
                                            <span className="px-3 py-1 bg-gray-50 text-gray-400 rounded-lg text-[10px] font-black uppercase tracking-widest">{selectedChild.dept}</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                        <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100/50">
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Enrollment</p>
                                            <p className="text-lg font-black text-gray-900 italic">{selectedChild.course}</p>
                                        </div>
                                        <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100/50">
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Active Cycle</p>
                                            <p className="text-lg font-black text-gray-900 italic">{selectedChild.semester}</p>
                                        </div>
                                        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 md:col-span-1">
                                            <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Verified GPA</p>
                                            <p className="text-lg font-black text-emerald-700 italic underline decoration-emerald-200 decoration-2">{selectedChild.currentGPA}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Detailed Syllabus & Progress */}
                        <div className="space-y-6">
                            <div className="flex items-center justify-between px-6">
                                <h3 className="text-xl font-black text-gray-900 italic uppercase">Academic Registry</h3>
                                <button className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-[2rem] text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-slate-700 transition-all active:scale-95">
                                    <Download className="w-4 h-4" /> Download Report
                                </button>
                            </div>

                            <div className="space-y-4">
                                {selectedChild.subjects.map((subject) => (
                                    <motion.div
                                        key={subject.id}
                                        layout
                                        className="bg-white rounded-[2.5rem] shadow-soft border border-gray-100 overflow-hidden"
                                    >
                                        <div
                                            onClick={() => setExpandedSubject(expandedSubject === subject.id ? null : subject.id)}
                                            className="p-8 flex items-center justify-between cursor-pointer group"
                                        >
                                            <div className="flex items-center gap-6">
                                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${subject.grade === 'A' || subject.grade === 'A+' ? 'bg-emerald-50 text-emerald-500' : 'bg-blue-50 text-blue-500'
                                                    }`}>
                                                    <BookOpen className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-black text-gray-900 uppercase italic leading-none">{subject.name}</h4>
                                                    <p className="text-[9px] font-bold text-gray-400 mt-2 uppercase tracking-widest italic">{subject.faculty}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-12">
                                                <div className="hidden md:block text-right">
                                                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2">Subject GPA</p>
                                                    <span className="text-xl font-black text-gray-900">{subject.grade}</span>
                                                </div>
                                                <div className="hidden md:block text-right">
                                                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2">Attendance</p>
                                                    <span className="text-xl font-black text-emerald-500">{subject.attendance}%</span>
                                                </div>
                                                <div className={`p-3 rounded-xl transition-all ${expandedSubject === subject.id ? 'bg-gray-900 text-white rotate-180' : 'bg-gray-50 text-gray-400 group-hover:bg-gray-100'}`}>
                                                    <ChevronDown className="w-4 h-4" />
                                                </div>
                                            </div>
                                        </div>

                                        <AnimatePresence>
                                            {expandedSubject === subject.id && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="border-t border-gray-50 bg-gray-50/30 overflow-hidden"
                                                >
                                                    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                                                        <div className="space-y-4">
                                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Performance Audit</p>
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                                                <span className="text-xs font-black text-gray-900 uppercase">Status: {subject.status}</span>
                                                            </div>
                                                            <p className="text-xs text-gray-500 font-bold leading-relaxed">Student shows consistent engagement in practical labs and theoretical discourse. Assignments are submitted on schedule.</p>
                                                        </div>
                                                        <div className="space-y-4">
                                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Faculty Insight</p>
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden shadow-inner flex items-center justify-center">
                                                                    <UserIcon className="w-5 h-5 text-gray-400" />
                                                                </div>
                                                                <div>
                                                                    <p className="text-xs font-black text-gray-900 leading-none uppercase">{subject.faculty}</p>
                                                                    <p className="text-[9px] font-bold text-blue-600 mt-1 uppercase italic tracking-widest">Senior Faculty</p>
                                                                </div>
                                                            </div>
                                                            <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline italic">Message Instructor <ArrowRight className="inline w-3 h-3 ml-2" /></button>
                                                        </div>
                                                        <div className="space-y-4">
                                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Compliance</p>
                                                            <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                                                <div className="flex justify-between items-center mb-2">
                                                                    <span className="text-[9px] font-black text-gray-900 uppercase">Class Participation</span>
                                                                    <span className="text-[9px] font-black text-emerald-500 uppercase">95%</span>
                                                                </div>
                                                                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                                                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '95%' }} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Performance Visualizers */}
                    <div className="lg:col-span-4 space-y-10">

                        {/* Interactive Growth Chart */}
                        <div className="bg-white p-10 rounded-[3.5rem] shadow-soft border border-gray-100">
                            <div className="flex items-center justify-between mb-10">
                                <div>
                                    <h3 className="text-xl font-black text-gray-900 italic uppercase">Growth Audit</h3>
                                    <p className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-widest italic">Semester-wise Trend</p>
                                </div>
                                <BarChart3 className="w-6 h-6 text-blue-600" />
                            </div>

                            <div className="h-64 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={selectedChild.performanceTrend}>
                                        <defs>
                                            <linearGradient id="colorGPA" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 9, fontWeight: 900, fill: '#94a3b8' }} />
                                        <YAxis domain={[0, 4]} axisLine={false} tickLine={false} tick={{ fontSize: 9, fontWeight: 900, fill: '#94a3b8' }} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: '900' }}
                                        />
                                        <Area type="monotone" dataKey="gpa" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorGPA)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="mt-8 p-6 bg-slate-900 rounded-[2rem] text-white">
                                <div className="flex items-center gap-4">
                                    <TrendingUp className="w-10 h-10 text-emerald-400" />
                                    <div>
                                        <p className="text-[9px] font-black opacity-60 uppercase tracking-widest">Projection</p>
                                        <p className="text-sm font-black uppercase italic leading-none mt-1">Consistency Maintained</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Insights Cards */}
                        <div className="bg-blue-600 p-10 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <Award className="w-16 h-16 text-white/10 absolute top-4 right-4" />

                            <h3 className="text-xl font-black text-white italic uppercase relative z-10 mb-8 tracking-tighter">Verified Excellence</h3>

                            <div className="space-y-6 relative z-10">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md">
                                        <CheckCircle2 className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-white uppercase italic leading-none">Global Percentile</p>
                                        <p className="text-[10px] font-bold text-white/60 mt-2 uppercase tracking-widest">Top 5% in {selectedChild.dept}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md">
                                        <Clock className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-white uppercase italic leading-none">Audit Status</p>
                                        <p className="text-[10px] font-bold text-white/60 mt-2 uppercase tracking-widest">Institutional Compliance: 100%</p>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full mt-10 py-5 bg-white text-blue-600 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                                Audit Detailed Profile <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Institutional Signature */}
                        <div className="p-10 border-2 border-dashed border-gray-100 rounded-[3.5rem] text-center space-y-4">
                            <School className="w-10 h-10 text-gray-200 mx-auto" />
                            <p className="text-[9px] font-black text-gray-300 uppercase tracking-[0.3em]">Verified Institutional Portal</p>
                            <p className="text-[8px] font-bold text-gray-300 italic">This data is synchronized in real-time with the administrative ledger of Universal College of Excellence.</p>
                        </div>

                    </div>
                </motion.div>
            </AnimatePresence>

        </div>
    );
};

export default ChildrenManagement;
