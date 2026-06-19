import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, Filter, Plus, MoreVertical, Mail, Phone,
    Trash2, Edit, ChevronDown, ChevronUp, BookOpen,
    Star, Calendar, UserCheck, X
} from 'lucide-react';
import toast from 'react-hot-toast';
import Drawer from '../components/Drawer';
import Modal from '../components/Modal';

// Mock Data
const MOCK_TEACHERS = [
    {
        id: 'T-2021-001',
        name: 'Sarah Wilson',
        department: 'Mathematics',
        subjects: ['Algebra', 'Calculus'],
        contact: 'sarah.w@school.edu',
        phone: '+1 234-567-8901',
        status: 'Active',
        performance: 4.8,
        attendance: 98,
        experience: '8 Years',
        education: 'M.Sc. Mathematics'
    },
    {
        id: 'T-2020-045',
        name: 'James Rodriguez',
        department: 'Science',
        subjects: ['Physics', 'Chemistry'],
        contact: 'james.r@school.edu',
        phone: '+1 234-567-8902',
        status: 'Active',
        performance: 4.5,
        attendance: 95,
        experience: '12 Years',
        education: 'Ph.D. Physics'
    },
    {
        id: 'T-2022-112',
        name: 'Emily Chen',
        department: 'English',
        subjects: ['Literature', 'Grammar'],
        contact: 'emily.c@school.edu',
        phone: '+1 234-567-8903',
        status: 'Active',
        performance: 4.9,
        attendance: 99,
        experience: '5 Years',
        education: 'M.A. English'
    },
    {
        id: 'T-2019-023',
        name: 'Robert Brown',
        department: 'History',
        subjects: ['World History', 'Civics'],
        contact: 'robert.b@school.edu',
        phone: '+1 234-567-8904',
        status: 'On Leave',
        performance: 4.2,
        attendance: 85,
        experience: '15 Years',
        education: 'M.A. History'
    },
];

const SkeletonRow = () => (
    <div className="animate-pulse flex items-center p-4 border-b border-gray-100">
        <div className="w-10 h-10 bg-gray-200 rounded-full mr-4"></div>
        <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            <div className="h-3 bg-gray-200 rounded w-1/3"></div>
        </div>
        <div className="w-24 h-4 bg-gray-200 rounded mr-4"></div>
        <div className="w-20 h-4 bg-gray-200 rounded"></div>
    </div>
);

