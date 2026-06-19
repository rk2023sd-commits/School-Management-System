import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FileCheck,
    FileText,
    Clock,
    Filter,
    Download,
    CheckCircle2,
    XCircle,
    AlertCircle,
    ChevronRight,
    History,
    FilePieChart,
    DollarSign,
    Users,
    BookOpen,
    Search,
    ArrowRight,
    Loader2,
    X,
    Calendar,
    MoreVertical
} from 'lucide-react';
import toast from 'react-hot-toast';

const PENDING_APPROVALS = [
    { id: 1, type: 'Curriculum', title: 'New Web3 Syllabus - CS Dept', requestedBy: 'Dr. Sarah Miller', date: '2h ago', priority: 'High', description: 'Proposed addition of Blockchain and DApps in Semester 6.' },
    { id: 2, type: 'Budget', title: 'Lab Equipment Upgrade - ME Dept', requestedBy: 'Prof. James Wilson', date: '5h ago', priority: 'Critical', description: 'Request for $15,000 for 3D Printing and CNC machines.' },
    { id: 3, type: 'Recruitment', title: 'Assistant Professor - Math', requestedBy: 'HR Dept', date: 'Yesterday', priority: 'Medium', description: 'Interview panel cleared candidate: Dr. Robert Fox.' },
    { id: 4, type: 'Results', title: 'Sem 4 Final Results - All Depts', requestedBy: 'Exam Cell', date: '1d ago', priority: 'High', description: 'Final moderation completed. Ready for public release.' },
];

const APPROVAL_HISTORY = [
    { id: 101, action: 'Approved', type: 'Budget', title: 'Annual Fest Sponsorship', user: 'Director', time: 'Feb 28, 10:30 AM' },
    { id: 102, action: 'Rejected', type: 'Curriculum', title: 'AI Ethics Short Course', user: 'Director', time: 'Feb 27, 02:15 PM' },
    { id: 103, action: 'Approved', type: 'Recruitment', title: 'Lab Technician - Physics', user: 'Director', time: 'Feb 26, 11:00 AM' },
];

