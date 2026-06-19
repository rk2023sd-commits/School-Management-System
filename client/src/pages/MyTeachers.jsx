import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users,
    Star,
    TrendingUp,
    Calendar,
    BookOpen,
    ClipboardList,
    MoreVertical,
    ChevronDown,
    ChevronUp,
    ExternalLink,
    CheckCircle2,
    XCircle,
    Mail,
    Phone,
    MapPin,
    ArrowRight,
    Search,
    Filter,
    Award
} from 'lucide-react';
import toast from 'react-hot-toast';

const FACULTY_DATA = [
    {
        id: 1,
        name: 'Dr. Sarah Miller',
        designation: 'Senior Professor',
        subjects: ['Machine Learning', 'Artificial Intelligence'],
        classes: ['CS-4A', 'CS-6B'],
        attendanceHandling: 98,
        performance: {
            avgResult: 84,
            feedbackRating: 4.8,
            assignmentCompletion: 92
        },
        contact: {
            email: 'sarah.miller@college.edu',
            phone: '+1 (555) 123-4567',
            office: 'Block A, Room 402'
        }
    },
    {
        id: 2,
        name: 'Prof. James Wilson',
        designation: 'Assistant Professor',
        subjects: ['Data Structures', 'Algorithms'],
        classes: ['CS-2A', 'CS-2B'],
        attendanceHandling: 95,
        performance: {
            avgResult: 76,
            feedbackRating: 4.2,
            assignmentCompletion: 88
        },
        contact: {
            email: 'james.wilson@college.edu',
            phone: '+1 (555) 234-5678',
            office: 'Block B, Room 201'
        }
    },
    {
        id: 3,
        name: 'Dr. Emily Chen',
        designation: 'Associate Professor',
        subjects: ['Database Systems', 'Cloud Computing'],
        classes: ['CS-5A', 'M.Tech-1'],
        attendanceHandling: 99,
        performance: {
            avgResult: 89,
            feedbackRating: 4.9,
            assignmentCompletion: 96
        },
        contact: {
            email: 'emily.chen@college.edu',
            phone: '+1 (555) 345-6789',
            office: 'Block A, Room 505'
        }
    }
];

