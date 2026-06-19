import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutGrid, List, Plus, Search, MoreVertical,
    Users, BookOpen, User, Briefcase, GraduationCap,
    TrendingUp, AlertCircle, Edit, Trash2, Building,
    ChevronRight
} from 'lucide-react';
import Drawer from '../components/Drawer';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';
import { api } from '../utils/api';

const DepartmentManagement = () => {
    const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [selectedDept, setSelectedDept] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const loadDepartments = async () => {
        try {
            setLoading(true);
            const data = await api.getDepartments();
            setDepartments(data);
            setLoading(false);
        } catch (e) {
            console.error('Error loading departments:', e);
            toast.error('Failed to load departments');
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDepartments();
    }, []);

    // Stats calculations
    const totalFaculty = departments.reduce((acc, curr) => acc + (curr.faculty || 0), 0);
    const totalStudents = departments.reduce((acc, curr) => acc + (curr.students || 0), 0);
    const totalBudget = departments.reduce((acc, curr) => acc + (curr.budget || 0), 0);
    const avgBudget = departments.length ? Math.round(totalBudget / departments.length) : 0;

    // Filter Logic
    const filteredDepts = departments.filter(dept =>
        dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Handlers
    const handleAdd = () => {
        setSelectedDept(null);
        setIsDrawerOpen(true);
    };

    const handleEdit = (dept) => {
        setSelectedDept(dept);
        setIsDrawerOpen(true);
    };

    const handleDelete = (dept) => {
        setSelectedDept(dept);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        try {
            await api.deleteDepartment(selectedDept.id || selectedDept._id);
            setIsDeleteModalOpen(false);
            toast.success('Department removed successfully');
            loadDepartments();
        } catch (e) {
            toast.error('Failed to delete department');
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const deptData = {
            name: formData.get('name'),
            code: formData.get('code'),
            budget: parseFloat(formData.get('budget') || '0'),
            hod: formData.get('hod') || 'Vacant',
            description: formData.get('description'),
            status: formData.get('status') || 'Active'
        };

        try {
            if (selectedDept) {
                await api.updateDepartment(selectedDept.id || selectedDept._id, deptData);
                toast.success('Department updated successfully');
            } else {
                await api.createDepartment(deptData);
                toast.success('Department created successfully');
            }
            setIsDrawerOpen(false);
            loadDepartments();
        } catch (err) {
            toast.error('Failed to save department');
        }
    };

    return (
        <div className="space-y-6">
            {/* Header Area */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Departments</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage academic departments, HODs, and resources.</p>
                </div>
                <div className="flex gap-2">
                    <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            <LayoutGrid className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            <List className="w-4 h-4" />
                        </button>
                    </div>
                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm transition-all active:scale-95"
                    >
                        <Plus className="w-4 h-4" /> Add Department
                    </button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total Departments', value: departments.length, icon: Building, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { label: 'Total Faculty', value: totalFaculty, icon: Briefcase, color: 'text-purple-600', bg: 'bg-purple-50' },
                    { label: 'Total Students', value: totalStudents.toLocaleString(), icon: GraduationCap, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Avg Budget', value: `$${(avgBudget / 1000).toFixed(0)}k`, icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50' },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-4 rounded-xl shadow-soft border border-gray-100 flex items-center justify-between"
                    >
                        <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{stat.label}</p>
                            <h3 className="text-xl font-bold text-gray-900 mt-1">{stat.value}</h3>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.bg}`}>
                            <stat.icon className={`w-5 h-5 ${stat.color}`} />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Search Bar */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                    type="text"
                    placeholder="Search by name or code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white"
                />
            </div>

            {/* Content Display */}
            {loading ? (
                <div className="text-center py-12 text-gray-500">Loading departments...</div>
            ) : (
                <AnimatePresence mode="wait">
                    {viewMode === 'grid' ? (
                        <motion.div
                            key="grid"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {filteredDepts.map((dept) => (
                                <motion.div
                                    key={dept.id || dept._id}
                                    whileHover={{ y: -4 }}
                                    className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden group"
                                >
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${dept.color || 'bg-indigo-100 text-indigo-600'}`}>
                                                <Building className="w-6 h-6" />
                                            </div>
                                            <div className="relative flex gap-2">
                                                <button onClick={() => handleEdit(dept)} className="text-gray-400 hover:text-indigo-600 p-1.5 rounded-full hover:bg-gray-50">
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button onClick={() => handleDelete(dept)} className="text-gray-400 hover:text-red-600 p-1.5 rounded-full hover:bg-gray-50">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">{dept.name}</h3>
                                        <p className="text-sm text-gray-500 mb-4">Code: <span className="font-mono bg-gray-100 px-1 py-0.5 rounded text-gray-700">{dept.code}</span></p>

                                        <div className="space-y-3 mb-6">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="flex items-center gap-2 text-gray-600">
                                                    <User className="w-4 h-4 text-gray-400" /> HOD
                                                </span>
                                                <span className={`font-medium ${dept.hod === 'Vacant' ? 'text-red-500 italic' : 'text-gray-900'}`}>
                                                    {dept.hod}
                                                </span>
                                            </div>
                                            <div className="w-full bg-gray-100 rounded-full h-1.5 flex overflow-hidden">
                                                <div className="bg-indigo-500 h-1.5" style={{ width: '60%' }} title="Students"></div>
                                                <div className="bg-purple-500 h-1.5" style={{ width: '20%' }} title="Faculty"></div>
                                            </div>
                                            <div className="flex justify-between text-xs text-gray-500">
                                                <span>{dept.students} Students</span>
                                                <span>{dept.faculty} Faculty</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${dept.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${dept.status === 'Active' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                                                {dept.status}
                                            </span>
                                            <button onClick={() => handleEdit(dept)} className="text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1 group-hover:gap-2 transition-all">
                                                Details <ChevronRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="list"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden"
                        >
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                                    <tr>
                                        <th className="px-6 py-4">Department Name</th>
                                        <th className="px-6 py-4">HOD</th>
                                        <th className="px-6 py-4">Faculty</th>
                                        <th className="px-6 py-4">Students</th>
                                        <th className="px-6 py-4">Budget</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredDepts.map((dept) => (
                                        <tr key={dept.id || dept._id} className="group hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${dept.color || 'bg-indigo-100 text-indigo-600'}`}>
                                                        {dept.code}
                                                    </div>
                                                    <div className="font-medium text-gray-900">{dept.name}</div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">{dept.hod}</td>
                                            <td className="px-6 py-4 text-gray-600">{dept.faculty}</td>
                                            <td className="px-6 py-4 text-gray-600">{dept.students}</td>
                                            <td className="px-6 py-4 text-gray-900 font-medium">${(dept.budget || 0).toLocaleString()}</td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${dept.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                                    {dept.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2 text-gray-400">
                                                    <button onClick={() => handleEdit(dept)} className="p-1 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors" title="Edit">
                                                        <Edit className="w-4 h-4" />
                                                    </button>
                                                    <button onClick={() => handleDelete(dept)} className="p-1 hover:text-red-600 hover:bg-red-50 rounded transition-colors" title="Delete">
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </motion.div>
                    )}
                </AnimatePresence>
            )}

            {/* Department Drawer */}
            <Drawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
                title={selectedDept ? 'Edit Department' : 'Create New Department'}
            >
                <form onSubmit={handleSave} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Department Name</label>
                        <input
                            name="name"
                            type="text"
                            defaultValue={selectedDept?.name}
                            placeholder="e.g. Computer Science"
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Department Code</label>
                            <input name="code" type="text" defaultValue={selectedDept?.code} placeholder="e.g. CSE" className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Annual Budget</label>
                            <input name="budget" type="number" defaultValue={selectedDept?.budget} placeholder="0.00" className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Assign HOD</label>
                            <select name="hod" defaultValue={selectedDept?.hod || 'Vacant'} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white">
                                <option value="Vacant">Vacant</option>
                                <option>Dr. Sarah Wilson</option>
                                <option>Prof. James Rodriguez</option>
                                <option>Dr. Emily Chen</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Status</label>
                            <select name="status" defaultValue={selectedDept?.status || 'Active'} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white">
                                <option>Active</option>
                                <option>Inactive</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea name="description" defaultValue={selectedDept?.description} rows={3} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" placeholder="Brief description of the department's focus area..."></textarea>
                    </div>

                    <div className="flex gap-3 pt-6 border-t mt-6 sticky bottom-0 bg-white pb-2">
                        <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">Cancel</button>
                        <button type="submit" className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium shadow-sm">
                            {selectedDept ? 'Update Department' : 'Create Department'}
                        </button>
                    </div>
                </form>
            </Drawer>

            {/* Delete Confirmation */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Delete Department"
            >
                <div>
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4 text-red-600">
                        <AlertCircle className="w-6 h-6" />
                    </div>
                    <p className="text-gray-600 text-center mb-6">
                        Are you sure you want to delete <span className="font-bold text-gray-900">{selectedDept?.name}</span>?
                        This action cannot be undone and will affect {selectedDept?.students || 0} students.
                    </p>
                    <div className="flex gap-3 justify-center">
                        <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">Cancel</button>
                        <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium shadow-sm">Delete Department</button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default DepartmentManagement;
