import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CreditCard,
    Download,
    CheckCircle2,
    AlertCircle,
    ChevronDown,
    History,
    DollarSign,
    FileText,
    ArrowUpRight,
    Search,
    Filter,
    ArrowRight,
    ShieldCheck,
    Lock,
    X,
    Layout
} from 'lucide-react';
import toast from 'react-hot-toast';

const PAYMENT_DATA = {
    summary: {
        totalFees: 12500,
        paid: 8500,
        pending: 4000,
        nextDueDate: '25 Mar 2026',
        completionPercentage: 68
    },
    semesters: [
        { id: 1, name: 'Semester 1', total: 3500, status: 'Paid', date: '12 Aug 2024' },
        { id: 2, name: 'Semester 2', total: 3500, status: 'Paid', date: '15 Jan 2025' },
        { id: 3, name: 'Semester 3', total: 4000, status: 'Partially Paid', date: 'Active' },
        { id: 4, name: 'Semester 4', total: 1500, status: 'Pending', date: 'Upcoming' },
    ],
    history: [
        { id: 'TXN-9021', date: '10 Feb 2026', type: 'Tuition Fee', amount: 2000, method: 'Credit Card', status: 'Success', receipt: true },
        { id: 'TXN-8842', date: '15 Jan 2026', type: 'Lab Fee', amount: 500, method: 'UPI', status: 'Success', receipt: true },
        { id: 'TXN-7731', date: '12 Oct 2025', type: 'Semester 2 installment', amount: 3500, method: 'Bank Transfer', status: 'Success', receipt: true },
        { id: 'TXN-6620', date: '05 Aug 2025', type: 'Registration', amount: 2500, method: 'Debit Card', status: 'Success', receipt: true },
    ]
};

