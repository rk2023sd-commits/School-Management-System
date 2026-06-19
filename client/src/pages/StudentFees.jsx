import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CreditCard,
    Download,
    CheckCircle2,
    AlertCircle,
    ChevronDown,
    ChevronUp,
    Receipt,
    History,
    DollarSign,
    ShieldCheck,
    ArrowRight,
    RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';

const FEE_BREAKDOWN = [
    { component: 'Tuition Fee', amount: 3500, status: 'Paid' },
    { component: 'Lab & Equipment Fee', amount: 800, status: 'Paid' },
    { component: 'Library Membership', amount: 200, status: 'Paid' },
    { component: 'Examination Fee', amount: 500, status: 'Pending' },
];

const PAYMENT_HISTORY = [
    { id: 'TXN-90210', date: 'Feb 15, 2024', amount: 1500, method: 'Credit Card', status: 'Success' },
    { id: 'TXN-88432', date: 'Jan 10, 2024', amount: 2000, method: 'Bank Transfer', status: 'Success' },
    { id: 'TXN-77321', date: 'Dec 01, 2023', amount: 1000, method: 'UPI', status: 'Success' },
];

const StudentFees = () => {
    const [expandedId, setExpandedId] = useState(null);
    const [isPaying, setIsPaying] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const totalFees = 5000;
    const paidAmount = 4500;
    const pendingAmount = totalFees - paidAmount;
    const progress = (paidAmount / totalFees) * 100;

    const handlePayment = () => {
        setIsPaying(true);
        // Simulate Payment Gateway
        setTimeout(() => {
            setIsPaying(false);
            setShowSuccess(true);
            toast.success('Payment Successful!');
            setTimeout(() => setShowSuccess(false), 3000);
        }, 2000);
    };

    return (
        <div className="space-y-8 max-w-6xl mx-auto pb-12 relative">

            {/* Success Animation Overlay */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-white/90 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-center"
                        >
                            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                            </div>
                            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Payment Received!</h2>
                            <p className="text-gray-500 mt-2 font-bold uppercase text-[10px] tracking-widest">Transaction ID: TXN-{Math.floor(Math.random() * 100000)}</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-emerald-600 rounded-[1.5rem] shadow-xl shadow-emerald-100">
                        <DollarSign className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Fee Management</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Academic Year 2023-24</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-2xl shadow-soft border border-gray-100">
                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                    <span className="text-xs font-black text-gray-600 uppercase tracking-widest">Secure Payments portal</span>
                </div>
            </div>

            {/* Main Stats Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Summary Card */}
                <div className="lg:col-span-8 bg-white p-8 rounded-[2.5rem] shadow-soft border border-gray-100">
                    <div className="flex justify-between items-start mb-10">
                        <div>
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">Payment Summary</h2>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Total Academic Course Fee</p>
                        </div>
                        <div className="text-right">
                            <span className="text-4xl font-black text-gray-900 tracking-tighter">${totalFees}</span>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Total Due</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex justify-between items-center text-sm font-black uppercase tracking-widest">
                            <span className="text-gray-400">Paid: <span className="text-emerald-600">${paidAmount}</span></span>
                            <span className="text-gray-400">Balance: <span className="text-red-500">${pendingAmount}</span></span>
                        </div>

                        <div className="relative h-4 bg-gray-50 rounded-full border border-gray-100 overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="absolute inset-y-0 left-0 bg-emerald-500 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                            />
                        </div>
                        <p className="text-center text-[10px] font-black text-gray-400 uppercase tracking-widest italic flex items-center justify-center gap-2">
                            <History className="w-3 h-3" /> You have paid {progress}% of your total annual fees.
                        </p>
                    </div>

                    {pendingAmount > 0 && (
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handlePayment}
                            disabled={isPaying}
                            className="w-full mt-10 py-5 bg-gray-900 text-white rounded-[1.5rem] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all hover:bg-gray-800 shadow-xl shadow-gray-200"
                        >
                            {isPaying ? (
                                <RefreshCw className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    <CreditCard className="w-5 h-5 text-emerald-400" />
                                    Pay Outstanding Balance (${pendingAmount})
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </motion.button>
                    )}
                </div>

                {/* Sidebar Info */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-indigo-900 p-8 rounded-[2.5rem] text-white shadow-xl">
                        <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-6 underline decoration-emerald-500 underline-offset-8">Fee Structure</h3>
                        <div className="space-y-4">
                            {FEE_BREAKDOWN.map((item, i) => (
                                <div key={i} className="flex justify-between items-center group">
                                    <div>
                                        <p className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">{item.component}</p>
                                        <span className={`text-[8px] font-black uppercase tracking-widest ${item.status === 'Paid' ? 'text-emerald-500' : 'text-orange-400'}`}>
                                            {item.status}
                                        </span>
                                    </div>
                                    <span className="text-sm font-black text-indigo-100">${item.amount}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-emerald-50 p-6 rounded-[2rem] border border-emerald-100">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-100">
                                <Receipt className="w-5 h-5" />
                            </div>
                            <h4 className="text-sm font-black text-emerald-900 tracking-tight">Need Support?</h4>
                        </div>
                        <p className="text-xs text-emerald-800 leading-relaxed font-bold">For fee-related queries, please contact the finance office at <span className="underline">finance@excellence.edu</span></p>
                    </div>
                </div>
            </div>

            {/* Payment History Section */}
            <div className="space-y-6">
                <div className="flex items-center justify-between px-2">
                    <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                        <History className="w-6 h-6 text-indigo-600" /> Transaction History
                    </h2>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{PAYMENT_HISTORY.length} Total Records</span>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    {PAYMENT_HISTORY.map((txn, idx) => (
                        <motion.div
                            key={txn.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white rounded-3xl border border-gray-100 shadow-soft overflow-hidden group hover:border-indigo-100 transition-all duration-300"
                        >
                            <div
                                onClick={() => setExpandedId(expandedId === txn.id ? null : txn.id)}
                                className="p-6 cursor-pointer flex flex-col md:flex-row md:items-center gap-6"
                            >
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="text-sm font-black text-gray-900 tracking-tight uppercase tracking-widest">
                                            {txn.method}
                                        </h3>
                                        <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                                            {txn.status}
                                        </span>
                                    </div>
                                    <p className="text-xs font-bold text-gray-400">{txn.date} • {txn.id}</p>
                                </div>

                                <div className="flex items-center gap-8">
                                    <div className="text-right">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Amount</p>
                                        <p className="text-xl font-black text-gray-900 tracking-tighter">${txn.amount}</p>
                                    </div>

                                    <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gray-50 text-indigo-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all shadow-sm border border-gray-100">
                                        <Download className="w-4 h-4" /> Receipt
                                    </button>

                                    <div className={`p-2 rounded-xl transition-colors ${expandedId === txn.id ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-50 text-gray-400'}`}>
                                        {expandedId === txn.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                    </div>
                                </div>
                            </div>

                            <AnimatePresence>
                                {expandedId === txn.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="border-t border-gray-100 bg-gray-50/50 p-6 overflow-hidden"
                                    >
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                            <div>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Payment Method</p>
                                                <p className="text-sm font-bold text-gray-800">{txn.method}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Gateway</p>
                                                <p className="text-sm font-bold text-gray-800">Stripe Secure</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Fee Type</p>
                                                <p className="text-sm font-bold text-gray-800">Installment 2</p>
                                            </div>
                                            <div className="text-right flex items-center justify-end">
                                                <button className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-black text-[10px] uppercase tracking-widest transition-colors">
                                                    View Invoice Report &rarr;
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StudentFees;
