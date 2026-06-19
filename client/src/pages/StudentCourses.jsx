import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BookOpen,
    User,
    Calendar,
    CheckCircle,
    ChevronDown,
    ChevronUp,
    FileText,
    ClipboardList,
    GraduationCap,
    Clock,
    Award
} from 'lucide-react';

const COURSES = [
    {
        id: 1,
        name: 'Machine Learning',
        code: 'CS401',
        credits: 4,
        faculty: 'Dr. Sarah Miller',
        attendance: 92,
        syllabus: [
            'Introduction to ML & Regression',
            'Decision Trees & Random Forests',
            'Neural Networks & Deep Learning',
            'Clustering & Unsupervised Learning',
            'Model Evaluation & Tuning'
        ],
        marks: {
            internal1: 22,
            internal2: 24,
            max: 25
        },
        assignments: [
            { id: 101, title: 'Linear Regression Analysis', due: 'Completed', status: 'Graded', score: '18/20' },
            { id: 102, title: 'Neural Network Implementation', due: 'Oct 15', status: 'Pending', score: '-' },
        ]
    },
    {
        id: 2,
        name: 'Database Systems',
        code: 'CS402',
        credits: 3,
        faculty: 'Prof. Robert Chen',
        attendance: 88,
        syllabus: [
            'Relational Model & Algebra',
            'SQL Programming',
            'Normalization & Schema Design',
            'Transaction Management',
            'Indexing & Query Optimization'
        ],
        marks: {
            internal1: 20,
            internal2: 21,
            max: 25
        },
        assignments: [
            { id: 201, title: 'SQL Queries Lab', due: 'Completed', status: 'Graded', score: '15/15' },
            { id: 202, title: 'Database Normalization Study', due: 'Oct 20', status: 'Pending', score: '-' },
        ]
    },
    {
        id: 3,
        name: 'Computer Networks',
        code: 'CS403',
        credits: 4,
        faculty: 'Dr. James Wilson',
        attendance: 78,
        syllabus: [
            'Network Layer & IP Protocol',
            'Transport Layer: TCP/UDP',
            'HTTP & Application Layer',
            'Network Security & Encryption',
            'Wireless & Mobile Networks'
        ],
        marks: {
            internal1: 18,
            internal2: '-',
            max: 25
        },
        assignments: [
            { id: 301, title: 'Packet Sniffing with Wireshark', due: 'Completed', status: 'Submitted', score: 'Pending' },
        ]
    },
    {
        id: 4,
        name: 'Software Engineering',
        code: 'CS404',
        credits: 3,
        faculty: 'Prof. Maria Garcia',
        attendance: 95,
        syllabus: [
            'Agile Methodologies',
            'Requirement Engineering',
            'Software Design Patterns',
            'Testing & Quality Assurance',
            'Project Management'
        ],
        marks: {
            internal1: 23,
            internal2: 22,
            max: 25
        },
        assignments: [
            { id: 401, title: 'Agile Project Sprint', due: 'Oct 28', status: 'Pending', score: '-' },
        ]
    }
];

