import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    UserCheck,
    Calendar as CalendarIcon,
    ChevronDown,
    Search,
    Save,
    CheckCircle2,
    XCircle,
    Users,
    Filter,
    ArrowRight,
    TrendingUp
} from 'lucide-react';
import toast from 'react-hot-toast';

const DEPARTMENTS = ['Computer Science', 'Electronics', 'Mechanical', 'Electrical'];
const COURSES = ['B.Tech', 'M.Tech', 'BCA', 'MCA'];
const SEMESTERS = ['1st Sem', '2nd Sem', '3rd Sem', '4th Sem', '5th Sem', '6th Sem', '7th Sem', '8th Sem'];
const SUBJECTS = ['Machine Learning', 'Database Systems', 'Computer Networks', 'Software Engineering'];

const INITIAL_STUDENTS = [
    { roll: '2024CS101', name: 'Alice Thompson', status: 'present' },
    { roll: '2024CS102', name: 'Bob Richards', status: 'present' },
    { roll: '2024CS103', name: 'Charlie Dean', status: 'absent' },
    { roll: '2024CS104', name: 'Diana Prince', status: 'present' },
    { roll: '2024CS105', name: 'Evan Wright', status: 'absent' },
    { roll: '2024CS106', name: 'Fiona Gallagher', status: 'present' },
    { roll: '2024CS107', name: 'George Miller', status: 'present' },
    { roll: '2024CS108', name: 'Hannah Abbott', status: 'present' },
];

const AttendanceRing = ({ percentage }) => {
    const radius = 45;
    const stroke = 6;
    const normalizedRadius = radius - stroke * 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center">
            <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
                <circle
                    stroke="#F3F4F6"
                    fill="transparent"
                    strokeWidth={stroke}
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                />
                <motion.circle
                    stroke={percentage > 75 ? "#10B981" : "#F59E0B"}
                    fill="transparent"
                    strokeWidth={stroke}
                    strokeDasharray={circumference + ' ' + circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                    strokeLinecap="round"
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-xl font-black text-gray-900">{Math.round(percentage)}%</span>
            </div>
        </div>
    );
};