const ParentPayments = () => {
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [expandedTxn, setExpandedTxn] = useState(null);

    const handlePayNow = () => {
        setIsProcessing(true);
        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            setIsPaymentModalOpen(false);
            toast.success("Payment processed successfully!", {
                icon: '💳',
                style: { borderRadius: '15px', background: '#10b981', color: '#fff', fontWeight: 'bold' }
            });
        }, 2000);
    };

    const downloadReceipt = (id) => {
        toast.loading(`Preparing receipt for ${id}...`, { duration: 1500 });
        setTimeout(() => {
            toast.success("Receipt downloaded successfully!");
        }, 2000);
    };

    return (
        <div className="space-y-10 max-w-7xl mx-auto pb-20">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Financial <span className="text-indigo-600">Terminal</span></h1>
                    <p className="text-sm font-bold text-slate-400 mt-2 uppercase tracking-[0.2em] italic">Secure Tuition & Fee Management</p>
                </div>

                <div className="flex items-center gap-4 bg-slate-900 px-6 py-4 rounded-[2rem] shadow-2xl border border-slate-800">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest italic leading-none">Encrypted Payment Gateway Active</span>
                </div>
            </div>

            {/* Top Stats & Progress */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Summary Card */}
                <div className="lg:col-span-8 bg-white p-10 rounded-[3.5rem] shadow-soft border border-slate-100 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-50/50 rounded-full -mr-40 -mt-40 transition-transform group-hover:scale-110 duration-700" />

                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 italic">Total Commitment</h3>
                                <p className="text-4xl font-black text-slate-900 tabular-nums">${PAYMENT_DATA.summary.totalFees}</p>
                            </div>
                            <div className="pt-6 border-t border-slate-50">
                                <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 italic">Institutional Holder</h3>
                                <p className="text-sm font-black text-slate-900 uppercase italic leading-none">Alex Johnson</p>
                                <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest opacity-60">CS2024042</p>
                            </div>
                        </div>

                        <div className="md:col-span-2 space-y-10">
                            <div className="grid grid-cols-2 gap-8">
                                <div className="p-6 bg-indigo-600 rounded-3xl text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-white/10 translate-x-12 translate-y-8 rotate-12" />
                                    <h3 className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-3">Amount Paid</h3>
                                    <p className="text-2xl font-black tabular-nums">${PAYMENT_DATA.summary.paid}</p>
                                </div>
                                <div className="p-6 bg-rose-50 rounded-3xl border border-rose-100 text-rose-600 shadow-sm relative overflow-hidden group/alert">
                                    <AlertCircle className="w-12 h-12 text-rose-100 absolute -bottom-2 -right-2 transition-transform group-hover/alert:scale-125" />
                                    <h3 className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-3">Pending Dues</h3>
                                    <p className="text-2xl font-black tabular-nums">${PAYMENT_DATA.summary.pending}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic">Payment Progression</h3>
                                    <span className="text-lg font-black text-indigo-600 italic leading-none">{PAYMENT_DATA.summary.completionPercentage}%</span>
                                </div>
                                <div className="w-full h-4 bg-slate-50 rounded-full overflow-hidden border border-slate-100 shadow-inner">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${PAYMENT_DATA.summary.completionPercentage}%` }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full relative shadow-lg"
                                    >
                                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Action Side Card */}
                <div className="lg:col-span-4 bg-slate-900 rounded-[3.5rem] p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <DollarSign className="w-24 h-24 text-white/5 absolute -top-4 -right-4" />

                    <div className="relative z-10">
                        <p className="text-[11px] font-black text-indigo-400 uppercase tracking-[.3em] mb-4">Urgent Audit</p>
                        <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase leading-tight">Installment <br />Pending</h3>
                        <p className="text-xs text-white/60 mt-4 leading-relaxed font-bold italic">Semester 3 tuition fee balance is outstanding. Settle immediately to avoid academic locks.</p>
                    </div>

                    <div className="relative z-10 mt-10 space-y-4">
                        <div className="flex items-center justify-between text-white/80 border-b border-white/10 pb-4">
                            <span className="text-[9px] font-black uppercase tracking-widest">Next Due Date</span>
                            <span className="text-xs font-black italic">{PAYMENT_DATA.summary.nextDueDate}</span>
                        </div>
                        <motion.button
                            onClick={() => setIsPaymentModalOpen(true)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-5 bg-white text-slate-900 rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-3"
                        >
                            Execute Payment <ArrowRight className="w-4 h-4" />
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Semester Ledger & History */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                {/* Semester Wise Breakdown */}
                <div className="lg:col-span-4 space-y-6">
                    <h3 className="text-xl font-black text-slate-900 italic uppercase px-6">Semester <span className="text-indigo-600">Ledger</span></h3>
                    <div className="space-y-4">
                        {PAYMENT_DATA.semesters.map((sem) => (
                            <div key={sem.id} className="bg-white p-8 rounded-[2.5rem] shadow-soft border border-slate-100 group hover:border-indigo-200 transition-all">
                                <div className="flex items-center justify-between mb-4">
                                    <h4 className="text-sm font-black text-slate-900 uppercase italic tracking-tight">{sem.name}</h4>
                                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${sem.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' :
                                            sem.status === 'Partially Paid' ? 'bg-orange-50 text-orange-600' : 'bg-slate-50 text-slate-400'
                                        }`}>
                                        {sem.status}
                                    </span>
                                </div>
                                <div className="flex items-end justify-between">
                                    <p className="text-lg font-black text-slate-900 italic">${sem.total}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{sem.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Transaction History Table */}
                <div className="lg:col-span-8 bg-white rounded-[3.5rem] shadow-soft border border-slate-100 overflow-hidden">
                    <div className="p-10 border-b border-slate-50 flex items-center justify-between bg-slate-50/20">
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 italic uppercase italic underline decoration-indigo-400/30 decoration-4 underline-offset-8">Activity Registry</h3>
                            <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest italic tracking-[0.2em] mt-4">Verified Financial Records</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="p-4 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-indigo-600 transition-all shadow-sm">
                                <Download className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-slate-50/50">
                                    <th className="text-left py-6 px-10 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Reference ID</th>
                                    <th className="text-left py-6 px-10 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Audit Date</th>
                                    <th className="text-right py-6 px-10 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Amount Value</th>
                                    <th className="text-center py-6 px-10 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Status Registry</th>
                                    <th className="text-right py-6 px-10 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Compliance</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {PAYMENT_DATA.history.map((txn) => (
                                    <React.Fragment key={txn.id}>
                                        <tr
                                            onClick={() => setExpandedTxn(expandedTxn === txn.id ? null : txn.id)}
                                            className="group hover:bg-slate-50/80 transition-all cursor-pointer"
                                        >
                                            <td className="py-7 px-10">
                                                <p className="text-xs font-black text-slate-900 uppercase italic tracking-tight">{txn.id}</p>
                                                <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{txn.type}</p>
                                            </td>
                                            <td className="py-7 px-10 text-xs font-black text-slate-600 uppercase italic leading-none">{txn.date}</td>
                                            <td className="py-7 px-10 text-right text-base font-black text-slate-900 italic tracking-tighter">${txn.amount}</td>
                                            <td className="py-7 px-10 text-center">
                                                <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-lg">
                                                    <CheckCircle2 className="w-3 h-3" /> Success
                                                </span>
                                            </td>
                                            <td className="py-7 px-10 text-right">
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); downloadReceipt(txn.id); }}
                                                    className="p-3 bg-white border border-slate-100 text-slate-300 hover:text-indigo-600 hover:border-indigo-200 rounded-xl transition-all shadow-sm active:scale-95"
                                                >
                                                    <ArrowUpRight className="w-5 h-5" />
                                                </button>
                                            </td>
                                        </tr>
                                        <AnimatePresence>
                                            {expandedTxn === txn.id && (
                                                <tr>
                                                    <td colSpan="5" className="p-0 border-none">
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: 'auto' }}
                                                            exit={{ opacity: 0, height: 0 }}
                                                            className="bg-slate-50/50 overflow-hidden"
                                                        >
                                                            <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-10">
                                                                <div className="space-y-4">
                                                                    <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Verification Artifact</h5>
                                                                    <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-3">
                                                                        <div className="flex justify-between items-center text-[10px] font-bold border-b border-slate-50 pb-2">
                                                                            <span className="text-slate-400 uppercase">Method</span>
                                                                            <span className="text-slate-900 uppercase">{txn.method}</span>
                                                                        </div>
                                                                        <div className="flex justify-between items-center text-[10px] font-bold">
                                                                            <span className="text-slate-400 uppercase">Auth Code</span>
                                                                            <span className="text-slate-900 font-mono">AUT-0021-X</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="space-y-4">
                                                                    <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Institutional Note</h5>
                                                                    <p className="text-xs font-bold text-slate-500 leading-relaxed italic">Payment cleared by central audit. Institutional digital signature attached to electronic receipt.</p>
                                                                </div>
                                                                <div className="flex items-center justify-end">
                                                                    <button onClick={() => downloadReceipt(txn.id)} className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:bg-slate-700 transition-all">
                                                                        <FileText className="w-4 h-4" /> View Full Statement
                                                                    </button>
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
                    </div>
                </div>
            </div>

            {/* Payment Portal Modal */}
            <AnimatePresence>
                {isPaymentModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsPaymentModalOpen(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white rounded-[3rem] w-full max-w-xl p-10 relative z-10 shadow-2xl overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/50 rounded-full blur-3xl -mr-32 -mt-32" />

                            <button
                                onClick={() => setIsPaymentModalOpen(false)}
                                className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="relative space-y-10">
                                <div>
                                    <div className="w-16 h-16 bg-indigo-600 rounded-[1.5rem] flex items-center justify-center text-white mb-6 shadow-xl shadow-indigo-100">
                                        <Lock className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">Secure Settlement</h3>
                                    <p className="text-sm font-bold text-slate-400 mt-2 uppercase tracking-widest italic opacity-60">Complete pending tuition installment</p>
                                </div>

                                <div className="space-y-6">
                                    <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                                        <div className="flex justify-between items-center mb-6">
                                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Selected Installment</span>
                                            <span className="text-xs font-black text-indigo-600 uppercase italic tracking-tight">Semester 3 Balance</span>
                                        </div>
                                        <div className="flex justify-between items-end">
                                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Total Valuation</span>
                                            <span className="text-4xl font-black text-slate-900 italic tracking-tighter">$4,000.00</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <button className="p-6 bg-white border-2 border-slate-100 rounded-3xl flex flex-col items-center gap-3 hover:border-indigo-600 transition-all group">
                                            <CreditCard className="w-6 h-6 text-slate-400 group-hover:text-indigo-600" />
                                            <span className="text-[10px] font-black text-slate-900 uppercase italic">Credit Card</span>
                                        </button>
                                        <button className="p-6 bg-white border-2 border-slate-100 rounded-3xl flex flex-col items-center gap-3 hover:border-indigo-600 transition-all group">
                                            <BankIcon className="w-6 h-6 text-slate-400 group-hover:text-indigo-600" />
                                            <span className="text-[10px] font-black text-slate-900 uppercase italic">Bank Direct</span>
                                        </button>
                                    </div>
                                </div>

                                <button
                                    onClick={handlePayNow}
                                    disabled={isProcessing}
                                    className={`w-full py-6 rounded-3xl text-sm font-black uppercase tracking-[0.3em] flex items-center justify-center gap-4 shadow-2xl transition-all ${isProcessing ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-slate-700 active:scale-95'
                                        }`}
                                >
                                    {isProcessing ? (
                                        <>
                                            <div className="w-5 h-5 border-4 border-slate-200 border-t-slate-400 rounded-full animate-spin" />
                                            Auditing Transaction...
                                        </>
                                    ) : (
                                        <>Authorize Settlement <ArrowRight className="w-5 h-5" /></>
                                    )}
                                </button>

                                <div className="text-center">
                                    <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest italic">Institutional Verified Payment Hub • 256-bit SSL Protection Enabled</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </div>
    );
};

// Simple Bank Icon
const BankIcon = ({ className }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M3 21h18M3 10h18M5 10v11M9 10v11M15 10v11M19 10v11M1.5 10h21L12 3z" />
    </svg>
);

export default ParentPayments;
