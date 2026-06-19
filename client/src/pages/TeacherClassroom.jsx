import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users,
    BookOpen,
    CheckCircle,
    Plus,
    FileText,
    Upload,
    ChevronRight,
    MoreVertical,
    Search,
    GraduationCap,
    Clock,
    UserCheck,
    Award
} from 'lucide-react';
import toast from 'react-hot-toast';

const ASSIGNED_CLASSES = [
    {
        id: 1,
        subject: 'Machine Learning',
        code: 'CS401',
        dept: 'CSE',
        course: 'B.Tech',
        semester: 'Sem 4',
        totalStudents: 64,
        color: 'indigo'
    },
    {
        id: 2,
        subject: 'Database Systems',
        code: 'CS402',
        dept: 'CSE',
        course: 'B.Tech',
        semester: 'Sem 4',
        totalStudents: 58,
        color: 'emerald'
    },
    {
        id: 3,
        subject: 'Computer Networks',
        code: 'CS403',
        dept: 'ECE',
        course: 'B.Tech',
        semester: 'Sem 6',
        totalStudents: 45,
        color: 'orange'
    }
];

const STUDENT_LIST = [
    { roll: '2024CS101', name: 'Alice Thompson', attendance: 92, internal: 22, total: 25 },
    { roll: '2024CS102', name: 'Bob Richards', attendance: 85, internal: 19, total: 25 },
    { roll: '2024CS103', name: 'Charlie Dean', attendance: 78, internal: 15, total: 25 },
    { roll: '2024CS104', name: 'Diana Prince', attendance: 96, internal: 24, total: 25 },
    { roll: '2024CS105', name: 'Evan Wright', attendance: 45, internal: 10, total: 25 },
];