const TeacherAttendance = () => {
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [students, setStudents] = useState(INITIAL_STUDENTS);
    const [searchTerm, setSearchTerm] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    const toggleStatus = (roll) => {
        setStudents(prev => prev.map(s =>
            s.roll === roll ? { ...s, status: s.status === 'present' ? 'absent' : 'present' } : s
        ));
    };

    const markAllPresent = () => {
        setStudents(prev => prev.map(s => ({ ...s, status: 'present' })));
        toast.success("All students marked present!");
    };

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            toast.success("Attendance saved successfully for " + selectedDate, {
                icon: '✅',
                style: {
                    borderRadius: '15px',
                    background: '#111827',
                    color: '#fff',
                    fontWeight: 'bold'
                }
            });
        }, 1500);
    };

    const presentCount = students.filter(s => s.status === 'present').length;
    const attendancePercentage = (presentCount / students.length) * 100;

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-emerald-600 rounded-[1.5rem] shadow-xl shadow-emerald-100">
                        <UserCheck className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Attendance Registry</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Daily Presence Management</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={markAllPresent}
                        className="px-6 py-3 bg-white border border-emerald-100 text-emerald-600 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-emerald-50 transition-all shadow-sm flex items-center gap-2"
                    >
                        <CheckCircle2 className="w-4 h-4" /> Mark All Present
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="px-8 py-3 bg-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2 disabled:opacity-50"
                    >
                        {isSaving ? (
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : <Save className="w-4 h-4" />}
                        {isSaving ? 'Saving...' : 'Save Registry'}
                    </button>
                </div>
            </div>

            {/* Selection/Filters Bar */}
            <div className="bg-white p-6 rounded-[2.5rem] shadow-soft border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Department</label>
                        <div className="relative">
                            <select className="w-full appearance-none bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all cursor-pointer">
                                {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Semester</label>
                        <div className="relative">
                            <select className="w-full appearance-none bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all cursor-pointer">
                                {SEMESTERS.map(s => <option key={s}>{s}</option>)}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Subject</label>
                        <div className="relative">
                            <select className="w-full appearance-none bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all cursor-pointer">
                                {SUBJECTS.map(s => <option key={s}>{s}</option>)}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Session Date</label>
                        <div className="relative">
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all"
                            />
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Quick Search</label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Student info..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-100 rounded-xl pl-9 pr-4 py-2.5 text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Summary & Student List */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

                {/* Stats Sidebar */}
                <div className="xl:col-span-4 space-y-6">
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-soft border border-gray-100 text-center">
                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 underline decoration-emerald-500 underline-offset-8">Attendance Summary</h3>
                        <AttendanceRing percentage={attendancePercentage} />
                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Present</p>
                                <p className="text-xl font-black text-emerald-700">{presentCount}</p>
                            </div>
                            <div className="bg-red-50 p-4 rounded-2xl border border-red-100">
                                <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">Absent</p>
                                <p className="text-xl font-black text-red-700">{students.length - presentCount}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-6 opacity-10">
                            <TrendingUp className="w-20 h-20" />
                        </div>
                        <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-4">Batch Insight</h3>
                        <p className="text-sm font-bold text-gray-400 leading-relaxed">
                            Current attendance for <span className="text-white">Computer Science - B.Tech</span> is trending at <span className="text-emerald-400">+5% higher</span> than last week.
                        </p>
                    </div>
                </div>

                {/* Registry Table */}
                <div className="xl:col-span-8 bg-white rounded-[2.5rem] shadow-soft border border-gray-100 overflow-hidden">
                    <div className="px-8 py-6 border-b border-gray-50 flex items-center justify-between">
                        <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                            <Users className="w-6 h-6 text-indigo-600" /> Student Registry
                            <span className="text-[10px] font-black text-gray-400 bg-gray-50 px-3 py-1 rounded-full uppercase tracking-widest">
                                {students.length} Total
                            </span>
                        </h2>
                        <Filter className="w-5 h-5 text-gray-300 cursor-pointer hover:text-indigo-600 transition-colors" />
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50/50">
                                <tr>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Roll Number</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Student Name</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {students.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map((student, idx) => (
                                    <motion.tr
                                        layout
                                        key={student.roll}
                                        className="group hover:bg-gray-50/50 transition-colors"
                                    >
                                        <td className="px-8 py-5">
                                            <span className="text-sm font-black text-gray-900">
                                                {student.roll}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500 font-black text-xs border border-gray-200">
                                                    {student.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <span className="text-sm font-bold text-gray-700">{student.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <div
                                                onClick={() => toggleStatus(student.roll)}
                                                className={`
                                                    inline-flex items-center gap-2 p-1.5 rounded-full cursor-pointer transition-all duration-300
                                                    ${student.status === 'present' ? 'bg-emerald-50 border border-emerald-100' : 'bg-red-50 border border-red-100'}
                                                `}
                                            >
                                                <motion.div
                                                    animate={{ x: student.status === 'present' ? 0 : 45 }}
                                                    className="flex items-center gap-2"
                                                >
                                                    {student.status === 'present' ? (
                                                        <>
                                                            <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-200">
                                                                <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                                                            </div>
                                                            <span className="text-[10px] font-black text-emerald-600 uppercase pr-3">Present</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <span className="text-[10px] font-black text-red-600 uppercase pl-3">Absent</span>
                                                            <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center shadow-lg shadow-red-200">
                                                                <XCircle className="w-3.5 h-3.5 text-white" />
                                                            </div>
                                                        </>
                                                    )}
                                                </motion.div>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-8 bg-gray-50/30 border-t border-gray-50 flex items-center justify-between">
                        <p className="text-xs font-bold text-gray-400 flex items-center gap-2">
                            Attendance is auto-saved locally during edits.
                        </p>
                        <button className="flex items-center gap-2 text-xs font-black text-indigo-600 uppercase tracking-widest hover:underline">
                            Export PDF Report <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherAttendance;
