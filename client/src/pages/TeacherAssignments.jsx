import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BookOpen,
    Plus,
    Clock,
    Users,
    FileText,
    ChevronRight,
    Paperclip,
    CheckCircle2,
    AlertCircle,
    Calendar,
    Search,
    Download,
    Eye,
    Star,
    MessageSquare,
    MoreVertical
} from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';

const MOCK_ASSIGNMENTS = [
    {
        id: 1,
        title: 'Neural Networks Fundamentals',
        subject: 'Machine Learning',
        dueDate: '2024-03-15',
        status: 'Active',
        submissions: 42,
        total: 60,
        description: 'Implement a simple backpropagation algorithm from scratch using only NumPy. Focus on weight initialization and activation functions.'
    },
    {
        id: 2,
        title: 'Query Optimization Lab',
        subject: 'Database Systems',
        dueDate: '2024-03-10',
        status: 'Closed',
        submissions: 58,
        total: 60,
        description: 'Provide optimized SQL queries for the given schema. Use EXPLAIN ANALYZE to show performance improvements.'
    },
    {
        id: 3,
        title: 'TCP/IP Handshake Analysis',
        subject: 'Computer Networks',
        dueDate: '2024-03-20',
        status: 'Active',
        submissions: 15,
        total: 60,
        description: 'Capture a Wireshark trace of a 3-way handshake and annotate each packet with its flag and sequence number.'
    }
];

const MOCK_SUBMISSIONS = [
    { id: 101, student: 'Alice Thompson', date: 'Oct 12, 10:30 AM', file: 'alice_lab1.pdf', status: 'Graded', marks: 18, feedback: 'Excellent implementation of the math logic.' },
    { id: 102, student: 'Bob Richards', date: 'Oct 12, 11:15 AM', file: 'bob_project_v2.pdf', status: 'Pending', marks: null, feedback: '' },
    { id: 103, student: 'Charlie Dean', date: 'Oct 13, 09:45 AM', file: 'charlie_submission.zip', status: 'Pending', marks: null, feedback: '' },
    { id: 104, student: 'Diana Prince', date: 'Oct 13, 10:00 AM', file: 'diana_report.pdf', status: 'Graded', marks: 20, feedback: 'Perfect score. Very clean code organization.' },
];

