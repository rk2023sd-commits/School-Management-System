import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BookOpen,
    Layers,
    ChevronRight,
    Users,
    Award,
    Plus,
    ArrowRight,
    ArrowLeft,
    CheckCircle2,
    AlertCircle,
    Save,
    History,
    RefreshCw,
    GripVertical,
    Edit3,
    BookMarked
} from 'lucide-react';
import toast from 'react-hot-toast';

const CURRICULUM_DATA = {
    'B.Tech': {
        'Sem 4': [
            { id: 101, name: 'Machine Learning', credits: 4, faculty: 'Dr. Sarah Miller', code: 'CS401' },
            { id: 102, name: 'Database Systems', credits: 3, faculty: 'Dr. Emily Chen', code: 'CS402' },
            { id: 103, name: 'Operating Systems', credits: 4, faculty: 'Prof. James Wilson', code: 'CS403' },
            { id: 104, name: 'Software Engineering', credits: 3, faculty: 'Pending Allocation', code: 'CS404' },
        ],
        'Sem 6': [
            { id: 201, name: 'Cloud Computing', credits: 4, faculty: 'Dr. Emily Chen', code: 'CS601' },
            { id: 202, name: 'Cyber Security', credits: 3, faculty: 'Prof. Alan Turing', code: 'CS602' },
        ]
    },
    'M.Tech': {
        'Sem 2': [
            { id: 301, name: 'Advanced Algorithms', credits: 4, faculty: 'Dr. Sarah Miller', code: 'MCS201' },
            { id: 302, name: 'Research Methodology', credits: 2, faculty: 'Dr. John Doe', code: 'MCS202' },
        ]
    }
};

const PENDING_UPDATES = [
    { id: 1, type: 'Subject Addition', detail: 'Introduction to Web3 (Elective) for Sem 6', requester: 'Prof. James Wilson', date: '2h ago' },
    { id: 2, type: 'Credit Change', detail: 'Increase Database Systems credits from 3 to 4', requester: 'Dr. Emily Chen', date: '5h ago' },
];

