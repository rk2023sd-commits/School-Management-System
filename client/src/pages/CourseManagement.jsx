import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BookOpen, Layers, Calendar, ChevronRight, Plus, Edit, Trash2,
    MoreVertical, CheckCircle, Clock, GraduationCap, ArrowLeft
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Modal from '../components/Modal';
import { api } from '../utils/api';

const CourseManagement = () => {
    // Academic Structure State
    const [departments, setDepartments] = useState([]);
    const [curriculum, setCurriculum] = useState({});
    const [loading, setLoading] = useState(true);

    // Selection State
    const [selectedDept, setSelectedDept] = useState(null);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [activeSem, setActiveSem] = useState('Sem 1');

    // CRUD/Modal State
    const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
    const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
    const [currentSubjects, setCurrentSubjects] = useState([]);

    const loadData = async (shouldKeepSelection = false) => {
        try {
            if (!shouldKeepSelection) {
                setLoading(true);
            }
            const [deptsData, curriculumData] = await Promise.all([
                api.getCourses(),
                api.getCurriculum()
            ]);
            setDepartments(deptsData);
            setCurriculum(curriculumData);

            if (deptsData.length > 0) {
                if (shouldKeepSelection && selectedDept) {
                    const updatedDept = deptsData.find(d => (d.id === selectedDept.id || d._id === selectedDept._id));
                    if (updatedDept) {
                        setSelectedDept(updatedDept);
                        if (selectedCourse && !updatedDept.courses.includes(selectedCourse)) {
                            setSelectedCourse(updatedDept.courses[0] || null);
                        }
                    }
                } else {
                    const firstDept = deptsData[0];
                    setSelectedDept(firstDept);
                    if (firstDept.courses && firstDept.courses.length > 0) {
                        setSelectedCourse(firstDept.courses[0]);
                    }
                }
            }
            setLoading(false);
        } catch (e) {
            console.error('Error loading courses/curriculum:', e);
            toast.error('Failed to load academic structure');
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Effect to update subjects when selection changes or curriculum changes
    useEffect(() => {
        if (!selectedCourse || !curriculum) {
            setCurrentSubjects([]);
            return;
        }
        const courseData = curriculum[selectedCourse];
        if (courseData && courseData.subjects && courseData.subjects[activeSem]) {
            setCurrentSubjects(courseData.subjects[activeSem]);
        } else {
            setCurrentSubjects([]);
        }
    }, [selectedCourse, activeSem, curriculum]);

    // Handlers
    const handleDeptChange = (deptId) => {
        const dept = departments.find(d => (d.id === deptId || d._id === deptId));
        if (dept) {
            setSelectedDept(dept);
            if (dept.courses && dept.courses.length > 0) {
                setSelectedCourse(dept.courses[0]);
            } else {
                setSelectedCourse(null);
            }
            setActiveSem('Sem 1');
        }
    };

    const handleAddCourse = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const deptId = formData.get('deptId');
        const courseName = formData.get('courseName');
        const semesters = parseInt(formData.get('semesters') || '8');

        try {
            await api.createCourse({ deptId, courseName, semesters });
            setIsCourseModalOpen(false);
            toast.success('Course created successfully');
            await loadData(true);
        } catch (err) {
            toast.error(err.message || 'Failed to create course');
        }
    };

    const handleAddSubject = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newSubject = {
            name: formData.get('name'),
            code: formData.get('code'),
            credits: parseInt(formData.get('credits')),
            type: formData.get('type')
        };

        try {
            await api.addSubject({
                courseName: selectedCourse,
                semester: activeSem,
                subject: newSubject
            });
            setIsSubjectModalOpen(false);
            toast.success('Subject added successfully');
            
            const curriculumData = await api.getCurriculum();
            setCurriculum(curriculumData);
        } catch (err) {
            toast.error(err.message || 'Failed to add subject');
        }
    };

    const handleDeleteSubject = async (subjectId) => {
        try {
            await api.deleteSubject(selectedCourse, activeSem, subjectId);
            toast.success('Subject removed successfully');
            
            const curriculumData = await api.getCurriculum();
            setCurriculum(curriculumData);
        } catch (err) {
            toast.error(err.message || 'Failed to remove subject');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-gray-500 font-medium">Loading academic structure...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Academic Structure</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage departments, courses, and semester-wise subjects.</p>
                </div>
                <button 
                    onClick={() => setIsCourseModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm transition-all active:scale-95"
                >
                    <Plus className="w-4 h-4" /> Add New Course
                </button>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">

                {/* Left Sidebar: Departments & Courses */}
                <div className="lg:col-span-3 bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden flex flex-col">
                    <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                            <Layers className="w-4 h-4 text-indigo-500" /> Departments
                        </h3>
                    </div>
                    <div className="flex-1 overflow-y-auto p-2 space-y-1">
                        {departments.map(dept => (
                            <div key={dept.id || dept._id} className="mb-2">
                                <button
                                    onClick={() => handleDeptChange(dept.id || dept._id)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex justify-between items-center ${selectedDept && (selectedDept.id === dept.id || selectedDept._id === dept._id) ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'
                                        }`}
                                >
                                    {dept.name}
                                    {selectedDept && (selectedDept.id === dept.id || selectedDept._id === dept._id) && <ChevronRight className="w-4 h-4" />}
                                </button>

                                {/* Nested Courses */}
                                <AnimatePresence>
                                    {selectedDept && (selectedDept.id === dept.id || selectedDept._id === dept._id) && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="ml-4 pl-3 border-l-2 border-indigo-100 mt-1 space-y-1"
                                        >
                                            {dept.courses && dept.courses.map(course => (
                                                <button
                                                    key={course}
                                                    onClick={() => { setSelectedCourse(course); setActiveSem('Sem 1'); }}
                                                    className={`w-full text-left px-3 py-1.5 rounded-md text-xs transition-colors ${selectedCourse === course ? 'bg-indigo-100 text-indigo-800 font-semibold' : 'text-gray-500 hover:text-gray-900'
                                                        }`}
                                                >
                                                    {course}
                                                </button>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Center Content: Semesters & Subjects */}
                <div className="lg:col-span-9 flex flex-col gap-6">

                    {/* Course Header Card */}
                    {selectedDept && selectedCourse ? (
                        <>
                            <div className="bg-white p-6 rounded-xl shadow-soft border border-gray-100 flex justify-between items-center">
                                <div>
                                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                                        <span>{selectedDept.name}</span>
                                        <ChevronRight className="w-3 h-3" />
                                        <span className="font-medium text-indigo-600">{selectedCourse}</span>
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                        <GraduationCap className="w-6 h-6 text-gray-700" />
                                        {selectedCourse} Curriculum
                                    </h2>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                    <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-50 rounded-full border border-gray-200">
                                        <Clock className="w-4 h-4 text-gray-400" />
                                        <span>{curriculum[selectedCourse] ? Math.round(curriculum[selectedCourse].semesters / 2) : 4} Years</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-50 rounded-full border border-gray-200">
                                        <BookOpen className="w-4 h-4 text-gray-400" />
                                        <span>{curriculum[selectedCourse] ? curriculum[selectedCourse].semesters : 8} Semesters</span>
                                    </div>
                                </div>
                            </div>

                            {/* Semester Tabs */}
                            <div className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden min-h-[500px] flex flex-col">
                                <div className="border-b border-gray-200">
                                    <div className="flex overflow-x-auto no-scrollbar">
                                        {Array.from({ length: curriculum[selectedCourse] ? curriculum[selectedCourse].semesters : 8 }, (_, i) => i + 1).map((sem) => {
                                            const semLabel = `Sem ${sem}`;
                                            const isActive = activeSem === semLabel;
                                            return (
                                                <button
                                                    key={sem}
                                                    onClick={() => setActiveSem(semLabel)}
                                                    className={`
                                                        relative px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors
                                                        ${isActive ? 'text-indigo-600 bg-indigo-50/30' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}
                                                    `}
                                                >
                                                    Semester {sem}
                                                    {isActive && (
                                                        <motion.div
                                                            layoutId="activeSemTab"
                                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"
                                                        />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Subject List */}
                                <div className="p-6 flex-1 bg-gray-50/30">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="font-bold text-gray-800 flex items-center gap-2">
                                            Subjects for {activeSem}
                                            <span className="px-2 py-0.5 bg-gray-200 text-gray-600 text-xs rounded-full">{currentSubjects.length}</span>
                                        </h3>
                                        <button
                                            onClick={() => setIsSubjectModalOpen(true)}
                                            className="text-sm text-indigo-600 font-medium hover:text-indigo-800 flex items-center gap-1"
                                        >
                                            <Plus className="w-4 h-4" /> Add Subject
                                        </button>
                                    </div>

                                    {currentSubjects.length > 0 ? (
                                        <div className="space-y-3">
                                            <AnimatePresence mode="popLayout">
                                                {currentSubjects.map((subject) => (
                                                    <motion.div
                                                        key={subject.id || subject._id}
                                                        layout
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, scale: 0.95 }}
                                                        className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between group hover:border-indigo-300 transition-colors"
                                                    >
                                                        <div className="flex items-center gap-4">
                                                            <div className="h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm border border-indigo-100">
                                                                {subject.code ? subject.code.substring(0, 3) : 'SUB'}
                                                            </div>
                                                            <div>
                                                                <h4 className="font-semibold text-gray-900">{subject.name}</h4>
                                                                <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                                                                    <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200">{subject.code}</span>
                                                                    <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-emerald-500" /> {subject.credits} Credits</span>
                                                                    <span className={`px-1.5 py-0.5 rounded ${subject.type === 'Core' ? 'bg-blue-50 text-blue-700' : 'bg-orange-50 text-orange-700'}`}>{subject.type}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                                                                <Edit className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDeleteSubject(subject.id || subject._id)}
                                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                            <button className="p-2 text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing">
                                                                <MoreVertical className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </motion.div>
                                                ))}
                                            </AnimatePresence>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center h-64 text-center border-2 border-dashed border-gray-200 rounded-xl bg-white">
                                            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
                                                <BookOpen className="w-6 h-6 text-gray-400" />
                                            </div>
                                            <h4 className="text-gray-900 font-medium">No Subjects Added</h4>
                                            <p className="text-gray-500 text-sm mt-1 max-w-xs">Start building the curriculum for this semester by adding subjects.</p>
                                            <button
                                                onClick={() => setIsSubjectModalOpen(true)}
                                                className="mt-4 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm"
                                            >
                                                Add First Subject
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="bg-white rounded-xl shadow-soft border border-gray-100 p-12 flex flex-col items-center justify-center text-center h-full min-h-[500px]">
                            <BookOpen className="w-12 h-12 text-gray-300 mb-3" />
                            <h3 className="text-lg font-bold text-gray-900">No Course Selected</h3>
                            <p className="text-gray-500 text-sm mt-1">Select a course from the left panel or add a new course to view its curriculum.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Subject Modal */}
            <Modal
                isOpen={isSubjectModalOpen}
                onClose={() => setIsSubjectModalOpen(false)}
                title={`Add Subject to ${activeSem}`}
            >
                <form onSubmit={handleAddSubject} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Subject Name</label>
                        <input name="name" type="text" required placeholder="e.g. Advanced Algorithms" className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Subject Code</label>
                            <input name="code" type="text" required placeholder="e.g. CS401" className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Credits</label>
                            <input name="credits" type="number" required defaultValue={3} min={1} max={10} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Subject Type</label>
                        <div className="mt-2 flex gap-4">
                            <label className="flex items-center gap-2">
                                <input type="radio" name="type" value="Core" defaultChecked className="text-indigo-600 focus:ring-indigo-500" />
                                <span className="text-sm text-gray-700">Core</span>
                            </label>
                            <label className="flex items-center gap-2">
                                <input type="radio" name="type" value="Elective" className="text-indigo-600 focus:ring-indigo-500" />
                                <span className="text-sm text-gray-700">Elective</span>
                            </label>
                            <label className="flex items-center gap-2">
                                <input type="radio" name="type" value="Lab" className="text-indigo-600 focus:ring-indigo-500" />
                                <span className="text-sm text-gray-700">Lab</span>
                            </label>
                        </div>
                    </div>
                    <div className="flex justify-end pt-4 gap-3">
                        <button type="button" onClick={() => setIsSubjectModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm">Add Subject</button>
                    </div>
                </form>
            </Modal>

            {/* Course Modal */}
            <Modal
                isOpen={isCourseModalOpen}
                onClose={() => setIsCourseModalOpen(false)}
                title="Add New Course"
            >
                <form onSubmit={handleAddCourse} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Select Department</label>
                        <select
                            name="deptId"
                            required
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white"
                        >
                            {departments.map((dept) => (
                                <option key={dept.id || dept._id} value={dept.id || dept._id}>
                                    {dept.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Course Name</label>
                        <input
                            name="courseName"
                            type="text"
                            required
                            placeholder="e.g. B.Tech CS"
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Number of Semesters</label>
                        <input
                            name="semesters"
                            type="number"
                            required
                            defaultValue={8}
                            min={1}
                            max={12}
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                        />
                    </div>
                    <div className="flex justify-end pt-4 gap-3">
                        <button
                            type="button"
                            onClick={() => setIsCourseModalOpen(false)}
                            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm font-medium"
                        >
                            Create Course
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default CourseManagement;
