import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ClipboardList,
    ChevronDown,
    Upload,
    Send,
    Search,
    TrendingUp,
    Award,
    Users,
    AlertCircle,
    CheckCircle2,
    FileSpreadsheet,
    Edit3
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';

const INITIAL_GRADES = [
    { roll: '2024CS101', name: 'Alice Thompson', internal: 22, practical: 14, assignment: 10 },
    { roll: '2024CS102', name: 'Bob Richards', internal: 19, practical: 12, assignment: 8 },
    { roll: '2024CS103', name: 'Charlie Dean', internal: 15, practical: 10, assignment: 7 },
    { roll: '2024CS104', name: 'Diana Prince', internal: 24, practical: 15, assignment: 10 },
    { roll: '2024CS105', name: 'Evan Wright', internal: 12, practical: 8, assignment: 5 },
    { roll: '2024CS106', name: 'Fiona Gallagher', internal: 21, practical: 13, assignment: 9 },
];

const SUBJECTS = ['Machine Learning', 'Database Systems', 'Computer Networks', 'Software Engineering'];
const SEMESTERS = ['1st Sem', '2nd Sem', '3rd Sem', '4th Sem', '5th Sem', '6th Sem', '7th Sem', '8th Sem'];

const CountUp = ({ to }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        let start = 0;
        const duration = 1000;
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
    return <span>{Math.round(count * 10) / 10}</span>;
};