const RatingStars = ({ rating }) => {
    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <motion.div
                    key={star}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: star * 0.1 }}
                >
                    <Star
                        className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`}
                    />
                </motion.div>
            ))}
            <span className="text-xs font-black text-gray-500 ml-1">{rating}</span>
        </div>
    );
};

const MyTeachers = () => {
    const [expandedId, setExpandedId] = useState(null);
    const [selectedFaculty, setSelectedFaculty] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const handleAction = (action, name) => {
        toast.success(`${action} for ${name}`, {
            style: { borderRadius: '15px', background: '#111827', color: '#fff' }
        });
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-12">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-indigo-600 rounded-[1.5rem] shadow-xl shadow-indigo-100">
                        <Users className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Department Faculty</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Resource Management & Oversight</p>
                    </div>
                </div>

                <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-soft border border-gray-100">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search faculty..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-50 rounded-xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 w-64"
                        />
                    </div>
                    <button className="p-2.5 bg-gray-50 text-gray-400 rounded-xl hover:text-indigo-600 transition-colors">
                        <Filter className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Faculty Table */}
            <div className="bg-white rounded-[2.5rem] shadow-soft border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Faculty Details</th>
                                <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Workload</th>
                                <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Attendance %</th>
                                <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Performance</th>
                                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {FACULTY_DATA.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase())).map((faculty) => (
                                <React.Fragment key={faculty.id}>
                                    <tr className={`group hover:bg-gray-50/50 transition-all cursor-pointer ${expandedId === faculty.id ? 'bg-indigo-50/30' : ''}`}>
                                        <td className="px-8 py-6" onClick={() => setSelectedFaculty(faculty)}>
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-sm border border-indigo-100 group-hover:scale-110 transition-transform">
                                                    {faculty.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-black text-gray-900 group-hover:text-indigo-600 transition-colors">{faculty.name}</h4>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">{faculty.designation}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <div className="space-y-1">
                                                <p className="text-xs font-bold text-gray-600">Subjects: {faculty.subjects.length}</p>
                                                <div className="flex gap-1 flex-wrap">
                                                    {faculty.classes.map(cls => (
                                                        <span key={cls} className="text-[9px] font-black bg-gray-100 text-gray-500 px-2 py-0.5 rounded uppercase">{cls}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6 text-center">
                                            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full border border-emerald-100">
                                                <CheckCircle2 className="w-3.5 h-3.5" />
                                                <span className="text-xs font-black">{faculty.attendanceHandling}%</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6" onClick={() => toggleExpand(faculty.id)}>
                                            <div className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 transition-colors">
                                                <TrendingUp className="w-4 h-4" />
                                                <span className="text-xs font-black uppercase tracking-widest underline underline-offset-4 decoration-2">Details</span>
                                                {expandedId === faculty.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleAction('Leave Approval', faculty.name)}
                                                    className="p-2.5 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-emerald-500 hover:border-emerald-100 hover:bg-emerald-50 transition-all shadow-sm"
                                                    title="Approve Leave"
                                                >
                                                    <Calendar className="w-4 h-4" />
                                                </button>
                                                <button
                                                    className="p-2.5 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-indigo-600 hover:border-indigo-100 hover:bg-indigo-50 transition-all shadow-sm"
                                                    title="More Actions"
                                                >
                                                    <MoreVertical className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>

                                    {/* Expandable Performance Panel */}
                                    <AnimatePresence>
                                        {expandedId === faculty.id && (
                                            <motion.tr
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="bg-gray-50/50"
                                            >
                                                <td colSpan="5" className="px-8 py-8 border-t border-gray-100">
                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                                        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col justify-between">
                                                            <div>
                                                                <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Avg Student Result</h5>
                                                                <div className="text-3xl font-black text-gray-900">{faculty.performance.avgResult}%</div>
                                                            </div>
                                                            <div className="h-1.5 bg-gray-50 rounded-full mt-4 overflow-hidden">
                                                                <motion.div
                                                                    initial={{ width: 0 }}
                                                                    animate={{ width: `${faculty.performance.avgResult}%` }}
                                                                    className="h-full bg-indigo-500 rounded-full"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col justify-between">
                                                            <div>
                                                                <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Student Feedback</h5>
                                                                <div className="flex flex-col gap-2">
                                                                    <div className="text-3xl font-black text-gray-900">{faculty.performance.feedbackRating}</div>
                                                                    <RatingStars rating={faculty.performance.feedbackRating} />
                                                                </div>
                                                            </div>
                                                            <p className="text-[10px] font-bold text-emerald-600 mt-4 uppercase tracking-widest flex items-center gap-1">
                                                                <TrendingUp className="w-3 h-3" /> Top 10% in Dept
                                                            </p>
                                                        </div>
                                                        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col justify-between text-center relative overflow-hidden group/btn">
                                                            <div className="absolute inset-0 bg-indigo-600 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
                                                            <div className="relative z-10 transition-colors group-hover/btn:text-white">
                                                                <h5 className="text-[10px] font-black text-gray-400 group-hover/btn:text-indigo-200 uppercase tracking-widest mb-4">Actions Center</h5>
                                                                <div className="space-y-3">
                                                                    <button
                                                                        onClick={() => handleAction('Subject Reassignment', faculty.name)}
                                                                        className="w-full py-2 bg-indigo-50 text-indigo-600 group-hover/btn:bg-white/10 group-hover/btn:text-white rounded-xl text-[10px] font-black uppercase tracking-widest border border-indigo-100 group-hover/btn:border-white/20 transition-all"
                                                                    >
                                                                        Reassign Subjects
                                                                    </button>
                                                                    <button className="w-full py-2 bg-gray-50 text-gray-600 group-hover/btn:bg-white/20 group-hover/btn:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                                                                        Detailed Report
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        )}
                                    </AnimatePresence>
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Profile Side Drawer */}
            <AnimatePresence>
                {selectedFaculty && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedFaculty(null)}
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 border-l border-gray-100 p-8 overflow-y-auto"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-black text-gray-900 tracking-tight">Faculty Profile</h3>
                                <button
                                    onClick={() => setSelectedFaculty(null)}
                                    className="p-2 text-gray-400 hover:text-gray-900 transition-colors"
                                >
                                    <XCircle className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="space-y-8">
                                <div className="text-center space-y-4">
                                    <div className="w-32 h-32 rounded-[2.5rem] bg-indigo-600 text-white flex items-center justify-center text-4xl font-black mx-auto shadow-2xl shadow-indigo-100">
                                        {selectedFaculty.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">{selectedFaculty.name}</h2>
                                        <p className="text-xs font-black text-indigo-600 uppercase tracking-widest mt-1 bg-indigo-50 px-4 py-1.5 rounded-full inline-block">
                                            {selectedFaculty.designation}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4 pt-8 border-t border-gray-50">
                                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Contact Intelligence</h4>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4 group cursor-pointer">
                                            <div className="p-3 bg-gray-50 rounded-2xl group-hover:bg-indigo-50 transition-colors">
                                                <Mail className="w-4 h-4 text-gray-400 group-hover:text-indigo-600" />
                                            </div>
                                            <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900 truncate">{selectedFaculty.contact.email}</span>
                                        </div>
                                        <div className="flex items-center gap-4 group cursor-pointer">
                                            <div className="p-3 bg-gray-50 rounded-2xl group-hover:bg-indigo-50 transition-colors">
                                                <Phone className="w-4 h-4 text-gray-400 group-hover:text-indigo-600" />
                                            </div>
                                            <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900">{selectedFaculty.contact.phone}</span>
                                        </div>
                                        <div className="flex items-center gap-4 group cursor-pointer">
                                            <div className="p-3 bg-gray-50 rounded-2xl group-hover:bg-indigo-50 transition-colors">
                                                <MapPin className="w-4 h-4 text-gray-400 group-hover:text-indigo-600" />
                                            </div>
                                            <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900">{selectedFaculty.contact.office}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 pt-8 border-t border-gray-50">
                                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Academic Load</h4>
                                    <div className="space-y-3">
                                        {selectedFaculty.subjects.map((sub, i) => (
                                            <div key={i} className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-soft transition-all cursor-pointer">
                                                <BookOpen className="w-4 h-4 text-indigo-500" />
                                                <span className="text-xs font-black text-gray-700">{sub}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <button className="w-full py-4 bg-gray-900 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-xl flex items-center justify-center gap-3 hover:translate-y-[-4px] transition-all">
                                    View Full Career Profile <ExternalLink className="w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Quick Summary Footer */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                {[
                    { label: 'Total Faculty', value: FACULTY_DATA.length, icon: Users, color: 'indigo' },
                    { label: 'Dept PhD Holding', value: '75%', icon: Award, color: 'emerald' },
                    { label: 'Avg Feedback', value: '4.6/5', icon: Star, color: 'orange' },
                ].map((stat, i) => (
                    <div key={i} className="flex items-center gap-5 p-8 bg-white rounded-[2.5rem] shadow-soft border border-gray-100">
                        <div className={`p-4 bg-${stat.color}-50 rounded-2xl`}>
                            <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                            <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyTeachers;
