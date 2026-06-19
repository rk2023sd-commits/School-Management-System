import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Filter,
    Download,
    CreditCard,
    ChevronDown,
    CheckCircle2,
    AlertCircle,
    DollarSign,
    Printer,
    History,
    X,
    MoreVertical,
    ArrowUpRight,
    User,
    Calendar,
    Layers
} from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_FEES = [
    { id: 1, name: 'Sarah Miller', roll: 'CS2024001', semester: 'Sem 4', total: 5000, paid: 3500, due: 1500, status: 'Partial', installments: [{ date: 'Jan 10, 2024', amount: 2000, method: 'Online' }, { date: 'Feb 15, 2024', amount: 1500, method: 'Bank Transfer' }] },
    { id: 2, name: 'James Wilson', roll: 'ME2024102', semester: 'Sem 2', total: 4500, paid: 4500, due: 0, status: 'Paid', installments: [{ date: 'Jan 05, 2024', amount: 4500, method: 'Cash' }] },
    { id: 3, name: 'Emily Chen', roll: 'CS2024045', semester: 'Sem 4', total: 5000, paid: 0, due: 5000, status: 'Pending', installments: [] },
    { id: 4, name: 'Robert Fox', roll: 'EE2024088', semester: 'Sem 6', total: 5200, paid: 2600, due: 2600, status: 'Partial', installments: [{ date: 'Jan 20, 2024', amount: 2600, method: 'Card' }] },
    { id: 5, name: 'Jessica Jung', roll: 'MBA202401', semester: 'Sem 1', total: 8000, paid: 8000, due: 0, status: 'Paid', installments: [{ date: 'Dec 15, 2023', amount: 8000, method: 'Online' }] },
];