const TeacherManagement = () => {
    // State
    const [isLoading, setIsLoading] = useState(true);
    const [teachers, setTeachers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedRow, setExpandedRow] = useState(null);
    const [filters, setFilters] = useState({ department: '', subject: '' });

    // Modal & Drawer State
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [currentTeacher, setCurrentTeacher] = useState(null);
    const [drawerMode, setDrawerMode] = useState('add'); // 'add', 'edit'

    useEffect(() => {
        // Simulate loading
        setTimeout(() => {
            setTeachers(MOCK_TEACHERS);
            setIsLoading(false);
        }, 1000);
    }, []);

    // Filter Logic
    const filteredTeachers = teachers.filter(teacher => {
        const matchesSearch =
            teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            teacher.department.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesDept = filters.department ? teacher.department === filters.department : true;
        // Basic match for subject involves checking if the array includes the filter
        const matchesSubj = filters.subject ? teacher.subjects.some(s => s.includes(filters.subject)) : true;

        return matchesSearch && matchesDept && matchesSubj;
    });

    const handleRowClick = (id) => {
        setExpandedRow(expandedRow === id ? null : id);
    };

    const handleAddClick = () => {
        setCurrentTeacher(null);
        setDrawerMode('add');
        setIsDrawerOpen(true);
    };

    const handleEditClick = (teacher) => {
        setCurrentTeacher(teacher);
        setDrawerMode('edit');
        setIsDrawerOpen(true);
    };

    const handleDeleteClick = (teacher) => {
        setCurrentTeacher(teacher);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        setTeachers(teachers.filter(t => t.id !== currentTeacher.id));
        setIsDeleteModalOpen(false);
        toast.success('Teacher removed successfully');
    };

    const handleSaveTeacher = (e) => {
        e.preventDefault();
        toast.success(`Teacher ${drawerMode === 'add' ? 'added' : 'updated'} successfully`);
        setIsDrawerOpen(false);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Teacher Management</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage staff profiles, assignments, and performance.</p>
                </div>
                <button
                    onClick={handleAddClick}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm transition-all active:scale-95"
                >
                    <Plus className="w-4 h-4" /> Add Teacher
                </button>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl shadow-soft border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search teacher..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                    />
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <select
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 focus:bg-white outline-none"
                        value={filters.department}
                        onChange={(e) => setFilters(prev => ({ ...prev, department: e.target.value }))}
                    >
                        <option value="">All Departments</option>
                        <option value="Mathematics">Mathematics</option>
                        <option value="Science">Science</option>
                        <option value="English">English</option>
                        <option value="History">History</option>
                    </select>
                </div>
            </div>

            {/* Teaching List */}
            <div className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4">Teacher Name</th>
                                <th className="px-6 py-4">Department</th>
                                <th className="px-6 py-4">Subjects</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {isLoading ? (
                                Array(4).fill(0).map((_, i) => (
                                    <tr key={i}><td colSpan="5"><SkeletonRow /></td></tr>
                                ))
                            ) : (
                                filteredTeachers.map((teacher) => (
                                    <React.Fragment key={teacher.id}>
                                        <motion.tr
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className={`group cursor-pointer transition-colors ${expandedRow === teacher.id ? 'bg-indigo-50/30' : 'hover:bg-gray-50'}`}
                                            onClick={() => handleRowClick(teacher.id)}
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm border border-indigo-100">
                                                        {teacher.name.substring(0, 2).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-900">{teacher.name}</p>
                                                        <p className="text-xs text-gray-500">{teacher.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-800">
                                                    {teacher.department}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-wrap gap-1">
                                                    {teacher.subjects.map((sub, i) => (
                                                        <span key={i} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded border border-indigo-100">
                                                            {sub}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${teacher.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-700'}`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${teacher.status === 'Active' ? 'bg-emerald-500' : 'bg-orange-500'}`}></span>
                                                    {teacher.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); handleEditClick(teacher); }}
                                                        className="p-1 text-gray-400 hover:text-indigo-600 rounded"
                                                        title="Edit"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); handleDeleteClick(teacher); }}
                                                        className="p-1 text-gray-400 hover:text-red-600 rounded"
                                                        title="Delete"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                    {expandedRow === teacher.id ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                                                </div>
                                            </td>
                                        </motion.tr>

                                        {/* Expandable Row for Details */}
                                        <AnimatePresence>
                                            {expandedRow === teacher.id && (
                                                <tr className="bg-gray-50/50">
                                                    <td colSpan="5" className="p-0">
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                                                            className="overflow-hidden"
                                                        >
                                                            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                                                                <div className="space-y-4">
                                                                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                                                                        <UserCheck className="w-4 h-4" /> Contact Info
                                                                    </h4>
                                                                    <div className="space-y-2 text-sm">
                                                                        <div className="flex items-center gap-2 text-gray-700">
                                                                            <Mail className="w-4 h-4 text-gray-400" /> {teacher.contact}
                                                                        </div>
                                                                        <div className="flex items-center gap-2 text-gray-700">
                                                                            <Phone className="w-4 h-4 text-gray-400" /> {teacher.phone}
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="space-y-4">
                                                                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                                                                        <Star className="w-4 h-4" /> Performance
                                                                    </h4>
                                                                    <div className="space-y-3">
                                                                        <div>
                                                                            <div className="flex justify-between text-sm mb-1">
                                                                                <span className="text-gray-700">Student Rating</span>
                                                                                <span className="font-bold text-gray-900">{teacher.performance}/5.0</span>
                                                                            </div>
                                                                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                                                                                <div
                                                                                    className="bg-yellow-400 h-1.5 rounded-full"
                                                                                    style={{ width: `${(teacher.performance / 5) * 100}%` }}
                                                                                ></div>
                                                                            </div>
                                                                        </div>
                                                                        <div>
                                                                            <div className="flex justify-between text-sm mb-1">
                                                                                <span className="text-gray-700">Attendance</span>
                                                                                <span className="font-bold text-gray-900">{teacher.attendance}%</span>
                                                                            </div>
                                                                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                                                                                <div
                                                                                    className="bg-emerald-500 h-1.5 rounded-full"
                                                                                    style={{ width: `${teacher.attendance}%` }}
                                                                                ></div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="space-y-4">
                                                                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                                                                        <BookOpen className="w-4 h-4" /> Qualifications
                                                                    </h4>
                                                                    <div className="space-y-1 text-sm text-gray-700">
                                                                        <p><span className="font-medium">Degree:</span> {teacher.education}</p>
                                                                        <p><span className="font-medium">Experience:</span> {teacher.experience}</p>
                                                                        <button className="text-indigo-600 hover:text-indigo-800 text-xs font-medium mt-2">View Full Profile →</button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </motion.div>
                                                    </td>
                                                </tr>
                                            )}
                                        </AnimatePresence>
                                    </React.Fragment>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Slide-in Drawer */}
            <Drawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
                title={drawerMode === 'add' ? 'Add New Teacher' : 'Edit Teacher Profile'}
            >
                <form onSubmit={handleSaveTeacher} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input
                            type="text"
                            defaultValue={currentTeacher?.name}
                            placeholder="e.g. John Doe"
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Department</label>
                            <select defaultValue={currentTeacher?.department} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                                <option>Mathematics</option><option>Science</option><option>English</option><option>History</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Experience</label>
                            <input type="text" defaultValue={currentTeacher?.experience} placeholder="e.g. 5 Years" className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email Address</label>
                        <input type="email" defaultValue={currentTeacher?.contact} placeholder="john@school.edu" className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" required />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Assigned Subjects (Comma separated)</label>
                        <input type="text" defaultValue={currentTeacher?.subjects.join(', ')} placeholder="e.g. Math, Physics" className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                    </div>

                    <div className="flex gap-3 pt-6 border-t mt-6 sticky bottom-0 bg-white pb-2">
                        <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium shadow-sm">
                            {drawerMode === 'add' ? 'Add Teacher' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </Drawer>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Remove Teacher"
            >
                <div className="text-center">
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4 text-red-600">
                        <Trash2 className="w-6 h-6" />
                    </div>
                    <p className="text-gray-600 mb-6">
                        Are you sure you want to remove <span className="font-bold text-gray-900">{currentTeacher?.name}</span>?
                        This will revoke their access to the system.
                    </p>
                    <div className="flex gap-3 justify-center">
                        <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">Cancel</button>
                        <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium shadow-sm">Remove</button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default TeacherManagement;