const CurriculumManagement = () => {
    const [selectedCourse, setSelectedCourse] = useState('B.Tech');
    const [selectedSem, setSelectedSem] = useState('Sem 4');
    const [isApproving, setIsApproving] = useState(false);
    const [viewMode, setViewMode] = useState('hierarchy'); // hierarchy or updates

    const handleApprove = (id) => {
        setIsApproving(true);
        setTimeout(() => {
            setIsApproving(false);
            toast.success("Curriculum change approved & synchronized!", {
                icon: '📚',
                style: { borderRadius: '15px', background: '#111827', color: '#fff' }
            });
        }, 1500);
    };

    const subjects = CURRICULUM_DATA[selectedCourse]?.[selectedSem] || [];

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-12">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-indigo-600 rounded-[1.5rem] shadow-xl shadow-indigo-100">
                        <BookMarked className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Curriculum Design</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Academic Framework & Allocation</p>
                    </div>
                </div>

                <div className="flex bg-white p-1.5 rounded-2xl shadow-soft border border-gray-100">
                    <button
                        onClick={() => setViewMode('hierarchy')}
                        className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'hierarchy' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        Framework
                    </button>
                    <button
                        onClick={() => setViewMode('updates')}
                        className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${viewMode === 'updates' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        Updates <span className="bg-red-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-[8px]">{PENDING_UPDATES.length}</span>
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {viewMode === 'hierarchy' ? (
                    <motion.div
                        key="hierarchy"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                    >
                        {/* Hierarchy Navigation (Left) */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-white p-8 rounded-[2.5rem] shadow-soft border border-gray-100">
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                                    <Layers className="w-4 h-4 text-indigo-500" /> Academic Structure
                                </h3>

                                {/* Courses */}
                                <div className="space-y-4">
                                    {Object.keys(CURRICULUM_DATA).map(course => (
                                        <div key={course} className="space-y-3">
                                            <button
                                                onClick={() => setSelectedCourse(course)}
                                                className={`w-full flex items-center justify-between p-4 rounded-2xl font-black text-sm transition-all ${selectedCourse === course ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 'text-gray-600 hover:bg-gray-50'}`}
                                            >
                                                {course}
                                                {selectedCourse === course ? <ChevronRight className="w-4 h-4" /> : null}
                                            </button>

                                            {/* Semesters (Conditional) */}
                                            {selectedCourse === course && (
                                                <div className="pl-6 space-y-2">
                                                    {Object.keys(CURRICULUM_DATA[course]).map(sem => (
                                                        <button
                                                            key={sem}
                                                            onClick={() => setSelectedSem(sem)}
                                                            className={`w-full text-left px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${selectedSem === sem ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'text-gray-400 hover:text-indigo-600'}`}
                                                        >
                                                            {sem}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gray-900 p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-6 opacity-10">
                                    <History className="w-16 h-16" />
                                </div>
                                <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2">Change Registry</h4>
                                <p className="text-xs text-gray-400 leading-relaxed font-bold">All modifications to the curriculum are logged for accreditation compliance.</p>
                                <button className="mt-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white border-b border-indigo-500 pb-1">
                                    View Version History <ArrowRight className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        {/* Subject Allocation View (Right) */}
                        <div className="lg:col-span-8 space-y-6">
                            <div className="bg-white p-8 rounded-[2.5rem] shadow-soft border border-gray-100">
                                <div className="flex items-center justify-between mb-8">
                                    <div>
                                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">{selectedCourse} - {selectedSem}</h2>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Core & Elective Subject Matrix</p>
                                    </div>
                                    <button className="p-3 bg-gray-50 text-indigo-600 rounded-2xl hover:bg-indigo-50 transition-colors border border-gray-100">
                                        <Plus className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 gap-4">
                                    {subjects.map((sub) => (
                                        <motion.div
                                            key={sub.id}
                                            layout
                                            whileHover={{ x: 10 }}
                                            className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-gray-50/50 rounded-3xl border border-gray-50 hover:bg-white hover:shadow-soft hover:border-gray-100 transition-all"
                                        >
                                            <div className="flex items-center gap-5">
                                                <div className="p-2 bg-white rounded-xl shadow-sm cursor-grab active:cursor-grabbing">
                                                    <GripVertical className="w-4 h-4 text-gray-300" />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-[9px] font-black bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded uppercase">{sub.code}</span>
                                                        <span className="text-[9px] font-black bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded uppercase">{sub.credits} Credits</span>
                                                    </div>
                                                    <h4 className="text-lg font-black text-gray-900 mt-1">{sub.name}</h4>
                                                </div>
                                            </div>

                                            <div className="mt-4 md:mt-0 flex items-center gap-6">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs border ${sub.faculty === 'Pending Allocation' ? 'bg-orange-50 text-orange-600 border-orange-100' : 'bg-white text-gray-500 border-gray-100 shadow-sm'}`}>
                                                        {sub.faculty === 'Pending Allocation' ? '!' : sub.faculty.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <div>
                                                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Faculty Lead</p>
                                                        <p className={`text-xs font-bold ${sub.faculty === 'Pending Allocation' ? 'text-orange-600 italic' : 'text-gray-700'}`}>{sub.faculty}</p>
                                                    </div>
                                                </div>
                                                <button className="p-2.5 text-gray-300 hover:text-indigo-600 transition-colors">
                                                    <Edit3 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="mt-10 pt-8 border-t border-gray-50 flex items-center justify-between">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic flex items-center gap-2">
                                        <AlertCircle className="w-4 h-4 text-orange-400" /> Subject allocation affects timetable generation
                                    </p>
                                    <button className="px-8 py-3 bg-gray-900 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-black transition-all shadow-lg flex items-center gap-2">
                                        <Save className="w-4 h-4" /> Finalize Matrix
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="updates"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="max-w-4xl mx-auto space-y-6"
                    >
                        <div className="bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100">
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight mb-2">Curriculum Update Requests</h2>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-6 mb-8">Faculty-Proposed Academic Modifications</p>

                            <div className="space-y-6">
                                {PENDING_UPDATES.map((update) => (
                                    <div key={update.id} className="p-8 rounded-[2rem] bg-gray-50 border border-gray-50 hover:bg-white hover:border-indigo-100 hover:shadow-card transition-all group">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2.5 bg-indigo-100 text-indigo-600 rounded-xl">
                                                        <RefreshCw className="w-4 h-4" />
                                                    </div>
                                                    <span className="text-[11px] font-black text-indigo-600 uppercase tracking-widest">{update.type}</span>
                                                    <span className="text-[10px] font-bold text-gray-400">{update.date}</span>
                                                </div>
                                                <h3 className="text-xl font-black text-gray-900">{update.detail}</h3>
                                                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                                    <Users className="w-3.5 h-3.5" /> Proposed by <span className="text-indigo-600">{update.requester}</span>
                                                </p>
                                            </div>

                                            <div className="flex gap-2">
                                                <button className="p-4 bg-white border border-gray-100 text-gray-400 hover:text-red-500 rounded-2xl transition-all shadow-sm">
                                                    <ArrowLeft className="w-5 h-5" />
                                                </button>
                                                <button
                                                    onClick={() => handleApprove(update.id)}
                                                    disabled={isApproving}
                                                    className="px-8 py-4 bg-emerald-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 flex items-center gap-3"
                                                >
                                                    {isApproving ? (
                                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                                    ) : <CheckCircle2 className="w-4 h-4" />}
                                                    {isApproving ? 'Synchronizing...' : 'Sync & Approve'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-12 p-8 bg-indigo-50/50 rounded-[2rem] border border-indigo-100/50 text-center">
                                <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest leading-relaxed">
                                    Approved changes will be pushed to student portals during the next synchronization cycle (Global Refresh Triggered on Save)
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CurriculumManagement;
