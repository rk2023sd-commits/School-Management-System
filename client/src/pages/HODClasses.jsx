import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Library,
    Users,
    GraduationCap,
    TrendingUp,
    ChevronDown,
    ChevronUp,
    BarChart3,
    Filter,
    Search,
    CheckCircle2,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
    SearchX
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    Legend
} from 'recharts';
import toast from 'react-hot-toast';

const CLASSES_DATA = [
    {
        id: 1,
        course: 'B.Tech',
        semester: 'Sem 4',
        section: 'A',
        totalStudents: 64,
        classTeacher: 'Dr. Sarah Miller',
        attendance: 92,
        avgResult: 84,
        topPerformer: 'Alice Johnson (9.6 CGPA)',
        subjects: 6
    },
    {
        id: 2,
        course: 'B.Tech',
        semester: 'Sem 4',
        section: 'B',
        totalStudents: 58,
        classTeacher: 'Prof. James Wilson',
        attendance: 88,
        avgResult: 76,
        topPerformer: 'Bob Smith (9.2 CGPA)',
        subjects: 6
    },
    {
        id: 3,
        course: 'B.Tech',
        semester: 'Sem 6',
        section: 'A',
        totalStudents: 62,
        classTeacher: 'Dr. Emily Chen',
        attendance: 95,
        avgResult: 89,
        topPerformer: 'Charlie Brown (9.8 CGPA)',
        subjects: 5
    },
    {
        id: 4,
        course: 'M.Tech',
        semester: 'Sem 2',
        section: 'A',
        totalStudents: 24,
        classTeacher: 'Prof. Alan Turing',
        attendance: 96,
        avgResult: 92,
        topPerformer: 'Diana Prince (9.9 CGPA)',
        subjects: 4
    }
];