const TeacherGradebook = () => {
    const [grades, setGrades] = useState(INITIAL_GRADES);
    const [searchTerm, setSearchTerm] = useState('');
    const [showPublishModal, setShowPublishModal] = useState(false);
    const [isPublishing, setIsPublishing] = useState(false);

    const calculateGrade = (total) => {
        if (total >= 45) return 'A+';
        if (total >= 40) return 'A';
        if (total >= 35) return 'B';
        if (total >= 30) return 'C';
        return 'F';
    };

    const gradeData = useMemo(() => {
        return grades.map(s => {
            const total = s.internal + s.practical + s.assignment;
            return {
                ...s,
                total,
                grade: calculateGrade(total)
            };
        });
    }, [grades]);

    const stats = useMemo(() => {
        const totalMarks = gradeData.reduce((sum, s) => sum + s.total, 0);
        const avg = totalMarks / gradeData.length;
        const topPerformer = [...gradeData].sort((a, b) => b.total - a.total)[0];
        return { avg, topPerformer };
    }, [gradeData]);

    const chartData = useMemo(() => {
        return gradeData.map(s => ({
            name: s.name.split(' ')[0],
            score: s.total
        }));
    }, [gradeData]);

    const handleMarkChange = (roll, field, value) => {
        const numValue = Math.min(Math.max(0, parseInt(value) || 0), field === 'assignment' ? 10 : field === 'practical' ? 15 : 25);
        setGrades(prev => prev.map(s => s.roll === roll ? { ...s, [field]: numValue } : s));
    };

    const handlePublish = () => {
        setIsPublishing(true);
        setTimeout(() => {
            setIsPublishing(false);
            setShowPublishModal(false);
            toast.success("Grades published for students!", {
                icon: '🚀',
                style: { borderRadius: '15px', background: '#111827', color: '#fff' }
            });
        }, 2000);
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-indigo-600 rounded-[1.5rem] shadow-xl shadow-indigo-100">
                        <ClipboardList className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Gradebook Registry</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Mark Entry & Performance Analytics</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button className="px-6 py-3 bg-white border border-gray-100 text-gray-600 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-gray-50 transition-all shadow-sm flex items-center gap-2">
                        <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> Excel Import
                    </button>
                    <button
                        onClick={() => setShowPublishModal(true)}
                        className="px-8 py-3 bg-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2"
                    >
                        <Send className="w-4 h-4" /> Publish Results
                    </button>
                </div>
            </div>

            {/* Selection Bar */}
            <div className="bg-white p-6 rounded-[2.5rem] shadow-soft border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Subject</label>
                        <div className="relative">
                            <select className="w-full appearance-none bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 cursor-pointer">
                                {SUBJECTS.map(s => <option key={s}>{s}</option>)}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Semester</label>
                        <div className="relative">
                            <select className="w-full appearance-none bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 cursor-pointer">
                                {SEMESTERS.map(s => <option key={s}>{s}</option>)}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div className="lg:col-span-2 space-y-1.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Search Students</label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Filter by name or roll number..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-100 rounded-xl pl-9 pr-4 py-2.5 text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/10"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Analytics Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:col-span-8 bg-white p-8 rounded-[2.5rem] shadow-soft border border-gray-100"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                            <TrendingUp className="w-6 h-6 text-indigo-600" /> Class Performance Analytics
                        </h2>
                        <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 rounded-full">
                            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Live Forecast</span>
                        </div>
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 900 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 900 }} />
                                <Tooltip
                                    cursor={{ fill: '#F9FAFB' }}
                                    contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.score > 35 ? '#6366F1' : entry.score > 25 ? '#F59E0B' : '#EF4444'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-indigo-100 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-700">
                            <Award className="w-24 h-24" />
                        </div>
                        <h3 className="text-xs font-black text-indigo-200 uppercase tracking-widest mb-2">Class Average</h3>
                        <div className="text-5xl font-black tracking-tighter mb-4">
                            <CountUp to={stats.avg} /> <span className="text-xl text-indigo-300 font-bold">/ 50</span>
                        </div>
                        <p className="text-sm font-bold text-indigo-100">Higher than 84% of departments this semester.</p>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] shadow-soft border border-gray-100 relative overflow-hidden">
                        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Award className="w-4 h-4 text-orange-400" /> Top Performer
                        </h3>
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500 font-black text-xl border border-orange-100">
                                {stats.topPerformer.name[0]}
                            </div>
                            <div>
                                <h4 className="text-lg font-black text-gray-900 leading-none">{stats.topPerformer.name}</h4>
                                <p className="text-xs font-bold text-emerald-600 mt-2 flex items-center gap-1">
                                    Total: {stats.topPerformer.total} Marks
                                    <span className="text-gray-400 ml-2">Grade: {stats.topPerformer.grade}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Grade Table */}
            <div className="bg-white rounded-[2.5rem] shadow-soft border border-gray-100 overflow-hidden">
                <div className="px-8 py-6 border-b border-gray-50 bg-gray-50/20 flex items-center justify-between">
                    <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                        <Users className="w-6 h-6 text-indigo-600" /> Mark Registry
                        <span className="text-[10px] font-black text-gray-400 bg-gray-50 px-3 py-1 rounded-full uppercase tracking-widest">
                            {gradeData.length} Records
                        </span>
                    </h2>
                    <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        <Edit3 className="w-3 h-3" /> Click cells to edit
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Student Info</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Internal (25)</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Practical (10)</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Assign (15)</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Total (50)</th>
                                <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Grade</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {gradeData.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map((student) => (
                                <tr key={student.roll} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-5">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-black text-gray-900">{student.name}</span>
                                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{student.roll}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <input
                                            type="number"
                                            value={student.internal}
                                            onChange={(e) => handleMarkChange(student.roll, 'internal', e.target.value)}
                                            className="w-16 bg-white border border-gray-100 rounded-lg py-1.5 text-center text-sm font-black text-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                                        />
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <input
                                            type="number"
                                            value={student.practical}
                                            onChange={(e) => handleMarkChange(student.roll, 'practical', e.target.value)}
                                            className="w-16 bg-white border border-gray-100 rounded-lg py-1.5 text-center text-sm font-black text-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                                        />
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <input
                                            type="number"
                                            value={student.assignment}
                                            onChange={(e) => handleMarkChange(student.roll, 'assignment', e.target.value)}
                                            className="w-16 bg-white border border-gray-100 rounded-lg py-1.5 text-center text-sm font-black text-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                                        />
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <span className={`text-sm font-black ${student.total >= 35 ? 'text-indigo-600' : 'text-gray-900'}`}>{student.total}</span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <span className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-widest 
                                            ${student.grade.startsWith('A') ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                                student.grade === 'B' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                                                    'bg-red-50 text-red-600 border border-red-100'}
                                        `}>
                                            {student.grade}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Publish Modal */}
            <Modal
                isOpen={showPublishModal}
                onClose={() => setShowPublishModal(false)}
                title="Publish Grade Results"
            >
                <div className="space-y-6">
                    <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100 flex gap-4">
                        <AlertCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />
                        <div>
                            <h4 className="text-sm font-black text-orange-800 uppercase tracking-widest mb-1">Final Confirmation</h4>
                            <p className="text-xs text-orange-700 font-medium leading-relaxed">
                                You are about to publish marks for <span className="font-bold underline">Machine Learning (Sem 4)</span>.
                                This will notify all enrolled students and update their permanent academic records.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between text-xs font-bold text-gray-500 uppercase tracking-widest">
                            <span>Ready to publish</span>
                            <span>{gradeData.length} Students</span>
                        </div>
                        <div className="flex justify-between text-xs font-bold text-gray-500 uppercase tracking-widest">
                            <span>Class Average</span>
                            <span className="text-indigo-600 font-black">{Math.round(stats.avg * 10) / 10} / 50</span>
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-100">
                        <button
                            onClick={() => setShowPublishModal(false)}
                            className="flex-1 px-4 py-3 text-xs font-black text-gray-500 uppercase tracking-widest bg-gray-50 hover:bg-gray-100 rounded-2xl transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handlePublish}
                            disabled={isPublishing}
                            className="flex-1 px-4 py-3 bg-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
                        >
                            {isPublishing ? (
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : <CheckCircle2 className="w-4 h-4" />}
                            {isPublishing ? 'Publishing...' : 'Yes, Publish'}
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default TeacherGradebook;
