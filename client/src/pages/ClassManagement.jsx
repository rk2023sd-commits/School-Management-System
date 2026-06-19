import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BookOpen, Users, Calendar, Settings, Plus, Edit, Trash2,
    Check, X, GripVertical, ChevronRight, GraduationCap
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Modal from '../components/Modal';

// Mock Data
const INITIAl_CLASSES = [
    { id: 1, name: 'Class 10', section: 'A', teacher: 'Sarah Wilson', subjects: ['Math', 'Physics', 'English'] },
    { id: 2, name: 'Class 10', section: 'B', teacher: 'James Rodriguez', subjects: ['Math', 'Physics', 'English'] },
    { id: 3, name: 'Class 9', section: 'A', teacher: 'Emily Chen', subjects: ['Math', 'Science', 'English', 'History'] },
];

const INITIAL_SUBJECTS = [
    { id: 1, name: 'Mathematics', code: 'MTH101', teacher: 'Sarah Wilson' },
    { id: 2, name: 'Physics', code: 'PHY101', teacher: 'Robert Brown' },
    { id: 3, name: 'English Literature', code: 'ENG101', teacher: 'Jessica Day' },
    { id: 4, name: 'History', code: 'HIS101', teacher: 'John Smith' },
    { id: 5, name: 'Computer Science', code: 'CS101', teacher: 'Alan Turing' },
];

const TABS = [
    { id: 'classes', label: 'Class Management', icon: Users },
    { id: 'subjects', label: 'Subject Management', icon: BookOpen },
    { id: 'timetable', label: 'Timetable Setup', icon: Calendar },
    { id: 'settings', label: 'Academic Year', icon: Settings },
];

