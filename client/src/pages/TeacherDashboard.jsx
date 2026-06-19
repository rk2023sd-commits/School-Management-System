import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line
} from 'recharts';
import {
    Users, BookOpen, Clock, CheckCircle,
    Plus, Calendar, FileText, Upload, Filter, Search, MoreVertical
} from 'lucide-react';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';

const CLASS_PERFORMANCE_DATA = [
    { subject: 'Math', avg: 78, attendance: 92 },
    { subject: 'Science', avg: 82, attendance: 88 },
    { subject: 'English', avg: 74, attendance: 95 },
    { subject: 'History', avg: 85, attendance: 90 },
    { subject: 'Art', avg: 90, attendance: 85 },
];

const UPCOMING_CLASSES = [
    { time: '09:00 AM', class: 'Class 10-A', subject: 'Mathematics', topic: 'Quadratic Equations' },
    { time: '10:30 AM', class: 'Class 9-B', subject: 'Physics', topic: 'Laws of Motion' },
    { time: '01:00 PM', class: 'Class 10-A', subject: 'Mathematics', topic: 'Trigonometry Practice' },
];

const STUDENT_LIST = [
    { id: 1, name: 'Alice Johnson', roll: 101, status: 'Present' },
    { id: 2, name: 'Bob Smith', roll: 102, status: 'Absent' },
    { id: 3, name: 'Charlie Brown', roll: 103, status: 'Present' },
    { id: 4, name: 'Diana Prince', roll: 104, status: 'Present' },
    { id: 5, name: 'Evan Wright', roll: 105, status: 'Late' },
];