const FeeCollection = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterDept, setFilterDept] = useState('All');
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [showCollectModal, setShowCollectModal] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleCollect = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setShowCollectModal(false);
            toast.success(`Payment of $${selectedStudent?.due} authorized for ${selectedStudent?.name}`, {
                icon: '💳',
                style: { borderRadius: '15px', background: '#1e293b', color: '#fff' }
            });
            setSelectedStudent(null);
        }, 1500);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Paid': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'Partial': return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'Pending': return 'bg-rose-50 text-rose-600 border-rose-100';
            default: return 'bg-gray-50 text-gray-500';
        }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-16">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-blue-600 rounded-[1.5rem] shadow-xl shadow-blue-100">
                        <DollarSign className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase italic underline decoration-blue-500 decoration-4 underline-offset-8">Fee Intelligence</h1>
                        <p className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-[0.2em] leading-none">Global Revenue Collection & Status Audit</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-600 hover:text-blue-600 transition-all shadow-sm">
                        <Download className="w-4 h-4" /> Export Bulk Report
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl">
                        <Printer className="w-4 h-4" /> Print Defaulters List
                    </button>
                </div>
            </div>

            {/* Premium Filter Bar */}
            <div className="bg-white p-6 rounded-[2.5rem] shadow-soft border border-gray-100 flex flex-wrap items-center gap-6">
                <div className="flex-1 relative min-w-[300px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Identify student by name or roll number..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-50 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                    />
                </div>
                <div className="flex gap-4">
                    {['Department', 'Course', 'Semester', 'Status'].map((filter) => (
                        <div key={filter} className="relative group">
                            <button className="flex items-center gap-3 px-6 py-4 bg-gray-50 border border-gray-50 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-blue-600 transition-all">
                                {filter} <ChevronDown className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
                <button className="p-4 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all">
                    <Filter className="w-5 h-5" />
                </button>
            </div>

            {/* Student Fee Table */}
            <div className="bg-white rounded-[3rem] shadow-soft border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-50 bg-gray-50/30 flex items-center justify-between">
                    <h2 className="text-xl font-black text-gray-900 tracking-tight uppercase italic">Registry Snapshot</h2>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-500" />
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Paid</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-blue-500" />
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Partial</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-rose-500" />
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Pending</span>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Student Information</th>
                                <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Fee Progress</th>
                                <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Financials</th>
                                <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Action Hub</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {MOCK_FEES.map((student) => (
                                <motion.tr
                                    key={student.id}
                                    layoutId={`student-${student.id}`}
                                    className="group hover:bg-blue-50/30 transition-all cursor-pointer"
                                    onClick={() => setSelectedStudent(student)}
                                >
                                    <td className="py-8 px-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                                                <User className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-gray-900 tracking-tight uppercase group-hover:text-blue-600 transition-colors italic">{student.name}</p>
                                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{student.roll} • {student.semester}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-8 px-8 min-w-[200px]">
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-end">
                                                <span className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border ${getStatusColor(student.status)}`}>
                                                    {student.status}
                                                </span>
                                                <span className="text-[10px] font-black tracking-tight">{Math.round((student.paid / student.total) * 100)}%</span>
                                            </div>
                                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${(student.paid / student.total) * 100}%` }}
                                                    transition={{ duration: 1, delay: 0.2 }}
                                                    className={`h-full rounded-full ${student.status === 'Paid' ? 'bg-emerald-500' : student.status === 'Partial' ? 'bg-blue-500' : 'bg-rose-500'}`}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-8 px-8">
                                        <div>
                                            <p className="text-sm font-black text-gray-900 tracking-tight">$ {student.total.toLocaleString()}</p>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 italic">
                                                Paid: <span className="text-emerald-500">${student.paid}</span> • Due: <span className="text-rose-500">${student.due}</span>
                                            </p>
                                        </div>
                                    </td>
                                    <td className="py-8 px-8">
                                        <div className="flex items-center gap-3">
                                            {student.due > 0 ? (
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); setSelectedStudent(student); setShowCollectModal(true); }}
                                                    className="px-6 py-2.5 bg-gray-900 text-white rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl active:scale-95"
                                                >
                                                    Collect Fee
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); toast.success('Receipt downloading...'); }}
                                                    className="px-6 py-2.5 bg-white border border-gray-200 text-gray-400 hover:text-emerald-600 hover:border-emerald-100 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all shadow-sm"
                                                >
                                                    Receipt
                                                </button>
                                            )}
                                            <button className="p-3 bg-gray-50 text-gray-300 hover:text-blue-600 rounded-xl transition-all">
                                                <MoreVertical className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Collection Modal */}
            <AnimatePresence>
                {showCollectModal && selectedStudent && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowCollectModal(false)}
                            className="absolute inset-0 bg-gray-900/60 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-xl bg-white rounded-[3rem] shadow-2xl z-[201] p-8 md:p-10 max-h-[95vh] overflow-y-auto custom-scrollbar"
                        >
                            <div className="absolute top-0 left-0 w-full h-2 bg-blue-600" />
                            <div className="flex justify-between items-start mb-8">
                                <div className="p-4 rounded-2xl bg-blue-50 text-blue-600">
                                    <CreditCard className="w-7 h-7" />
                                </div>
                                <button onClick={() => setShowCollectModal(false)} className="p-2 text-gray-300 hover:text-gray-900">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="space-y-6 mb-10">
                                <div>
                                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Authorized Collection</span>
                                    <h2 className="text-2xl font-black text-gray-900 tracking-tight mt-1 uppercase italic">{selectedStudent.name}</h2>
                                    <p className="text-[10px] font-black text-gray-400 mt-1 uppercase tracking-widest">ROLL NO: {selectedStudent.roll} • {selectedStudent.semester}</p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100">
                                        <p className="text-[8px] font-black text-gray-400 uppercase tracking-[0.25em] mb-2 text-center">Outstanding Due</p>
                                        <p className="text-2xl font-black text-rose-500 text-center tracking-tighter">$ {selectedStudent.due.toLocaleString()}</p>
                                    </div>
                                    <div className="p-6 bg-blue-600 rounded-[2rem] shadow-xl shadow-blue-100">
                                        <p className="text-[8px] font-black text-white/60 uppercase tracking-[0.25em] mb-2 text-center">Collection Mode</p>
                                        <div className="flex items-center justify-center gap-2 text-white font-black text-sm uppercase italic">
                                            Online Audit <ChevronDown className="w-4 h-4" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic ml-1 flex items-center gap-2">
                                        <History className="w-3 h-3" /> Recent Installments
                                    </h4>
                                    <div className="space-y-2">
                                        {selectedStudent.installments.map((inst, i) => (
                                            <div key={i} className="flex justify-between items-center p-4 bg-gray-50/50 border border-gray-100 rounded-2xl group hover:bg-white transition-all">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-emerald-500 shadow-sm border border-emerald-50">
                                                        <CheckCircle2 className="w-4 h-4" />
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-black text-gray-900 uppercase italic leading-none">{inst.method}</p>
                                                        <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-1">{inst.date}</p>
                                                    </div>
                                                </div>
                                                <span className="text-xs font-black text-gray-900">$ {inst.amount}</span>
                                            </div>
                                        ))}
                                        {selectedStudent.installments.length === 0 && (
                                            <div className="text-center py-6 border-2 border-dashed border-gray-100 rounded-3xl">
                                                <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">No previous audit entries found</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => setShowCollectModal(false)}
                                    className="flex-1 py-5 bg-white border border-gray-200 text-gray-400 hover:text-gray-900 rounded-[2rem] font-black text-xs uppercase tracking-widest transition-all"
                                >
                                    Abort
                                </button>
                                <button
                                    onClick={handleCollect}
                                    disabled={isProcessing}
                                    className="flex-1 py-5 bg-blue-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 active:scale-95"
                                >
                                    {isProcessing ? <Layers className="w-4 h-4 animate-spin text-white" /> : <DollarSign className="w-4 h-4" />}
                                    {isProcessing ? 'Auditing...' : 'Authorize Collect'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default FeeCollection;