const ClassManagement = () => {
    const [activeTab, setActiveTab] = useState('classes');
    const [classes, setClasses] = useState(INITIAl_CLASSES);
    const [subjects, setSubjects] = useState(INITIAL_SUBJECTS);

    // Modal States
    const [isClassModalOpen, setIsClassModalOpen] = useState(false);
    const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    // Form States
    const [classForm, setClassForm] = useState({ name: '', section: '', teacher: '' });
    const [subjectForm, setSubjectForm] = useState({ name: '', code: '', teacher: '' });

    // Handlers
    const handleSaveClass = (e) => {
        e.preventDefault();
        if (editingItem) {
            setClasses(classes.map(c => c.id === editingItem.id ? { ...c, ...classForm } : c));
            toast.success('Class updated successfully');
        } else {
            setClasses([...classes, { id: Date.now(), ...classForm, subjects: [] }]);
            toast.success('Class created successfully');
        }
        setIsClassModalOpen(false);
        setEditingItem(null);
        setClassForm({ name: '', section: '', teacher: '' });
    };

    const handleSaveSubject = (e) => {
        e.preventDefault();
        if (editingItem) {
            setSubjects(subjects.map(s => s.id === editingItem.id ? { ...s, ...subjectForm } : s));
            toast.success('Subject updated successfully');
        } else {
            setSubjects([...subjects, { id: Date.now(), ...subjectForm }]);
            toast.success('Subject created successfully');
        }
        setIsSubjectModalOpen(false);
        setEditingItem(null);
        setSubjectForm({ name: '', code: '', teacher: '' });
    };

    const openClassModal = (cls = null) => {
        if (cls) {
            setEditingItem(cls);
            setClassForm({ name: cls.name, section: cls.section, teacher: cls.teacher });
        } else {
            setEditingItem(null);
            setClassForm({ name: '', section: '', teacher: '' });
        }
        setIsClassModalOpen(true);
    };

    const openSubjectModal = (subj = null) => {
        if (subj) {
            setEditingItem(subj);
            setSubjectForm({ name: subj.name, code: subj.code, teacher: subj.teacher });
        } else {
            setEditingItem(null);
            setSubjectForm({ name: '', code: '', teacher: '' });
        }
        setIsSubjectModalOpen(true);
    };

    const handleDelete = (id, type) => {
        if (type === 'class') {
            setClasses(classes.filter(c => c.id !== id));
            toast.success('Class deleted');
        } else {
            setSubjects(subjects.filter(s => s.id !== id));
            toast.success('Subject deleted');
        }
    };

    // Animation Variants
    const tabContentVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
        exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Academic Management</h1>
                <p className="text-sm text-gray-500 mt-1">Manage classes, subjects, and timetables.</p>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-1">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`
                            relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors rounded-t-lg
                            ${activeTab === tab.id ? 'text-indigo-600 bg-indigo-50/50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}
                        `}
                    >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                        {activeTab === tab.id && (
                            <motion.div
                                layoutId="activeTab"
                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"
                            />
                        )}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    variants={tabContentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="min-h-[400px]"
                >
                    {/* CLASSES TAB */}
                    {activeTab === 'classes' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-soft border border-gray-100">
                                <h2 className="text-lg font-bold text-gray-800">All Classes</h2>
                                <button
                                    onClick={() => openClassModal()}
                                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all shadow-sm active:scale-95"
                                >
                                    <Plus className="w-4 h-4" /> Add Class
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {classes.map((cls) => (
                                    <motion.div
                                        key={cls.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden hover:shadow-card transition-all group"
                                    >
                                        <div className="p-5">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="text-xl font-bold text-gray-900">{cls.name} <span className="text-indigo-600">"{cls.section}"</span></h3>
                                                    <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-500">
                                                        <Users className="w-3.5 h-3.5" />
                                                        <span>Class Teacher: <span className="font-medium text-gray-700">{cls.teacher}</span></span>
                                                    </div>
                                                </div>
                                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => openClassModal(cls)}
                                                        className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(cls.id, 'class')}
                                                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Subjects Assigned</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {cls.subjects.map((subj, idx) => (
                                                        <span key={idx} className="px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-md border border-gray-200">
                                                            {subj}
                                                        </span>
                                                    ))}
                                                    <button className="px-2 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-md border border-indigo-100 hover:bg-indigo-100 transition-colors">
                                                        + Assign
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* SUBJECTS TAB */}
                    {activeTab === 'subjects' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-soft border border-gray-100">
                                <h2 className="text-lg font-bold text-gray-800">Subject Library</h2>
                                <button
                                    onClick={() => openSubjectModal()}
                                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all shadow-sm active:scale-95"
                                >
                                    <Plus className="w-4 h-4" /> Add Subject
                                </button>
                            </div>

                            <div className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                                        <tr>
                                            <th className="px-6 py-4">Subject Name</th>
                                            <th className="px-6 py-4">Code</th>
                                            <th className="px-6 py-4">Department Head</th>
                                            <th className="px-6 py-4 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {subjects.map((subj) => (
                                            <motion.tr
                                                key={subj.id}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="group hover:bg-gray-50 transition-colors"
                                            >
                                                <td className="px-6 py-4 font-medium text-gray-900">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600">
                                                            <BookOpen className="w-4 h-4" />
                                                        </div>
                                                        {subj.name}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-gray-600 font-mono text-xs bg-gray-50 w-fit rounded px-2 py-1">{subj.code}</td>
                                                <td className="px-6 py-4 text-gray-600">{subj.teacher}</td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button
                                                            onClick={() => openSubjectModal(subj)}
                                                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(subj.id, 'subject')}
                                                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* TIMETABLE TAB */}
                    {activeTab === 'timetable' && (
                        <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl shadow-soft border border-gray-100 text-center">
                            <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4">
                                <Calendar className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Timetable Generator</h3>
                            <p className="text-gray-500 max-w-md mt-2 mb-6">
                                Configure daily schedules, break times, and subject allocations. Drag and drop subjects to assign slots.
                            </p>
                            <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 shadow-sm transition-all active:scale-95">
                                Configure Timetable
                            </button>
                        </div>
                    )}

                    {/* SETTINGS TAB */}
                    {activeTab === 'settings' && (
                        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-soft border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-6 border-b pb-4">Academic Year Settings</h3>
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Current Academic Year</label>
                                        <select className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 border px-3 py-2">
                                            <option>2023-2024</option>
                                            <option>2024-2025</option>
                                            <option>2025-2026</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Current Term</label>
                                        <select className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 border px-3 py-2">
                                            <option>Term 1 (Fall)</option>
                                            <option>Term 2 (Spring)</option>
                                            <option>Summer Session</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">School Working Days</label>
                                    <div className="flex flex-wrap gap-3 mt-2">
                                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                                            <label key={day} className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100">
                                                <input type="checkbox" defaultChecked={day !== 'Sun'} className="rounded text-indigo-600 focus:ring-indigo-500" />
                                                <span className="text-sm text-gray-700">{day}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-4 border-t flex justify-end">
                                    <button className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>

            {/* Modals */}
            <Modal
                isOpen={isClassModalOpen}
                onClose={() => setIsClassModalOpen(false)}
                title={editingItem ? 'Edit Class' : 'Create New Class'}
            >
                <form onSubmit={handleSaveClass} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Class Name</label>
                            <input
                                type="text"
                                required
                                value={classForm.name}
                                onChange={e => setClassForm({ ...classForm, name: e.target.value })}
                                placeholder="e.g. Class 10"
                                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Section</label>
                            <input
                                type="text"
                                required
                                value={classForm.section}
                                onChange={e => setClassForm({ ...classForm, section: e.target.value })}
                                placeholder="e.g. A"
                                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Class Teacher</label>
                        <select
                            value={classForm.teacher}
                            onChange={e => setClassForm({ ...classForm, teacher: e.target.value })}
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        >
                            <option value="">Select Teacher</option>
                            <option value="Sarah Wilson">Sarah Wilson</option>
                            <option value="James Rodriguez">James Rodriguez</option>
                            <option value="Emily Chen">Emily Chen</option>
                        </select>
                    </div>
                    <div className="flex justify-end pt-4">
                        <button type="button" onClick={() => setIsClassModalOpen(false)} className="mr-3 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm">Save Class</button>
                    </div>
                </form>
            </Modal>

            <Modal
                isOpen={isSubjectModalOpen}
                onClose={() => setIsSubjectModalOpen(false)}
                title={editingItem ? 'Edit Subject' : 'Add New Subject'}
            >
                <form onSubmit={handleSaveSubject} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Subject Name</label>
                        <input
                            type="text"
                            required
                            value={subjectForm.name}
                            onChange={e => setSubjectForm({ ...subjectForm, name: e.target.value })}
                            placeholder="e.g. Mathematics"
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Subject Code</label>
                        <input
                            type="text"
                            required
                            value={subjectForm.code}
                            onChange={e => setSubjectForm({ ...subjectForm, code: e.target.value })}
                            placeholder="e.g. MTH101"
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Department Head / Lead Teacher</label>
                        <input
                            type="text"
                            value={subjectForm.teacher}
                            onChange={e => setSubjectForm({ ...subjectForm, teacher: e.target.value })}
                            placeholder="Optional"
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>
                    <div className="flex justify-end pt-4">
                        <button type="button" onClick={() => setIsSubjectModalOpen(false)} className="mr-3 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm">Save Subject</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default ClassManagement;