const HODClasses = () => {
    const [selectedSem, setSelectedSem] = useState('All Semesters');
    const [expandedClassId, setExpandedClassId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [compareMode, setCompareMode] = useState(false);

    const semesters = ['All Semesters', 'Sem 2', 'Sem 4', 'Sem 6'];

    const filteredClasses = useMemo(() => {
        return CLASSES_DATA.filter(cls => {
            const matchesSem = selectedSem === 'All Semesters' || cls.semester === selectedSem;
            const matchesSearch = cls.classTeacher.toLowerCase().includes(searchTerm.toLowerCase()) ||
                cls.course.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesSem && matchesSearch;
        });
    }, [selectedSem, searchTerm]);

    const chartData = filteredClasses.map(cls => ({
        name: `${cls.course} ${cls.semester}-${cls.section}`,
        attendance: cls.attendance,
        result: cls.avgResult
    }));

    const toggleExpand = (id) => {
        setExpandedClassId(expandedClassId === id ? null : id);
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-12">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-indigo-600 rounded-[1.5rem] shadow-xl shadow-indigo-100">
                        <Library className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Classes Overview</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Academic Batch Intelligence</p>
                    </div>
                </div>

                <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-soft border border-gray-100">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search class or teacher..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-50 rounded-xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 w-64"
                        />
                    </div>
                    <div className="w-px h-6 bg-gray-100 mx-1" />
                    <select
                        value={selectedSem}
                        onChange={(e) => setSelectedSem(e.target.value)}
                        className="bg-transparent text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-indigo-600 cursor-pointer focus:outline-none px-2"
                    >
                        {semesters.map(sem => <option key={sem} value={sem}>{sem}</option>)}
                    </select>
                </div>
            </div>

            {/* Performance Comparison Chart (Conditional) */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-soft border border-gray-100">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Comparative Metrics</h2>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Cross-Class Attendance vs Academic Performance</p>
                    </div>
                    <button
                        onClick={() => setCompareMode(!compareMode)}
                        className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${compareMode ? 'bg-indigo-600 text-white' : 'bg-gray-50 text-gray-500 border border-gray-100'}`}
                    >
                        {compareMode ? 'Hide Analytics' : 'Show Analytics'}
                    </button>
                </div>

                <AnimatePresence>
                    {compareMode && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="h-80 overflow-hidden"
                        >
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData} barGap={12}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 900 }}
                                        dy={15}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 900 }}
                                        dx={-15}
                                        domain={[0, 100]}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                                        cursor={{ fill: '#F9FAFB' }}
                                    />
                                    <Legend
                                        verticalAlign="top"
                                        align="right"
                                        iconType="circle"
                                        wrapperStyle={{ paddingBottom: '30px', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px' }}
                                    />
                                    <Bar dataKey="attendance" name="Attendance %" fill="#6366f1" radius={[6, 6, 0, 0]} />
                                    <Bar dataKey="result" name="Avg Result %" fill="#10b981" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Class Registry */}
            <div className="grid grid-cols-1 gap-6">
                {filteredClasses.length > 0 ? filteredClasses.map((cls) => (
                    <motion.div
                        key={cls.id}
                        layout
                        className="bg-white rounded-[2rem] shadow-soft border border-gray-100 overflow-hidden group hover:shadow-card transition-all duration-300"
                    >
                        <div
                            className="p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 cursor-pointer"
                            onClick={() => toggleExpand(cls.id)}
                        >
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 rounded-[1.5rem] bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-xl border border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                                    {cls.semester.split(' ')[1]}
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-black bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded uppercase">{cls.course}</span>
                                        <span className="text-[10px] font-black bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded uppercase">Section {cls.section}</span>
                                    </div>
                                    <h3 className="text-xl font-black text-gray-900 tracking-tight">{cls.classTeacher}</h3>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Class Teacher • Dept Authority</p>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-8">
                                <div className="text-center">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Students</p>
                                    <p className="text-lg font-black text-gray-900">{cls.totalStudents}</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Attendance</p>
                                    <div className={`flex items-center gap-1 font-black ${cls.attendance > 90 ? 'text-emerald-600' : 'text-orange-600'}`}>
                                        <span className="text-lg">{cls.attendance}%</span>
                                        {cls.attendance > 90 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Avg Result</p>
                                    <p className="text-lg font-black text-gray-900">{cls.avgResult}%</p>
                                </div>
                                <div className="ml-4 p-2 bg-gray-50 rounded-xl text-gray-300 group-hover:text-indigo-600 transition-colors">
                                    {expandedClassId === cls.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                </div>
                            </div>
                        </div>

                        {/* Expandable Analytics Dashboard */}
                        <AnimatePresence>
                            {expandedClassId === cls.id && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="px-8 pb-8 pt-4 bg-gray-50/50 border-t border-gray-100"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                        <div className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-gray-100">
                                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                <GraduationCap className="w-3 h-3 text-indigo-500" /> Top Performer
                                            </h4>
                                            <p className="text-sm font-black text-gray-900">{cls.topPerformer}</p>
                                            <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                                                <span className="text-[9px] font-bold text-gray-400 uppercase">Class Rank 1</span>
                                                <span className="text-[9px] font-black text-emerald-600 uppercase">9.8+</span>
                                            </div>
                                        </div>

                                        <div className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-gray-100">
                                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                <Users className="w-3 h-3 text-indigo-500" /> Student Load
                                            </h4>
                                            <div className="flex items-center gap-4">
                                                <div className="text-2xl font-black text-gray-900">{cls.totalStudents}</div>
                                                <div className="flex -space-x-2">
                                                    {[1, 2, 3].map(i => (
                                                        <div key={i} className="w-6 h-6 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-[8px] font-bold text-indigo-600">S{i}</div>
                                                    ))}
                                                    <div className="w-6 h-6 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[8px] font-bold text-gray-400">+59</div>
                                                </div>
                                            </div>
                                            <p className="text-[9px] font-bold text-gray-400 mt-2">Full Capacity Enrollment</p>
                                        </div>

                                        <div className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-gray-100">
                                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                <CheckCircle2 className="w-3 h-3 text-indigo-500" /> Result Status
                                            </h4>
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-[9px] font-black text-gray-500 uppercase">Pass Rate</span>
                                                    <span className="text-[11px] font-black text-emerald-600">98.2%</span>
                                                </div>
                                                <div className="h-1.5 bg-gray-50 rounded-full overflow-hidden">
                                                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '98%' }} />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-gray-100 flex flex-col justify-between">
                                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Quick Actions</h4>
                                            <div className="grid grid-cols-2 gap-2">
                                                <button className="py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all">View List</button>
                                                <button className="py-2 bg-gray-50 text-gray-600 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-gray-200 transition-all">Report</button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )) : (
                    <div className="bg-white p-20 rounded-[3rem] text-center border border-gray-100 shadow-soft">
                        <SearchX className="w-16 h-16 text-gray-200 mx-auto mb-6" />
                        <h3 className="text-xl font-black text-gray-900 tracking-tight">No batches found</h3>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">Try adjusting your filters or search term</p>
                    </div>
                )}
            </div>

            {/* Attendance Snapshot Footer */}
            <div className="bg-gray-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-10">
                    <TrendingUp className="w-32 h-32" />
                </div>
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                    <div>
                        <h2 className="text-3xl font-black tracking-tight mb-2">Departmental Attendance Drift</h2>
                        <p className="text-indigo-400 font-bold uppercase tracking-widest text-[10px]">Real-time synchronization with faculty attendance modules</p>
                    </div>
                    <div className="flex gap-12">
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Global Peak</p>
                            <p className="text-3xl font-black text-emerald-400">96.8%</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Batches</p>
                            <p className="text-3xl font-black text-indigo-400">{CLASSES_DATA.length}</p>
                        </div>
                        <button className="px-8 py-4 bg-white text-gray-900 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-indigo-50 hover:text-indigo-600 transition-all shadow-xl">
                            Intelligence Report
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HODClasses;