const TeacherAssignments = () => {
    const [assignments, setAssignments] = useState(MOCK_ASSIGNMENTS);
    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [gradingStudent, setGradingStudent] = useState(null);
    const [gradeInput, setGradeInput] = useState({ marks: '', feedback: '' });

    const handleCreateAssignment = (e) => {
        e.preventDefault();
        toast.success("Assignment created & notified to students!");
        setIsCreateModalOpen(false);
    };

    const handleGradeSubmit = (e) => {
        e.preventDefault();
        toast.success(`Marks saved for ${gradingStudent.student}!`, {
            icon: '🌟',
            style: { borderRadius: '15px', background: '#111827', color: '#fff' }
        });
        setGradingStudent(null);
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-12">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-orange-500 rounded-[1.5rem] shadow-xl shadow-orange-100 italic">
                        <BookOpen className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Assignment Management</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Tasks, Submissions & Grading Hub</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="px-8 py-3 bg-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" /> Create Assignment
                    </button>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

                {/* Left Side: Assignment List */}
                <div className="xl:col-span-12 lg:xl:col-span-5 space-y-6">
                    <div className="flex items-center justify-between px-2 mb-2">
                        <h2 className="text-lg font-black text-gray-900 tracking-tight flex items-center gap-2">
                            <Clock className="w-5 h-5 text-indigo-600" /> Active Tasks
                        </h2>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                            {assignments.length} Projects Total
                        </span>
                    </div>

                    <div className="space-y-4">
                        {assignments.map((assignment) => {
                            const progress = (assignment.submissions / assignment.total) * 100;
                            const isSelected = selectedAssignment?.id === assignment.id;

                            return (
                                <motion.div
                                    key={assignment.id}
                                    whileHover={{ x: 8 }}
                                    onClick={() => setSelectedAssignment(assignment)}
                                    className={`
                                        p-6 rounded-[2.5rem] border transition-all duration-300 cursor-pointer relative overflow-hidden group
                                        ${isSelected
                                            ? 'bg-indigo-600 border-indigo-600 shadow-xl shadow-indigo-100 text-white'
                                            : 'bg-white border-gray-100 shadow-soft hover:shadow-card'}
                                    `}
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${isSelected ? 'bg-white/10 text-white' : 'bg-gray-50 text-gray-400'}`}>
                                                {assignment.subject}
                                            </span>
                                            <h3 className={`text-lg font-black tracking-tight mt-2 ${isSelected ? 'text-white' : 'text-gray-900'}`}>{assignment.title}</h3>
                                        </div>
                                        <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${assignment.status === 'Active'
                                                ? (isSelected ? 'bg-emerald-400 text-indigo-900' : 'bg-emerald-50 text-emerald-600')
                                                : (isSelected ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-400')
                                            }`}>
                                            {assignment.status}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                            <span className={isSelected ? 'text-indigo-100' : 'text-gray-400'}>Submissions: {assignment.submissions}/{assignment.total}</span>
                                            <span className={isSelected ? 'text-white' : 'text-indigo-600'}>{Math.round(progress)}%</span>
                                        </div>
                                        <div className={`h-2 rounded-full overflow-hidden border ${isSelected ? 'bg-white/10 border-white/10' : 'bg-gray-50 border-gray-100'}`}>
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${progress}%` }}
                                                className={`h-full rounded-full ${isSelected ? 'bg-white' : 'bg-indigo-500'}`}
                                            />
                                        </div>
                                        <div className={`flex items-center gap-4 text-[10px] font-bold ${isSelected ? 'text-indigo-100' : 'text-gray-400'}`}>
                                            <div className="flex items-center gap-1.5">
                                                <Calendar className="w-3.5 h-3.5" /> Due: {assignment.dueDate}
                                            </div>
                                            {!isSelected && <ChevronRight className="w-4 h-4 ml-auto text-indigo-500 group-hover:translate-x-1 transition-transform" />}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Side: Submission Details & Grading */}
                <div className="xl:col-span-12 lg:xl:col-span-7">
                    <AnimatePresence mode="wait">
                        {selectedAssignment ? (
                            <motion.div
                                key={selectedAssignment.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="bg-white p-8 rounded-[2.5rem] shadow-soft border border-gray-100">
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Student Submissions</h2>
                                        <div className="flex items-center gap-3">
                                            <div className="relative">
                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                <input
                                                    type="text"
                                                    placeholder="Search names..."
                                                    className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold text-gray-700 outline-none w-48"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        {MOCK_SUBMISSIONS.map((sub) => (
                                            <div key={sub.id} className="p-5 rounded-[2rem] bg-gray-50/50 border border-gray-50 hover:bg-white hover:shadow-soft hover:border-gray-100 transition-all group">
                                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-500 font-black text-sm">
                                                            {sub.student.split(' ').map(n => n[0]).join('')}
                                                        </div>
                                                        <div>
                                                            <h4 className="font-black text-gray-900">{sub.student}</h4>
                                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">{sub.date}</p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-4">
                                                        <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-100 rounded-xl">
                                                            <FileText className="w-4 h-4 text-indigo-500" />
                                                            <span className="text-xs font-bold text-gray-600 truncate max-w-[120px]">{sub.file}</span>
                                                            <Download className="w-3.5 h-3.5 text-gray-400 cursor-pointer hover:text-indigo-600 transition-colors" />
                                                        </div>

                                                        {sub.status === 'Graded' ? (
                                                            <div className="px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-xl flex items-center gap-2">
                                                                <Star className="w-3.5 h-3.5 fill-emerald-500" />
                                                                <span className="text-xs font-black">{sub.marks}/20</span>
                                                            </div>
                                                        ) : (
                                                            <button
                                                                onClick={() => setGradingStudent(sub)}
                                                                className="px-4 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-sm flex items-center gap-2"
                                                            >
                                                                <Edit3 className="w-3.5 h-3.5" /> Grade
                                                            </button>
                                                        )}
                                                        <MoreVertical className="w-4 h-4 text-gray-300" />
                                                    </div>
                                                </div>
                                                {sub.feedback && (
                                                    <div className="mt-4 pt-4 border-t border-gray-100 flex gap-3 italic">
                                                        <MessageSquare className="w-3.5 h-3.5 text-indigo-400 mt-1" />
                                                        <p className="text-xs text-gray-500">{sub.feedback}</p>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="h-full bg-white rounded-[2.5rem] border border-dashed border-gray-200 flex flex-col items-center justify-center p-12 text-center opacity-60">
                                <BookOpen className="w-16 h-16 text-gray-200 mb-4" />
                                <h3 className="text-gray-400 font-black uppercase tracking-widest text-sm">Select an assignment to view submissions</h3>
                                <p className="text-xs text-gray-300 mt-2 max-w-[200px]">Review student work and provide feedback instantly.</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Create Assignment Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Create New Assignment"
            >
                <form onSubmit={handleCreateAssignment} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 space-y-1.5">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Title</label>
                            <input type="text" placeholder="e.g. Mid-Term Lab Report" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 outline-none focus:ring-2 focus:ring-indigo-500/10" required />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Subject</label>
                            <select className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 outline-none cursor-pointer">
                                <option>Machine Learning</option>
                                <option>Database Systems</option>
                            </select>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Due Date</label>
                            <input type="date" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 outline-none" required />
                        </div>
                        <div className="col-span-2 space-y-1.5">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Description</label>
                            <textarea rows="4" placeholder="Instructions for the students..." className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 outline-none resize-none focus:ring-2 focus:ring-indigo-500/10" />
                        </div>
                    </div>

                    <div className="p-6 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-indigo-100 transition-colors cursor-pointer">
                        <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors mb-2">
                            <Paperclip className="w-5 h-5 text-gray-400 group-hover:text-indigo-600" />
                        </div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Attach Resources (PDF, ZIP)</p>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-50">
                        <button type="button" onClick={() => setIsCreateModalOpen(false)} className="flex-1 py-3 text-xs font-black text-gray-500 uppercase tracking-widest bg-gray-50 hover:bg-gray-100 rounded-2xl transition-all">Cancel</button>
                        <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">Broadcast Task</button>
                    </div>
                </form>
            </Modal>

            {/* Grading Modal */}
            <Modal
                isOpen={!!gradingStudent}
                onClose={() => setGradingStudent(null)}
                title={`Grade Submission: ${gradingStudent?.student}`}
            >
                {gradingStudent && (
                    <form onSubmit={handleGradeSubmit} className="space-y-6">
                        <div className="flex items-center gap-4 p-4 bg-gray-900 rounded-2xl text-white">
                            <div className="p-3 bg-white/10 rounded-xl">
                                <FileText className="w-5 h-5 text-indigo-400" />
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <p className="text-xs font-black text-indigo-400 uppercase tracking-widest">Selected File</p>
                                <p className="text-sm font-bold truncate">{gradingStudent.file}</p>
                            </div>
                            <button type="button" className="p-2 bg-indigo-500 rounded-lg hover:bg-indigo-600 transition-colors">
                                <Eye className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Award Marks (Max: 20)</label>
                                <input
                                    type="number"
                                    max="20"
                                    placeholder="Enter score..."
                                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-black text-gray-900 outline-none focus:ring-2 focus:ring-indigo-500/10"
                                    required
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Professional Feedback</label>
                                <textarea rows="3" placeholder="Explain your assessment..." className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 outline-none resize-none focus:ring-2 focus:ring-indigo-500/10" />
                            </div>
                        </div>

                        <div className="flex gap-3 pt-4 border-t border-gray-50">
                            <button type="button" onClick={() => setGradingStudent(null)} className="flex-1 py-3 text-xs font-black text-gray-500 uppercase tracking-widest bg-gray-50 hover:bg-gray-100 rounded-2xl transition-all">Skip</button>
                            <button type="submit" className="flex-1 py-3 bg-emerald-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100">Submit Marks</button>
                        </div>
                    </form>
                )}
            </Modal>

        </div>
    );
};

const Edit3 = ({ size = 24, ...props }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
);

export default TeacherAssignments;
