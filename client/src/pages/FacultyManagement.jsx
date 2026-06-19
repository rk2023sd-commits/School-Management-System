import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, Plus, Filter, MoreHorizontal, Mail, Phone,
    BookOpen, Clock, Users, ChevronDown, ChevronUp,
    Briefcase, GraduationCap, Award, MapPin, Calendar,
    Edit2, Trash2
} from 'lucide-react';
import Drawer from '../components/Drawer';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';
import { api } from '../utils/api';

const FacultyManagement = () => {
    const [faculty, setFaculty] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedRow, setExpandedRow] = useState(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [selectedFaculty, setSelectedFaculty] = useState(null);

    // Delete Modal
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [facultyToDelete, setFacultyToDelete] = useState(null);

    const loadFaculty = async () => {
        try {
            setLoading(true);
            const data = await api.getFaculty();
            setFaculty(data);
            setLoading(false);
        } catch (e) {
            console.error('Error loading faculty:', e);
            toast.error('Failed to load faculty directory');
            setLoading(false);
        }
    };

    useEffect(() => {
        loadFaculty();
    }, []);

    // Filter Logic
    const filteredFaculty = faculty.filter(f =>
        f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (f.departments && f.departments.some(d => d.toLowerCase().includes(searchTerm.toLowerCase())))
    );

    const toggleRow = (id) => {
        setExpandedRow(expandedRow === id ? null : id);
    };

    const handleEdit = (f) => {
        setSelectedFaculty(f);
        setIsDrawerOpen(true);
    };

    const handleAdd = () => {
        setSelectedFaculty(null);
        setIsDrawerOpen(true);
    };

    const handleDeleteClick = (e, f) => {
        e.stopPropagation();
        setFacultyToDelete(f);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        try {
            await api.deleteFaculty(facultyToDelete.id || facultyToDelete._id);
            toast.success('Faculty member record deleted');
            setIsDeleteModalOpen(false);
            loadFaculty();
        } catch (e) {
            toast.error('Failed to delete faculty');
        }
    };

    const handleSaveFaculty = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const facultyData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            designation: formData.get('designation'),
            qualification: formData.get('qualification'),
            experience: formData.get('experience') || '5 Years',
            workload: parseInt(formData.get('workload') || '18'),
            status: formData.get('status') || 'Active',
            departments: formData.get('departments') ? formData.get('departments').split(',').map(d => d.trim()) : ['General'],
            subjects: formData.get('subjects') ? formData.get('subjects').split(',').map(s => s.trim()) : []
        };

        try {
            if (selectedFaculty) {
                await api.updateFaculty(selectedFaculty.id || selectedFaculty._id, facultyData);
                toast.success('Faculty profile updated successfully');
            } else {
                await api.createFaculty(facultyData);
                toast.success('Faculty member added successfully');
            }
            setIsDrawerOpen(false);
            loadFaculty();
        } catch (err) {
            toast.error('Failed to save faculty record');
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Faculty Directory</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage teaching staff, assignments, and workload.</p>
                </div>
                <div className="flex space-x-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm transition-all">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition-all active:scale-95"
                    >
                        <Plus className="w-4 h-4" /> Add Faculty
                    </button>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                    type="text"
                    placeholder="Search faculty by name or department..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white"
                />
            </div>

            {/* Faculty List Table */}
            <div className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="text-center py-12 text-gray-500">Loading faculty directory...</div>
                ) : (
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 pl-8">Faculty Name</th>
                                <th className="px-6 py-4">Designation</th>
                                <th className="px-6 py-4">Departments</th>
                                <th className="px-6 py-4">Workload</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right pr-8">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                            {filteredFaculty.map((member) => (
                                <React.Fragment key={member.id || member._id}>
                                    <tr
                                        onClick={() => toggleRow(member.id || member._id)}
                                        className={`group cursor-pointer transition-colors hover:bg-gray-50 ${expandedRow === (member.id || member._id) ? 'bg-gray-50' : ''}`}
                                    >
                                        <td className="px-6 py-4 pl-8">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${member.avatar || 'bg-purple-100 text-purple-600'}`}>
                                                    {member.name.substring(0, 2).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-gray-900">{member.name}</p>
                                                    <p className="text-xs text-gray-500">{member.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                                                ${member.designation === 'Professor' ? 'bg-purple-50 text-purple-700 border border-purple-100' :
                                                    member.designation === 'Associate Professor' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' :
                                                        'bg-blue-50 text-blue-700 border border-blue-100'}`}>
                                                {member.designation}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-1">
                                                {member.departments && member.departments.map((dept, idx) => (
                                                    <span key={idx} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs border border-gray-200">
                                                        {dept}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="flex-1 w-20 bg-gray-200 rounded-full h-1.5">
                                                    <div
                                                        className={`h-1.5 rounded-full ${member.workload > 20 ? 'bg-red-500' : 'bg-emerald-500'}`}
                                                        style={{ width: `${((member.workload || 18) / 25) * 100}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-xs font-medium text-gray-600">{member.workload || 18}h</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${member.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${member.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                                                {member.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right pr-8">
                                            <div className="flex items-center justify-end gap-2" onClick={e => e.stopPropagation()}>
                                                <button
                                                    onClick={() => handleEdit(member)}
                                                    className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={(e) => handleDeleteClick(e, member)}
                                                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => toggleRow(member.id || member._id)}
                                                    className="p-1.5 text-gray-400 hover:text-gray-900 hover:bg-gray-200 rounded-lg transition-colors"
                                                >
                                                    {expandedRow === (member.id || member._id) ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>

                                    {/* Expanded Detail View */}
                                    <AnimatePresence>
                                        {expandedRow === (member.id || member._id) && (
                                            <tr>
                                                <td colSpan="6" className="p-0 border-b border-gray-100 bg-gray-50/50">
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                                                            {/* Contact & Bio */}
                                                            <div className="space-y-4 col-span-1">
                                                                <div className="flex items-center gap-3">
                                                                    <div className="p-2 bg-white rounded-lg border border-gray-200 text-gray-500">
                                                                        <Phone className="w-4 h-4" />
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-xs text-gray-500 uppercase font-semibold">Contact</p>
                                                                        <p className="text-sm font-medium text-gray-900">{member.phone}</p>
                                                                    </div>
                                                                </div>
                                                                <div className="flex items-center gap-3">
                                                                    <div className="p-2 bg-white rounded-lg border border-gray-200 text-gray-500">
                                                                        <GraduationCap className="w-4 h-4" />
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-xs text-gray-500 uppercase font-semibold">Qualification</p>
                                                                        <p className="text-sm font-medium text-gray-900">{member.qualification}</p>
                                                                    </div>
                                                                </div>
                                                                <div className="flex items-center gap-3">
                                                                    <div className="p-2 bg-white rounded-lg border border-gray-200 text-gray-500">
                                                                        <Briefcase className="w-4 h-4" />
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-xs text-gray-500 uppercase font-semibold">Experience</p>
                                                                        <p className="text-sm font-medium text-gray-900">{member.experience || '5 Years'}</p>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Subject Assignments */}
                                                            <div className="col-span-2 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                                                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                                                                    <BookOpen className="w-4 h-4 text-indigo-500" /> Current Assignments
                                                                </h4>
                                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                                    {member.subjects && member.subjects.map((subject, idx) => (
                                                                        <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-indigo-50/50 transition-colors border border-gray-100">
                                                                            <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">
                                                                                {subject.substring(0, 2).toUpperCase()}
                                                                            </div>
                                                                            <div>
                                                                                <p className="text-sm font-semibold text-gray-900">{subject}</p>
                                                                                <p className="text-xs text-gray-500">4 Credits • Mon, Wed</p>
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                </td>
                                            </tr>
                                        )}
                                    </AnimatePresence>
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Faculty Form Drawer */}
            <Drawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
                title={selectedFaculty ? 'Edit Faculty Profile' : 'Add New Faculty'}
                width="max-w-xl"
            >
                <form onSubmit={handleSaveFaculty} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input name="name" type="text" required defaultValue={selectedFaculty?.name} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input name="email" type="email" required defaultValue={selectedFaculty?.email} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input name="phone" type="tel" required defaultValue={selectedFaculty?.phone} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Designation</label>
                            <select name="designation" defaultValue={selectedFaculty?.designation || 'Professor'} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white">
                                <option>Professor</option>
                                <option>Associate Professor</option>
                                <option>Assistant Professor</option>
                                <option>Lecturer</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Status</label>
                            <select name="status" defaultValue={selectedFaculty?.status || 'Active'} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white">
                                <option>Active</option>
                                <option>On Leave</option>
                                <option>Retired</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Experience</label>
                            <input name="experience" type="text" defaultValue={selectedFaculty?.experience || '5 Years'} placeholder="e.g. 5 Years" className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Workload (hours/week)</label>
                            <input name="workload" type="number" defaultValue={selectedFaculty?.workload || 18} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Qualifications</label>
                        <input name="qualification" type="text" required defaultValue={selectedFaculty?.qualification} placeholder="e.g. Ph.D. in Computer Science" className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Departments (comma-separated)</label>
                            <input name="departments" type="text" defaultValue={selectedFaculty?.departments ? selectedFaculty.departments.join(', ') : 'Computer Science'} placeholder="e.g. Computer Science, AI" className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Subjects (comma-separated)</label>
                            <input name="subjects" type="text" defaultValue={selectedFaculty?.subjects ? selectedFaculty.subjects.join(', ') : ''} placeholder="e.g. Data Structures, AI Ethics" className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                    </div>

                    <div className="pt-6 border-t border-gray-100 flex gap-3">
                        <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">Cancel</button>
                        <button type="submit" className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium shadow-sm">Save Profile</button>
                    </div>
                </form>
            </Drawer>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Delete Faculty Record"
            >
                <div>
                    <p className="text-gray-600 text-center mb-6">
                        Are you sure you want to delete the faculty record for <span className="font-bold text-gray-900">{facultyToDelete?.name}</span>?
                        This action cannot be undone and will remove all teaching logs and course assignments.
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

export default FacultyManagement;