const StudentCourses = () => {
    const [expandedId, setExpandedId] = useState(null);
    const [activeTab, setActiveTab] = useState('current'); // current, past

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <div className="space-y-6 max-w-6xl mx-auto pb-10">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200">
                        <BookOpen className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-gray-900 tracking-tight">My Courses</h1>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-widest rounded-full border border-indigo-100">
                                CSE Department
                            </span>
                            <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full border border-emerald-100">
                                4th Semester
                            </span>
                        </div>
                    </div>
                </div>

                {/* Semester Switcher */}
                <div className="flex bg-gray-100 p-1 rounded-2xl w-full md:w-auto">
                    {['current', 'past'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`
                                flex-1 md:flex-none px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all
                                ${activeTab === tab
                                    ? 'bg-white text-indigo-600 shadow-sm'
                                    : 'text-gray-400 hover:text-gray-600'}
                            `}
                        >
                            {tab} Semesters
                        </button>
                    ))}
                </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 gap-4">
                <AnimatePresence mode="popLayout">
                    {activeTab === 'current' ? (
                        COURSES.map((course, index) => (
                            <motion.div
                                key={course.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                className={`
                                    bg-white rounded-3xl border border-gray-100 overflow-hidden transition-all duration-300
                                    ${expandedId === course.id ? 'shadow-xl ring-2 ring-indigo-500/10' : 'shadow-soft hover:shadow-card hover:-translate-y-1'}
                                `}
                            >
                                {/* Main Card Header */}
                                <div
                                    onClick={() => toggleExpand(course.id)}
                                    className="p-6 cursor-pointer flex flex-col md:flex-row md:items-center gap-6"
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-1">
                                            <h3 className="text-xl font-black text-gray-900 tracking-tight group-hover:text-indigo-600 transition-colors">
                                                {course.name}
                                            </h3>
                                            <span className="text-[10px] font-black text-gray-400 border border-gray-100 px-2 py-0.5 rounded-full">
                                                {course.code}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                                            <p className="text-sm font-bold text-gray-500 flex items-center gap-1.5">
                                                <User className="w-4 h-4 text-gray-400" /> {course.faculty}
                                            </p>
                                            <p className="text-sm font-bold text-indigo-600 flex items-center gap-1.5">
                                                <Award className="w-4 h-4" /> {course.credits} Credits
                                            </p>
                                        </div>
                                    </div>

                                    {/* Attendance Status */}
                                    <div className="flex items-center gap-6">
                                        <div className="text-right">
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Attendance</p>
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${course.attendance}%` }}
                                                        className={`h-full rounded-full ${course.attendance < 75 ? 'bg-red-500' : 'bg-emerald-500'}`}
                                                    />
                                                </div>
                                                <span className={`text-sm font-black ${course.attendance < 75 ? 'text-red-500' : 'text-emerald-500'}`}>
                                                    {course.attendance}%
                                                </span>
                                            </div>
                                        </div>
                                        <div className={`p-2 rounded-xl transition-colors ${expandedId === course.id ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-50 text-gray-400'}`}>
                                            {expandedId === course.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                        </div>
                                    </div>
                                </div>

                                {/* Expandable Detail View */}
                                <AnimatePresence>
                                    {expandedId === course.id && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="border-t border-gray-100 bg-gray-50/30 overflow-hidden"
                                        >
                                            <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                                                {/* Syllabus Column */}
                                                <div className="space-y-4">
                                                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                                        <FileText className="w-4 h-4" /> Syllabus Overview
                                                    </h4>
                                                    <ul className="space-y-3">
                                                        {course.syllabus.map((item, i) => (
                                                            <li key={i} className="flex items-start gap-3">
                                                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                                                                <span className="text-sm font-bold text-gray-700 leading-tight">{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {/* Marks Column */}
                                                <div className="space-y-4">
                                                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                                        <ClipboardList className="w-4 h-4" /> Internal Marks
                                                    </h4>
                                                    <div className="space-y-4">
                                                        <div className="bg-white p-4 rounded-2xl border border-gray-100 flex justify-between items-center shadow-sm">
                                                            <span className="text-sm font-bold text-gray-600">Internal 1</span>
                                                            <span className="text-lg font-black text-gray-900">{course.marks.internal1} <span className="text-xs text-gray-400 font-bold">/ {course.marks.max}</span></span>
                                                        </div>
                                                        <div className="bg-white p-4 rounded-2xl border border-gray-100 flex justify-between items-center shadow-sm">
                                                            <span className="text-sm font-bold text-gray-600">Internal 2</span>
                                                            <span className="text-lg font-black text-gray-900">{course.marks.internal2} <span className="text-xs text-gray-400 font-bold">/ {course.marks.max}</span></span>
                                                        </div>
                                                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100">
                                                            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Grade Predictor</p>
                                                            <div className="flex justify-between items-end">
                                                                <span className="text-sm font-bold text-indigo-900">Est. Grade</span>
                                                                <span className="text-2xl font-black text-indigo-600 leading-none">A+</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Assignments Column */}
                                                <div className="space-y-4">
                                                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                                        <Clock className="w-4 h-4" /> Assignments
                                                    </h4>
                                                    <div className="space-y-3">
                                                        {course.assignments.map((ass) => (
                                                            <div key={ass.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm group hover:border-indigo-200 transition-colors">
                                                                <div className="flex justify-between items-start mb-2">
                                                                    <h5 className="text-sm font-bold text-gray-900 leading-tight flex-1 pr-4">{ass.title}</h5>
                                                                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${ass.status === 'Graded' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                                                                        }`}>
                                                                        {ass.status}
                                                                    </span>
                                                                </div>
                                                                <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-50">
                                                                    <span className="text-xs font-bold text-gray-400">Due: {ass.due}</span>
                                                                    <span className="text-xs font-black text-indigo-600">{ass.score}</span>
                                                                </div>
                                                            </div>
                                                        ))}
                                                        <button className="w-full py-3 rounded-2xl border-2 border-dashed border-gray-200 text-gray-400 font-bold text-xs hover:border-indigo-300 hover:text-indigo-600 transition-all flex items-center justify-center gap-2">
                                                            View Full Gradebook &rarr;
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))
                    ) : (
                        <div className="py-20 text-center">
                            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <GraduationCap className="w-10 h-10 text-gray-400" />
                            </div>
                            <h3 className="text-lg font-black text-gray-900 tracking-tight">Past Courses</h3>
                            <p className="text-sm text-gray-500 mt-2">Previous semester details will appear here once graduated.</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default StudentCourses;
