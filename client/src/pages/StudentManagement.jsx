import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, Filter, Plus, ChevronDown, ChevronRight, X,
    GraduationCap, BookOpen, Clock, Calendar, Mail, Phone,
    FileText, Award, CreditCard, User, MoreHorizontal, Eye,
    Edit3, Trash2
} from 'lucide-react';
import Drawer from '../components/Drawer';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';
import { api } from '../utils/api';

const SEMESTER_RESULTS = [
    { sem: 1, gpa: 3.6, credits: 24, status: 'Passed' },
    { sem: 2, gpa: 3.8, credits: 24, status: 'Passed' },
    { sem: 3, gpa: 3.9, credits: 22, status: 'Passed' },
];

const StudentManagement = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    
    // Drawer States
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false); // Details
    const [isFormDrawerOpen, setIsFormDrawerOpen] = useState(false); // Add/Edit Form
    const [formStudent, setFormStudent] = useState(null); // Editing item
    
    // Delete Modal
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [studentToDelete, setStudentToDelete] = useState(null);

    const [searchTerm, setSearchTerm] = useState('');

    // Filters State
    const [filters, setFilters] = useState({
        dept: '',
        course: '',
        semester: '',
        year: ''
    });

    const loadStudents = async () => {
        try {
            setLoading(true);
            const data = await api.getStudents();
            setStudents(data);
            setLoading(false);
        } catch (e) {
            console.error('Error loading students:', e);
            toast.error('Failed to load students');
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const handleViewProfile = (student) => {
        setSelectedStudent(student);
        setIsDrawerOpen(true);
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleAddClick = () => {
        setFormStudent(null);
        setIsFormDrawerOpen(true);
    };

    const handleEditClick = (e, student) => {
        e.stopPropagation();
        setFormStudent(student);
        setIsFormDrawerOpen(true);
    };

    const handleDeleteClick = (e, student) => {
        e.stopPropagation();
        setStudentToDelete(student);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        try {
            await api.deleteStudent(studentToDelete.id || studentToDelete._id);
            toast.success('Student record deleted');
            setIsDeleteModalOpen(false);
            loadStudents();
        } catch (e) {
            toast.error('Failed to delete student');
        }
    };

    const handleSaveStudent = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const studentData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            dept: formData.get('dept'),
            course: formData.get('course'),
            semester: parseInt(formData.get('semester')),
            gpa: parseFloat(formData.get('gpa') || '0'),
            attendance: parseInt(formData.get('attendance') || '100'),
            fees: formData.get('fees'),
            admissionYear: parseInt(formData.get('admissionYear') || new Date().getFullYear().toString()),
            status: formData.get('status') || 'Active'
        };

        try {
            if (formStudent) {
                await api.updateStudent(formStudent.id || formStudent._id, studentData);
                toast.success('Student profile updated');
            } else {
                await api.createStudent(studentData);
                toast.success('Student admitted successfully');
            }
            setIsFormDrawerOpen(false);
            loadStudents();
        } catch (err) {
            toast.error('Failed to save student record');
        }
    };

    const filteredStudents = students.filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = filters.dept ? student.dept === filters.dept : true;
        const matchesSem = filters.semester ? student.semester.toString() === filters.semester : true;

        return matchesSearch && matchesDept && matchesSem;
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Student Directory</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage admissions, academic records, and student profiles.</p>
                </div>
                <div className="flex space-x-3">
                    <button
                        onClick={() => setIsFilterOpen(!isFilterOpen)}
                        className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium transition-all active:scale-95 ${isFilterOpen ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                    >
                        <Filter className="w-4 h-4" /> Filters
                    </button>
                    <button 
                        onClick={handleAddClick}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition-all active:scale-95"
                    >
                        <Plus className="w-4 h-4" /> Add Student
                    </button>
                </div>
            </div>

            {/* Filter Panel */}
            <AnimatePresence>
                {isFilterOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-white border border-gray-200 rounded-xl shadow-sm"
                    >
                        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: 'Department', key: 'dept', options: ['Computer Science', 'Mechanical', 'Business', 'Electrical'] },
                                { label: 'Course', key: 'course', options: ['B.Tech', 'M.Tech', 'MBA', 'BBA'] },
                                { label: 'Semester', key: 'semester', options: ['1', '2', '3', '4', '5', '6', '7', '8'] },
                                { label: 'Admission Year', key: 'year', options: ['2024', '2023', '2022', '2021'] },
                            ].map((filter) => (
                                <div key={filter.key}>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">{filter.label}</label>
                                    <div className="relative">
                                        <select
                                            className="w-full pl-3 pr-8 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none bg-white"
                                            onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                                        >
                                            <option value="">All</option>
                                            {filter.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                        </select>
                                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Search Bar */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search by name, ID, or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white"
                    />
                </div>
            </div>

            {/* Student List Table */}
            <div className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="text-center py-12 text-gray-500">Loading student directory...</div>
                    ) : (
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4 pl-8">Student Name</th>
                                    <th className="px-6 py-4">Department & Course</th>
                                    <th className="px-6 py-4">Current Sem</th>
                                    <th className="px-6 py-4">Performance (GPA)</th>
                                    <th className="px-6 py-4">Fee Status</th>
                                    <th className="px-6 py-4 text-right pr-8">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredStudents.length > 0 ? (
                                    filteredStudents.map((student) => (
                                        <motion.tr
                                            key={student.id || student._id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            whileHover={{ backgroundColor: 'rgba(249, 250, 251, 0.5)' }}
                                            className="group transition-colors cursor-pointer"
                                            onClick={() => handleViewProfile(student)}
                                        >
                                            <td className="px-6 py-4 pl-8">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${student.avatar || 'bg-indigo-100 text-indigo-600'}`}>
                                                        {student.name.substring(0, 2).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-900">{student.name}</p>
                                                        <p className="text-xs text-gray-500">{student.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-gray-900 font-medium">{student.dept}</p>
                                                <p className="text-xs text-gray-500">{student.course}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
                                                    Sem {student.semester}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="flex-1 w-20 bg-gray-200 rounded-full h-1.5">
                                                        <div
                                                            className={`h-1.5 rounded-full ${student.gpa >= 3.5 ? 'bg-emerald-500' : 'bg-yellow-500'}`}
                                                            style={{ width: `${(student.gpa / 4) * 100}%` }}
                                                        ></div>
                                                    </div>
                                                    <span className="text-xs font-bold text-gray-700">{student.gpa}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${student.fees === 'Paid' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${student.fees === 'Paid' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                                    {student.fees}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right pr-8">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button 
                                                        onClick={(e) => { e.stopPropagation(); handleViewProfile(student); }}
                                                        className="p-1.5 text-gray-400 hover:text-indigo-600 bg-gray-50 hover:bg-indigo-50 rounded-lg transition-colors"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </button>
                                                    <button 
                                                        onClick={(e) => handleEditClick(e, student)}
                                                        className="p-1.5 text-gray-400 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                                                    >
                                                        <Edit3 className="w-4 h-4" />
                                                    </button>
                                                    <button 
                                                        onClick={(e) => handleDeleteClick(e, student)}
                                                        className="p-1.5 text-gray-400 hover:text-red-600 bg-gray-50 hover:bg-red-50 rounded-lg transition-colors"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="text-center py-12">
                                            <div className="flex flex-col items-center">
                                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                                    <User className="w-8 h-8 text-gray-400" />
                                                </div>
                                                <h3 className="text-lg font-medium text-gray-900">No students found</h3>
                                                <p className="text-gray-500 text-sm mt-1">Try adjusting your search or filters.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Student Profile Drawer */}
            <Drawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
                title="Student Profile"
                width="max-w-xl"
            >
                {selectedStudent && (
                    <div className="space-y-8">
                        {/* Profile Header */}
                        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold ${selectedStudent.avatar || 'bg-indigo-100 text-indigo-600'} border-4 border-white shadow-sm`}>
                                {selectedStudent.name.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">{selectedStudent.name}</h2>
                                <p className="text-gray-500 text-sm flex items-center gap-2 mt-1">
                                    <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-gray-200 text-xs text-gray-600">{selectedStudent.id}</span>
                                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                    <span>{selectedStudent.course}</span>
                                </p>
                                <div className="flex gap-2 mt-3">
                                    <a href={`mailto:${selectedStudent.email}`} className="text-xs flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
                                        <Mail className="w-3 h-3" /> Email
                                    </a>
                                    <a href={`tel:${selectedStudent.phone}`} className="text-xs flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                                        <Phone className="w-3 h-3" /> Call
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { label: 'CGPA', value: selectedStudent.gpa, icon: Award, color: 'text-purple-600', bg: 'bg-purple-50' },
                                { label: 'Attendance', value: `${selectedStudent.attendance}%`, icon: Clock, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                                { label: 'Fee Status', value: selectedStudent.fees, icon: CreditCard, color: selectedStudent.fees === 'Paid' ? 'text-green-600' : 'text-red-600', bg: selectedStudent.fees === 'Paid' ? 'bg-green-50' : 'bg-red-50' },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                                    <div className={`p-2 rounded-lg mb-2 ${stat.bg}`}>
                                        <stat.icon className={`w-4 h-4 ${stat.color}`} />
                                    </div>
                                    <span className="text-lg font-bold text-gray-900">{stat.value}</span>
                                    <span className="text-xs text-gray-500">{stat.label}</span>
                                </div>
                            ))}
                        </div>

                        {/* Academic Timeline */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                                <BookOpen className="w-4 h-4 text-gray-400" /> Academic Timeline
                            </h3>
                            <div className="space-y-4 relative pl-4 border-l-2 border-gray-100 ml-2">
                                {SEMESTER_RESULTS.map((res, i) => (
                                    <div key={i} className="relative">
                                        <span className="absolute -left-[21px] top-1.5 w-4 h-4 rounded-full bg-indigo-100 border-2 border-indigo-500"></span>
                                        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:border-indigo-200 transition-colors">
                                            <div className="flex justify-between items-start mb-2">
                                                <h4 className="font-bold text-gray-900">Semester {res.sem}</h4>
                                                <span className="text-xs font-semibold px-2 py-0.5 bg-green-50 text-green-700 rounded-full">{res.status}</span>
                                            </div>
                                            <div className="flex gap-4 text-sm text-gray-600">
                                                <span>GPA: <span className="font-semibold text-gray-900">{res.gpa}</span></span>
                                                <span>Credits: <span className="font-semibold text-gray-900">{res.credits}</span></span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <div className="relative">
                                    <span className="absolute -left-[21px] top-1.5 w-4 h-4 rounded-full bg-gray-200 border-2 border-gray-400"></span>
                                    <div className="bg-gray-50 p-4 rounded-xl border border-dashed border-gray-300">
                                        <h4 className="font-medium text-gray-500">Semester {selectedStudent.semester} (Current)</h4>
                                        <p className="text-xs text-gray-400 mt-1">Ongoing academic session</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Additional Info */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                                <FileText className="w-4 h-4 text-gray-400" /> Personal Details
                            </h3>
                            <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 text-sm">
                                <div className="p-3 flex justify-between">
                                    <span className="text-gray-500">Admission Year</span>
                                    <span className="font-medium text-gray-900">{selectedStudent.admissionYear || 2023}</span>
                                </div>
                                <div className="p-3 flex justify-between">
                                    <span className="text-gray-500">Student Status</span>
                                    <span className="font-medium text-gray-900">{selectedStudent.status || 'Active'}</span>
                                </div>
                                <div className="p-3 flex justify-between">
                                    <span className="text-gray-500">Contact Email</span>
                                    <span className="font-medium text-gray-900">{selectedStudent.email}</span>
                                </div>
                                <div className="p-3 flex justify-between">
                                    <span className="text-gray-500">Contact Phone</span>
                                    <span className="font-medium text-gray-900">{selectedStudent.phone}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </Drawer>

            {/* Student Add/Edit Drawer */}
            <Drawer
                isOpen={isFormDrawerOpen}
                onClose={() => setIsFormDrawerOpen(false)}
                title={formStudent ? 'Edit Student Profile' : 'Admit New Student'}
                width="max-w-xl"
            >
                <form onSubmit={handleSaveStudent} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input name="name" type="text" required defaultValue={formStudent?.name} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input name="email" type="email" required defaultValue={formStudent?.email} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input name="phone" type="tel" required defaultValue={formStudent?.phone} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Department</label>
                            <select name="dept" defaultValue={formStudent?.dept || 'Computer Science'} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white">
                                <option>Computer Science</option>
                                <option>Mechanical</option>
                                <option>Business</option>
                                <option>Electrical</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Course</label>
                            <select name="course" defaultValue={formStudent?.course || 'B.Tech'} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white">
                                <option>B.Tech</option>
                                <option>M.Tech</option>
                                <option>MBA</option>
                                <option>BBA</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Current Semester</label>
                            <input name="semester" type="number" required min={1} max={8} defaultValue={formStudent?.semester || 1} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">GPA Score</label>
                            <input name="gpa" type="number" step="0.1" min="0" max="4" defaultValue={formStudent?.gpa || 4.0} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Attendance (%)</label>
                            <input name="attendance" type="number" min="0" max="100" defaultValue={formStudent?.attendance || 95} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Admission Year</label>
                            <input name="admissionYear" type="number" defaultValue={formStudent?.admissionYear || new Date().getFullYear()} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Fee Status</label>
                            <select name="fees" defaultValue={formStudent?.fees || 'Paid'} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white">
                                <option>Paid</option>
                                <option>Pending</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Status</label>
                            <select name="status" defaultValue={formStudent?.status || 'Active'} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white">
                                <option>Active</option>
                                <option>On Leave</option>
                                <option>Suspended</option>
                            </select>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-gray-100 flex gap-3">
                        <button type="button" onClick={() => setIsFormDrawerOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">Cancel</button>
                        <button type="submit" className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium shadow-sm">Save Profile</button>
                    </div>
                </form>
            </Drawer>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Delete Student Record"
            >
                <div>
                    <p className="text-gray-600 text-center mb-6">
                        Are you sure you want to delete the student record for <span className="font-bold text-gray-900">{studentToDelete?.name}</span>?
                        This action cannot be undone and all academic records will be permanently removed.
                    </p>
                    <div className="flex gap-3 justify-center">
                        <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">Cancel</button>
                        <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium shadow-sm">Delete Record</button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default StudentManagement;