const TeacherClassroom = () => {
    const [selectedClass, setSelectedClass] = useState(ASSIGNED_CLASSES[0]);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredStudents = STUDENT_LIST.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.roll.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAction = (action) => {
        toast.success(`${action} for ${selectedClass.subject} initialized!`);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 max-w-7xl mx-auto pb-12"
        >
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-indigo-600 rounded-[1.5rem] shadow-xl shadow-indigo-100">
                        <Users className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Faculty Classroom</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Academic & Student Management</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search students..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-11 pr-6 py-3 bg-white border border-gray-100 rounded-2xl shadow-soft focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 w-full md:w-64 font-bold text-sm"
                        />
                    </div>
                </div>
            </div>

            {/* Assigned Classes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ASSIGNED_CLASSES.map((cls) => (
                    <motion.div
                        key={cls.id}
                        whileHover={{ y: -5, scale: 1.02 }}
                        onClick={() => setSelectedClass(cls)}
                        className={`cursor-pointer p-6 rounded-[2.5rem] bg-white border transition-all duration-300 relative overflow-hidden group 
                            ${selectedClass.id === cls.id ? 'border-indigo-600 ring-2 ring-indigo-600/10' : 'border-gray-100 shadow-soft hover:shadow-card'}
                        `}
                    >
                        <div className={`absolute top-0 right-0 w-32 h-32 opacity-5 rounded-bl-full transition-transform duration-700 group-hover:scale-110 bg-${cls.color}-600`}></div>

                        <div className="flex justify-between items-start mb-6">
                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border 
                                ${cls.color === 'indigo' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
                                    cls.color === 'emerald' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                        'bg-orange-50 text-orange-600 border-orange-100'}
                            `}>
                                {cls.dept} • {cls.semester}
                            </span>
                            <div className="text-gray-300 group-hover:text-indigo-600 transition-colors">
                                <ChevronRight className="w-5 h-5" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-xl font-black text-gray-900 tracking-tight leading-none">{cls.subject}</h3>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{cls.code} | {cls.course}</p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-gray-400" />
                                <span className="text-sm font-black text-gray-700">{cls.totalStudents} <span className="text-gray-400 font-bold">Students</span></span>
                            </div>
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center bg-${cls.color}-50 text-${cls.color}-600`}>
                                <BookOpen className="w-4 h-4" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Selected Class Action Hub & Student List */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={selectedClass.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="grid grid-cols-1 xl:grid-cols-12 gap-8"
                >
                    {/* Active Class Sidebar - Quick Actions */}
                    <div className="xl:col-span-4 space-y-6">
                        <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-20">
                                <GraduationCap className="w-24 h-24" />
                            </div>

                            <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-2">Active Controls</h3>
                            <h2 className="text-2xl font-black tracking-tight mb-8">{selectedClass.subject}</h2>

                            <div className="space-y-4">
                                <button
                                    onClick={() => handleAction('Attendance')}
                                    className="w-full flex items-center justify-between p-4 bg-white/10 rounded-2xl hover:bg-white border border-white/10 hover:border-white transition-all group overflow-hidden relative"
                                >
                                    <div className="flex items-center gap-4 relative z-10 text-white group-hover:text-gray-900 font-bold text-sm">
                                        <div className="p-2 bg-indigo-500 rounded-lg group-hover:bg-indigo-600 transition-colors">
                                            <UserCheck className="w-4 h-4 text-white" />
                                        </div>
                                        Take Attendance
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-white group-hover:text-gray-900 group-hover:translate-x-1 transition-all" />
                                </button>

                                <button
                                    onClick={() => handleAction('Marks Upload')}
                                    className="w-full flex items-center justify-between p-4 bg-white/10 rounded-2xl hover:bg-white border border-white/10 hover:border-white transition-all group overflow-hidden relative"
                                >
                                    <div className="flex items-center gap-4 relative z-10 text-white group-hover:text-gray-900 font-bold text-sm">
                                        <div className="p-2 bg-emerald-500 rounded-lg group-hover:bg-emerald-600 transition-colors">
                                            <Upload className="w-4 h-4 text-white" />
                                        </div>
                                        Upload Internal Marks
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-white group-hover:text-gray-900 group-hover:translate-x-1 transition-all" />
                                </button>

                                <button
                                    onClick={() => handleAction('Assignment Creation')}
                                    className="w-full flex items-center justify-between p-4 bg-white/10 rounded-2xl hover:bg-white border border-white/10 hover:border-white transition-all group overflow-hidden relative"
                                >
                                    <div className="flex items-center gap-4 relative z-10 text-white group-hover:text-gray-900 font-bold text-sm">
                                        <div className="p-2 bg-orange-500 rounded-lg group-hover:bg-orange-600 transition-colors">
                                            <Plus className="w-4 h-4 text-white" />
                                        </div>
                                        Create Assignment
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-white group-hover:text-gray-900 group-hover:translate-x-1 transition-all" />
                                </button>
                            </div>
                        </div>

                        {/* Quick Stats Panel */}
                        <div className="bg-white p-8 rounded-[2rem] shadow-soft border border-gray-100">
                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <Clock className="w-3 h-3" /> Class Performance Summary
                            </h4>
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs font-black text-gray-600">Average Attendance</span>
                                        <span className="text-sm font-black text-indigo-600">84%</span>
                                    </div>
                                    <div className="h-2 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                                        <motion.div initial={{ width: 0 }} animate={{ width: '84%' }} className="h-full bg-indigo-500 rounded-full" />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs font-black text-gray-600">Assignment Completion</span>
                                        <span className="text-sm font-black text-emerald-600">92%</span>
                                    </div>
                                    <div className="h-2 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                                        <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} className="h-full bg-emerald-500 rounded-full" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Student List Preview */}
                    <div className="xl:col-span-8 bg-white rounded-[2.5rem] shadow-soft border border-gray-100 overflow-hidden flex flex-col">
                        <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                            <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                                <Users className="w-6 h-6 text-indigo-600" /> Student Directory
                                <span className="text-[10px] font-black text-gray-400 bg-gray-50 px-3 py-1 rounded-full uppercase tracking-widest">
                                    {selectedClass.totalStudents} Enrolled
                                </span>
                            </h2>
                            <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors">
                                <MoreVertical className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="overflow-x-auto flex-1">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50/50">
                                    <tr>
                                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Roll Number</th>
                                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Student Name</th>
                                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Attendance</th>
                                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Internal Marks</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {filteredStudents.map((student, idx) => (
                                        <motion.tr
                                            key={student.roll}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="group hover:bg-gray-50/50 transition-colors cursor-pointer"
                                        >
                                            <td className="px-8 py-5">
                                                <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg">
                                                    {student.roll}
                                                </span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-black text-[10px] border border-gray-200">
                                                        {student.name.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <span className="text-sm font-bold text-gray-900">{student.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5 text-center">
                                                <span className={`text-xs font-black ${student.attendance < 75 ? 'text-red-500' : 'text-gray-700'}`}>
                                                    {student.attendance}%
                                                </span>
                                            </td>
                                            <td className="px-8 py-5 text-right">
                                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-lg border border-gray-100 group-hover:bg-white transition-colors">
                                                    <Award className="w-3.5 h-3.5 text-indigo-500" />
                                                    <span className="text-sm font-black text-gray-900">{student.internal}</span>
                                                    <span className="text-[10px] font-bold text-gray-300">/ {student.total}</span>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="p-8 bg-gray-50/30 border-t border-gray-50">
                            <button className="w-full py-4 text-xs font-black text-indigo-600 uppercase tracking-widest bg-white border border-indigo-100 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                                View Detailed Gradebook & Attendance Report
                            </button>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </motion.div>
    );
};

export default TeacherClassroom;