const ASSIGNMENTS = [
    { id: 1, title: 'Algebra Worksheet', class: '10-A', due: 'Tomorrow', submissions: '24/30' },
    { id: 2, title: 'Lab Report', class: '9-B', due: 'Fri, 12 Feb', submissions: '10/28' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

const TeacherDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [showAttendanceModal, setShowAttendanceModal] = useState(false);
    const [showMarksModal, setShowMarksModal] = useState(false);
    const [showAssignmentModal, setShowAssignmentModal] = useState(false);
    const [attendanceData, setAttendanceData] = useState(STUDENT_LIST);
    const [selectedClass, setSelectedClass] = useState('10-A');

    const toggleAttendance = (id) => {
        setAttendanceData(prev => prev.map(student => {
            if (student.id === id) {
                const newStatus = student.status === 'Present' ? 'Absent' : 'Present';
                return { ...student, status: newStatus };
            }
            return student;
        }));
    };

    const handleSaveAttendance = () => {
        toast.success("Attendance saved successfully!");
        setShowAttendanceModal(false);
    };

    const handleUploadMarks = (e) => {
        e.preventDefault();
        toast.success("Marks uploaded successfully!");
        setShowMarksModal(false);
    };

    const handleCreateAssignment = (e) => {
        e.preventDefault();
        toast.success("Assignment created & sent to students!");
        setShowAssignmentModal(false);
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6 pb-10"
        >
            {/* Header & Quick Stats */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>
                    <p className="text-sm text-gray-500">Manage your classes, students, and curriculum.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setShowAttendanceModal(true)}
                        className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm flex items-center gap-2"
                    >
                        <CheckCircle className="w-4 h-4 text-green-600" /> Mark Attendance
                    </button>
                    <button
                        onClick={() => setShowMarksModal(true)}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm flex items-center gap-2"
                    >
                        <Upload className="w-4 h-4" /> Upload Marks
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div variants={itemVariants} className="bg-white p-4 rounded-2xl shadow-soft border border-gray-100 flex items-center gap-4">
                    <div className="bg-indigo-100 p-3 rounded-xl text-indigo-600">
                        <Users className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">My Students</p>
                        <h3 className="text-xl font-bold text-gray-900">145</h3>
                    </div>
                </motion.div>
                <motion.div variants={itemVariants} className="bg-white p-4 rounded-2xl shadow-soft border border-gray-100 flex items-center gap-4">
                    <div className="bg-green-100 p-3 rounded-xl text-green-600">
                        <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">Classes Today</p>
                        <h3 className="text-xl font-bold text-gray-900">4</h3>
                    </div>
                </motion.div>
                <motion.div variants={itemVariants} className="bg-white p-4 rounded-2xl shadow-soft border border-gray-100 flex items-center gap-4">
                    <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
                        <FileText className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">Pending Grading</p>
                        <h3 className="text-xl font-bold text-gray-900">12</h3>
                    </div>
                </motion.div>
                <motion.div variants={itemVariants} className="bg-white p-4 rounded-2xl shadow-soft border border-gray-100 flex items-center gap-4">
                    <div className="bg-purple-100 p-3 rounded-xl text-purple-600">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">Avg Attendance</p>
                        <h3 className="text-xl font-bold text-gray-900">92%</h3>
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content Area - 2 Cols */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Class Performance Chart */}
                    <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl shadow-soft border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-900">Class Performance Analytics</h3>
                            <select className="text-sm bg-gray-50 border-none rounded-lg px-3 py-1 text-gray-600 font-medium focus:ring-2 focus:ring-indigo-100 cursor-pointer">
                                <option>Class 10-A</option>
                                <option>Class 9-B</option>
                            </select>
                        </div>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={CLASS_PERFORMANCE_DATA} barSize={40}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                    <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                                    <Tooltip
                                        cursor={{ fill: '#F9FAFB' }}
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Bar dataKey="avg" name="Average Score" fill="#6366f1" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="attendance" name="Attendance %" fill="#10B981" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Recent Assignments */}
                    <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl shadow-soft border border-gray-100">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900">Assignments & Homework</h3>
                            <button
                                onClick={() => setShowAssignmentModal(true)}
                                className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                            >
                                <Plus className="w-4 h-4" /> Create New
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submissions</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {ASSIGNMENTS.map((assignment) => (
                                        <tr key={assignment.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{assignment.title}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{assignment.class}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{assignment.due}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                                    {assignment.submissions}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <button className="text-gray-400 hover:text-gray-600">
                                                    <MoreVertical className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </div>

                {/* Sidebar Area - 1 Col */}
                <div className="space-y-6">
                    {/* Schedule */}
                    <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl shadow-soft border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Today's Schedule</h3>
                        <div className="space-y-0">
                            {UPCOMING_CLASSES.map((cls, idx) => (
                                <div key={idx} className="relative pl-6 pb-6 last:pb-0 border-l-2 border-indigo-100 last:border-l-0">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow-sm"></div>
                                    <div className="bg-gray-50 hover:bg-gray-100 transition-colors p-3 rounded-xl -mt-2 ml-2 cursor-pointer group">
                                        <div className="flex justify-between">
                                            <span className="text-xs font-bold text-indigo-600">{cls.time}</span>
                                            <span className="text-xs font-medium text-gray-500">{cls.class}</span>
                                        </div>
                                        <h4 className="text-sm font-bold text-gray-900 mt-1">{cls.subject}</h4>
                                        <p className="text-xs text-gray-500">{cls.topic}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Actions Panel */}
                    <motion.div variants={itemVariants} className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
                        <h3 className="text-lg font-bold mb-2">Need a Report?</h3>
                        <p className="text-indigo-100 text-sm mb-4">Generate detailed student performance reports instantly.</p>
                        <button className="w-full bg-white text-indigo-600 py-2 rounded-lg font-bold text-sm hover:bg-opacity-90 transition-all shadow-sm">
                            Generate Report
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* -- MODALS -- */}

            {/* Attendance Modal */}
            <Modal
                isOpen={showAttendanceModal}
                onClose={() => setShowAttendanceModal(false)}
                title="Mark Attendance - Class 10-A"
            >
                <div className="space-y-4">
                    <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                        <span className="text-sm font-medium text-gray-500">Date: None</span>
                        <span className="text-sm font-bold text-gray-900">{new Date().toLocaleDateString()}</span>
                    </div>

                    <div className="max-h-60 overflow-y-auto pr-2 space-y-2">
                        {attendanceData.map((student) => (
                            <div key={student.id} className="flex justify-between items-center p-2 rounded-lg hover:bg-gray-50">
                                <div className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${student.status === 'Present' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">{student.name}</p>
                                        <p className="text-xs text-gray-500">Roll #{student.roll}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => toggleAttendance(student.id)}
                                    className={`px-3 py-1 rounded text-xs font-bold transition-colors ${student.status === 'Present'
                                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                            : 'bg-red-100 text-red-700 hover:bg-red-200'
                                        }`}
                                >
                                    {student.status}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="pt-2 flex justify-end gap-3 border-t border-gray-100">
                        <button onClick={() => setShowAttendanceModal(false)} className="px-4 py-2 text-sm text-gray-600 font-medium hover:bg-gray-50 rounded-lg">Cancel</button>
                        <button onClick={handleSaveAttendance} className="px-4 py-2 text-sm bg-indigo-600 text-white font-medium hover:bg-indigo-700 rounded-lg shadow-sm">Save Attendance</button>
                    </div>
                </div>
            </Modal>

            {/* Marks Upload Modal */}
            <Modal
                isOpen={showMarksModal}
                onClose={() => setShowMarksModal(false)}
                title="Upload Marks"
            >
                <form onSubmit={handleUploadMarks} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Class</label>
                        <select className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm p-2 border">
                            <option>Class 10-A</option>
                            <option>Class 9-B</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                        <select className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm p-2 border">
                            <option>Mathematics</option>
                            <option>Physics</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Exam Name</label>
                        <input type="text" placeholder="e.g. Mid-Term 2024" className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm p-2 border" required />
                    </div>

                    <div className="border border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center text-center">
                        <Upload className="w-8 h-8 text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600 mb-1">Drag and drop CSV file here</p>
                        <p className="text-xs text-gray-400">or click to browse</p>
                    </div>

                    <div className="pt-2 flex justify-end gap-3">
                        <button type="button" onClick={() => setShowMarksModal(false)} className="px-4 py-2 text-sm text-gray-600 font-medium hover:bg-gray-50 rounded-lg">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm bg-indigo-600 text-white font-medium hover:bg-indigo-700 rounded-lg shadow-sm">Upload Results</button>
                    </div>
                </form>
            </Modal>

            {/* New Assignment Modal */}
            <Modal
                isOpen={showAssignmentModal}
                onClose={() => setShowAssignmentModal(false)}
                title="Create Assigment"
            >
                <form onSubmit={handleCreateAssignment} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <input type="text" placeholder="e.g. Chapter 5 Exercises" className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm p-2 border" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea rows="3" className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm p-2 border" placeholder="Instructions..."></textarea>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                            <select className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm p-2 border">
                                <option>10-A</option>
                                <option>9-B</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                            <input type="date" className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm p-2 border" required />
                        </div>
                    </div>

                    <div className="pt-2 flex justify-end gap-3">
                        <button type="button" onClick={() => setShowAssignmentModal(false)} className="px-4 py-2 text-sm text-gray-600 font-medium hover:bg-gray-50 rounded-lg">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm bg-indigo-600 text-white font-medium hover:bg-indigo-700 rounded-lg shadow-sm">Assign</button>
                    </div>
                </form>
            </Modal>

        </motion.div>
    );
};

export default TeacherDashboard;
