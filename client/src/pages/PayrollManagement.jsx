import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users,
    DollarSign,
    Download,
    FileText,
    Clock,
    CheckCircle2,
    AlertCircle,
    Search,
    Filter,
    MoreVertical,
    ArrowRight,
    Loader2,
    Calendar,
    Briefcase,
    Building2,
    History,
    X,
    Printer,
    ChevronRight,
    CreditCard
} from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_PAYROLL = [
    { id: 1, name: 'Dr. Sarah Miller', designation: 'Professor', dept: 'Computer Science', basic: 5000, deductions: 250, net: 4750, status: 'Paid', lastPaid: 'Feb 28, 2024' },
    { id: 2, name: 'Prof. James Wilson', designation: 'Asst. Professor', dept: 'Mechanical', basic: 4200, deductions: 200, net: 4000, status: 'Pending', lastPaid: 'Jan 31, 2024' },
    { id: 3, name: 'Emily Chen', designation: 'Lecturer', dept: 'Mathematics', basic: 3500, deductions: 150, net: 3350, status: 'Paid', lastPaid: 'Feb 28, 2024' },
    { id: 4, name: 'Robert Fox', designation: 'Lab Technician', dept: 'Electrical', basic: 2800, deductions: 100, net: 2700, status: 'Unpaid', lastPaid: 'Jan 31, 2024' },
    { id: 5, name: 'Jessica Jung', designation: 'HOD', dept: 'Management', basic: 6000, deductions: 300, net: 5700, status: 'Paid', lastPaid: 'Feb 28, 2024' },
];

const PAYROLL_HISTORY = [
    { month: 'February 2024', total: 125000, status: 'Completed', date: 'Feb 28' },
    { month: 'January 2024', total: 122000, status: 'Completed', date: 'Jan 30' },
    { month: 'December 2023', total: 118000, status: 'Completed', date: 'Dec 28' },
];

const PayrollManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStaff, setSelectedStaff] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [showSlipModal, setShowSlipModal] = useState(false);

    const handleGenerateSlip = (staff) => {
        setSelectedStaff(staff);
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            setShowSlipModal(true);
            toast.success(`Salary slip generated for ${staff.name}`, {
                icon: '📄',
                style: { borderRadius: '15px', background: '#1e293b', color: '#fff' }
            });
        }, 1500);
    };

    const handleReleaseSalary = (staff) => {
        toast.promise(
            new Promise((resolve) => setTimeout(resolve, 2000)),
            {
                loading: 'Processing Disbursement...',
                success: 'Salary released to bank account!',
                error: 'Transfer failed. Check liquidity.',
            }
        );
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-16">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-indigo-600 rounded-[1.5rem] shadow-xl shadow-indigo-100">
                        <Users className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase italic underline decoration-indigo-500 decoration-4 underline-offset-8 underline">Payroll Intelligence</h1>
                        <p className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-[0.2em] leading-none">Global Remuneration & Bank Disbursement Audit</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-600 hover:text-indigo-600 transition-all shadow-sm">
                        <Calendar className="w-4 h-4" /> Run Monthly Cycle
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl">
                        <Printer className="w-4 h-4" /> Bulk Payslips
                    </button>
                </div>
            </div>

            {/* Top Summaries & Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Payroll Alert (Left) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="lg:col-span-8 bg-rose-500 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[280px]"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <AlertCircle className="w-32 h-32" />
                    </div>
                    <div className="relative z-10">
                        <span className="px-5 py-2 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em] backdrop-blur-md border border-white/20">Critical Alert</span>
                        <h2 className="text-4xl font-black tracking-tight mt-6 uppercase italic leading-none">2 Unpaid Records</h2>
                        <p className="text-sm font-bold opacity-80 mt-2 uppercase tracking-widest">Immediate disbursement required for Lab & Math Departments</p>
                    </div>
                    <div className="relative z-10 flex items-center gap-10 mt-8 border-t border-white/10 pt-8">
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Pending Outflow</p>
                            <p className="text-2xl font-black">$ 6,700.00</p>
                        </div>
                        <button className="px-8 py-4 bg-white text-rose-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-100 transition-all shadow-xl ml-auto group">
                            Release Payroll <ArrowRight className="w-4 h-4 inline ml-2 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </motion.div>

                {/* Payroll Snapshot (Right) */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-4 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100 flex flex-col"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                            <History className="w-6 h-6 text-indigo-600" /> Cycle History
                        </h2>
                    </div>
                    <div className="space-y-6 flex-1">
                        {PAYROLL_HISTORY.map((hist, i) => (
                            <div key={i} className="flex items-center justify-between group cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                                        <CheckCircle2 className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-gray-900 uppercase italic">{hist.month}</p>
                                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest italic">{hist.date}</p>
                                    </div>
                                </div>
                                <span className="text-xs font-black text-gray-900">$ {hist.total.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-8 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:bg-indigo-50 transition-all">
                        Full Disbursement Audit
                    </button>
                </motion.div>
            </div>

            {/* Staff Salary Table */}
            <div className="bg-white rounded-[3rem] shadow-soft border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-50 bg-gray-50/30 flex items-center justify-between">
                    <div className="flex-1 relative max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Identify staff by name or ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-4 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-indigo-600 transition-all">
                            <Filter className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Staff Information</th>
                                <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Financial breakdown</th>
                                <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Disbursement status</th>
                                <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Action Hub</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {MOCK_PAYROLL.map((staff) => (
                                <motion.tr
                                    key={staff.id}
                                    layoutId={`payroll-${staff.id}`}
                                    className="group hover:bg-indigo-50/30 transition-all cursor-pointer"
                                >
                                    <td className="py-8 px-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-sm group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                                                {staff.name.split(' ')[1]?.[0] || 'S'}
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-gray-900 tracking-tight uppercase group-hover:text-indigo-600 transition-colors italic">{staff.name}</p>
                                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{staff.designation} • {staff.dept}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-8 px-8">
                                        <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                                            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Basic</span>
                                            <span className="text-[9px] font-black text-gray-900 text-right">$ {staff.basic}</span>
                                            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Deduct</span>
                                            <span className="text-[9px] font-black text-rose-500 text-right">- $ {staff.deductions}</span>
                                            <div className="col-span-2 border-t border-gray-100 mt-1 pt-1 flex justify-between">
                                                <span className="text-[10px] font-black text-indigo-600 uppercase">Net</span>
                                                <span className="text-[11px] font-black text-indigo-600">$ {staff.net}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-8 px-8">
                                        <div className="flex flex-col items-start gap-1">
                                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${staff.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' :
                                                    staff.status === 'Unpaid' ? 'bg-rose-50 text-rose-600' :
                                                        'bg-indigo-50 text-indigo-600'
                                                }`}>
                                                {staff.status === 'Paid' ? 'Verified paid' : staff.status === 'Unpaid' ? 'Overdue audit' : 'Processing cycle'}
                                            </span>
                                            <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest ml-1 italic">Last audit: {staff.lastPaid}</p>
                                        </div>
                                    </td>
                                    <td className="py-8 px-8">
                                        <div className="flex items-center gap-3">
                                            {staff.status === 'Paid' ? (
                                                <button
                                                    onClick={() => handleGenerateSlip(staff)}
                                                    className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-100 text-gray-400 hover:text-indigo-600 hover:border-indigo-100 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all shadow-sm group"
                                                >
                                                    <Download className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" /> Payslip
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleReleaseSalary(staff)}
                                                    className="px-6 py-2.5 bg-gray-900 text-white rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-xl active:scale-95 flex items-center gap-2"
                                                >
                                                    <CreditCard className="w-3.5 h-3.5" /> Release Payment
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Payslip Modal */}
            <AnimatePresence>
                {showSlipModal && selectedStaff && (
                    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowSlipModal(false)}
                            className="absolute inset-0 bg-gray-900/60 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-2xl bg-white rounded-[4rem] shadow-2xl z-[501] overflow-hidden"
                        >
                            <div className="p-12 md:p-16 space-y-12">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="p-4 bg-indigo-50 text-indigo-600 rounded-3xl">
                                            <FileText className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-black text-gray-900 tracking-tight uppercase italic leading-none">Institutional Payslip</h2>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">{PAYROLL_HISTORY[0].month} Audit Cycle</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setShowSlipModal(false)} className="p-3 bg-gray-50 text-gray-300 hover:text-gray-900 rounded-2xl">
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-12">
                                    <div className="space-y-6">
                                        <div>
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Staff Participant</p>
                                            <h4 className="text-xl font-black text-gray-900 uppercase italic">{selectedStaff.name}</h4>
                                            <p className="text-xs font-bold text-indigo-600 mt-1 uppercase tracking-widest">{selectedStaff.designation}</p>
                                        </div>
                                        <div className="p-6 bg-gray-50 rounded-[2.5rem] border border-gray-100">
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Institutional Meta</p>
                                            <div className="space-y-3">
                                                <div className="flex justify-between items-center text-[10px] font-black">
                                                    <span className="text-gray-400 uppercase">Dept</span>
                                                    <span className="text-gray-900 uppercase">{selectedStaff.dept}</span>
                                                </div>
                                                <div className="flex justify-between items-center text-[10px] font-black">
                                                    <span className="text-gray-400 uppercase">Paid On</span>
                                                    <span className="text-indigo-600 uppercase">{selectedStaff.lastPaid}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-8">
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Basic remuneration</span>
                                                <span className="text-sm font-black text-gray-900 uppercase">$ {selectedStaff.basic}</span>
                                            </div>
                                            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Regulatory Deductions</span>
                                                <span className="text-sm font-black text-rose-500 uppercase">- $ {selectedStaff.deductions}</span>
                                            </div>
                                            <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white flex flex-col items-center shadow-xl shadow-indigo-100 translate-y-4">
                                                <p className="text-[9px] font-black uppercase tracking-[0.5em] opacity-60 mb-2">Net Disbursement</p>
                                                <h3 className="text-4xl font-black italic">$ {selectedStaff.net}</h3>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button className="flex-1 py-6 bg-gray-900 text-white rounded-[2.5rem] font-black text-xs uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-2xl shadow-gray-200 flex items-center justify-center gap-3">
                                        <Printer className="w-5 h-5" /> Print Audit Slip
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default PayrollManagement;