const REPORT_TYPES = [
    { id: 'academic', name: 'Academic Audit', icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { id: 'financial', name: 'Financial Ledger', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 'comparison', name: 'Dept Comparison', icon: FilePieChart, color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: 'staff', name: 'Staff Performance', icon: Users, color: 'text-rose-600', bg: 'bg-rose-50' },
];

const DirectorReportsApprovals = () => {
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [selectedApproval, setSelectedApproval] = useState(null);
    const [activeTab, setActiveTab] = useState('approvals'); // approvals or reports

    const handleApproval = (id, action) => {
        toast.success(`${action === 'approve' ? 'Approved' : 'Rejected'} successfully!`, {
            style: { borderRadius: '15px', background: '#111827', color: '#fff' }
        });
        setSelectedApproval(null);
    };

    const handleExport = (format) => {
        setIsExporting(true);
        setTimeout(() => {
            setIsExporting(false);
            toast.success(`Report exported as ${format}`, { icon: '📊' });
        }, 2000);
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-16">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-gray-900 rounded-[1.5rem] shadow-xl shadow-gray-200">
                        <FileCheck className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase italic">Governance & Audits</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest leading-none">Authorization Hub & Intelligence Exports</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="bg-white p-1 rounded-2xl shadow-soft border border-gray-100 flex">
                        <button
                            onClick={() => setActiveTab('approvals')}
                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'approvals' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            Approvals {PENDING_APPROVALS.length > 0 && <span className="ml-2 bg-rose-500 text-white px-2 py-0.5 rounded-full text-[8px]">{PENDING_APPROVALS.length}</span>}
                        </button>
                        <button
                            onClick={() => setActiveTab('reports')}
                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'reports' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            Reports
                        </button>
                    </div>
                    <button
                        onClick={() => setIsFilterOpen(true)}
                        className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-indigo-600 transition-all shadow-sm"
                    >
                        <Filter className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'approvals' ? (
                    <motion.div
                        key="approvals"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                    >
                        {/* Pending Approvals List (Left) */}
                        <div className="lg:col-span-8 space-y-6">
                            <div className="flex items-center justify-between px-4">
                                <h2 className="text-xl font-black text-gray-900 tracking-tight uppercase">Decision Queue</h2>
                                <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline">Approve All</button>
                            </div>

                            <div className="space-y-4">
                                {PENDING_APPROVALS.map((approval) => (
                                    <motion.div
                                        key={approval.id}
                                        layoutId={`approval-${approval.id}`}
                                        className="bg-white p-8 rounded-[2.5rem] shadow-soft border border-gray-100 group hover:shadow-card hover:border-indigo-100 transition-all cursor-pointer"
                                        onClick={() => setSelectedApproval(approval)}
                                    >
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-3">
                                                    <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${approval.priority === 'Critical' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                                                            approval.priority === 'High' ? 'bg-orange-50 text-orange-600 border border-orange-100' :
                                                                'bg-indigo-50 text-indigo-600 border border-indigo-100'
                                                        }`}>
                                                        {approval.priority} Priority
                                                    </span>
                                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{approval.type} • {approval.date}</span>
                                                </div>
                                                <h3 className="text-xl font-black text-gray-900 tracking-tight group-hover:text-indigo-600 transition-colors uppercase italic">{approval.title}</h3>
                                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none flex items-center gap-2">
                                                    Requested by <span className="text-gray-900">{approval.requestedBy}</span>
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <button className="p-4 bg-gray-50 text-gray-400 hover:text-rose-500 rounded-2xl transition-all border border-transparent hover:border-rose-100">
                                                    <XCircle className="w-6 h-6" />
                                                </button>
                                                <button className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl">
                                                    Authorize
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Audit Timeline (Right) */}
                        <div className="lg:col-span-4 space-y-8">
                            <div className="bg-gray-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden h-full">
                                <div className="absolute top-0 right-0 p-8 opacity-10">
                                    <History className="w-24 h-24" />
                                </div>
                                <div className="relative z-10">
                                    <h2 className="text-2xl font-black tracking-tight mb-8 flex items-center gap-3 italic uppercase">
                                        <Clock className="w-6 h-6 text-indigo-400" /> Audit Trail
                                    </h2>

                                    <div className="space-y-8 relative">
                                        <div className="absolute left-4 top-2 bottom-2 w-px bg-white/10" />
                                        {APPROVAL_HISTORY.map((item) => (
                                            <div key={item.id} className="relative pl-12">
                                                <div className={`absolute left-2.5 -translate-x-1/2 top-1.5 w-3 h-3 rounded-full border-2 border-gray-900 ${item.action === 'Approved' ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]' : 'bg-rose-400'}`} />
                                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">{item.time}</p>
                                                <h4 className="text-sm font-black text-white hover:text-indigo-400 transition-colors cursor-pointer uppercase tracking-tight">{item.title}</h4>
                                                <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">
                                                    {item.action} by <span className="text-indigo-400">{item.user}</span>
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                    <button className="w-full mt-12 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all text-gray-400 flex items-center justify-center gap-2">
                                        Open Full Registry <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="reports"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                    >
                        {REPORT_TYPES.map((rpt) => (
                            <motion.div
                                key={rpt.id}
                                whileHover={{ y: -10 }}
                                className="bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100 flex flex-col items-center text-center group cursor-pointer hover:shadow-card hover:border-indigo-100 transition-all"
                            >
                                <div className={`p-6 rounded-[2rem] ${rpt.bg} mb-8 group-hover:scale-110 transition-all`}>
                                    <rpt.icon className={`w-10 h-10 ${rpt.color}`} />
                                </div>
                                <h3 className="text-xl font-black text-gray-900 tracking-tight uppercase italic mb-2">{rpt.name}</h3>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed mb-10">Cross-institutional audit generated in real-time</p>

                                <div className="mt-auto flex gap-3 w-full">
                                    <button
                                        onClick={() => handleExport('PDF')}
                                        className="flex-1 py-4 bg-gray-50 text-rose-500 rounded-2xl font-black text-[9px] uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                                    >
                                        PDF
                                    </button>
                                    <button
                                        onClick={() => handleExport('Excel')}
                                        className="flex-1 py-4 bg-gray-50 text-emerald-600 rounded-2xl font-black text-[9px] uppercase tracking-widest hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                                    >
                                        EXCEL
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Filter Sidebar */}
            <AnimatePresence>
                {isFilterOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsFilterOpen(false)}
                            className="fixed inset-0 bg-black/40 backdrop-blur-md z-[100]"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl p-10 flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-12">
                                <h2 className="text-2xl font-black text-gray-900 tracking-tight uppercase italic">Audits Config</h2>
                                <button onClick={() => setIsFilterOpen(false)} className="p-3 bg-gray-50 text-gray-400 rounded-2xl hover:text-gray-900 transition-colors">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="flex-1 space-y-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Academic Year</label>
                                    <select className="w-full p-4 bg-gray-50 border border-gray-50 rounded-2xl font-bold text-sm text-gray-700 focus:outline-none focus:ring-4 focus:ring-indigo-100">
                                        <option>2023-24</option>
                                        <option>2024-25</option>
                                    </select>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Priority filter</label>
                                    <div className="flex flex-wrap gap-2">
                                        {['Critical', 'High', 'Medium', 'Low'].map(p => (
                                            <button key={p} className="px-5 py-2.5 bg-gray-50 border border-gray-50 rounded-xl text-[9px] font-black uppercase tracking-widest text-gray-500 hover:bg-white hover:border-indigo-100 transition-all">
                                                {p}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Institutional scope</label>
                                    <div className="space-y-3">
                                        {['All Departments', 'Computer Science', 'Management', 'Engineering'].map(d => (
                                            <div key={d} className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-50 cursor-pointer hover:border-indigo-100 transition-all">
                                                <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                                                <span className="text-sm font-bold text-gray-700">{d}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsFilterOpen(false)}
                                className="w-full py-5 bg-gray-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl hover:translate-y-[-4px] transition-all"
                            >
                                Apply Framework
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Approval Modal */}
            <AnimatePresence>
                {selectedApproval && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedApproval(null)}
                            className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[200]"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl bg-white rounded-[3rem] shadow-2xl z-[201] p-10 overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600" />
                            <div className="flex justify-between items-start mb-8">
                                <div className={`p-4 rounded-2xl bg-indigo-50 text-indigo-600`}>
                                    <FileCheck className="w-7 h-7" />
                                </div>
                                <button onClick={() => setSelectedApproval(null)} className="p-2 text-gray-300 hover:text-gray-900">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="space-y-6 mb-10">
                                <div>
                                    <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{selectedApproval.type} APPROVAL</span>
                                    <h2 className="text-2xl font-black text-gray-900 tracking-tight mt-1 uppercase italic">{selectedApproval.title}</h2>
                                    <p className="text-[10px] font-black text-gray-400 mt-1 uppercase tracking-widest leading-none">Status: Pending Authorization</p>
                                </div>

                                <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100">
                                    <p className="text-sm font-bold text-gray-600 uppercase tracking-tight leading-relaxed">
                                        {selectedApproval.description}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
                                        <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Originator</p>
                                        <p className="text-xs font-black text-gray-900">{selectedApproval.requestedBy}</p>
                                    </div>
                                    <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
                                        <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Log Time</p>
                                        <p className="text-xs font-black text-gray-900">{selectedApproval.date}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => handleApproval(selectedApproval.id, 'reject')}
                                    className="flex-1 py-5 bg-white border border-gray-200 text-gray-400 hover:text-rose-500 hover:bg-rose-50 hover:border-rose-100 rounded-[2rem] font-black text-xs uppercase tracking-widest transition-all"
                                >
                                    Decline Request
                                </button>
                                <button
                                    onClick={() => handleApproval(selectedApproval.id, 'approve')}
                                    className="flex-1 py-5 bg-indigo-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                                >
                                    Authorize Entry
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

        </div>
    );
};

export default DirectorReportsApprovals;
