import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    FileText,
    Download,
    Printer,
    Search,
    Filter,
    ChevronRight,
    X,
    CheckCircle2,
    Clock,
    AlertCircle,
    MoreVertical,
    Building2,
    User,
    Calendar,
    DollarSign,
    ArrowUpRight,
    ClipboardCheck,
    Mail,
    Share2,
    Eye
} from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_INVOICES = [
    { id: 'INV-2024-001', recipient: 'Sarah Miller', type: 'Tuition Fee', amount: 5000, date: 'Mar 01, 2024', due: 'Mar 15, 2024', status: 'Sent', email: 'sarah.m@college.edu' },
    { id: 'INV-2024-002', recipient: 'Computer Science Dept', type: 'Lab Maintenance', amount: 1200, date: 'Feb 28, 2024', due: 'Mar 10, 2024', status: 'Paid', email: 'cs.hod@college.edu' },
    { id: 'INV-2024-003', recipient: 'James Wilson', type: 'Hostel Fee', amount: 2500, date: 'Feb 25, 2024', due: 'Mar 05, 2024', status: 'Overdue', email: 'james.w@college.edu' },
    { id: 'INV-2024-004', recipient: 'Library Administration', type: 'Late Books Fine', amount: 450, date: 'Feb 20, 2024', due: 'Feb 28, 2024', status: 'Paid', email: 'library@college.edu' },
    { id: 'INV-2024-005', recipient: 'Emily Chen', type: 'Tuition Fee', amount: 5000, date: 'Feb 15, 2024', due: 'Feb 29, 2024', status: 'Paid', email: 'emily.c@college.edu' },
];

const InvoiceManagement = () => {
    const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false);
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleCreateInvoice = (e) => {
        e.preventDefault();
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            setIsCreateDrawerOpen(false);
            toast.success("Invoice generated & dispatched successfully!", {
                icon: '🧾',
                style: { borderRadius: '15px', background: '#1e293b', color: '#fff' }
            });
        }, 1500);
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Paid': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'Sent': return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'Overdue': return 'bg-rose-50 text-rose-600 border-rose-100';
            default: return 'bg-gray-50 text-gray-500 border-gray-100';
        }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-16">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-slate-900 rounded-[1.5rem] shadow-xl shadow-slate-100">
                        <FileText className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase italic underline decoration-slate-400 decoration-4 underline-offset-8 underline">Billing Terminal</h1>
                        <p className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-[0.2em] leading-none">Institutional Invoicing & Fiscal Receipts</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setIsCreateDrawerOpen(true)}
                        className="flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-slate-700 transition-all shadow-2xl active:scale-95"
                    >
                        <Plus className="w-4 h-4" /> Generate Invoice
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Unpaid Volume', val: '$ 7,500', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
                    { label: 'Revenue (MTD)', val: '$ 42,000', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                    { label: 'Overdue Audit', val: '$ 2,500', icon: AlertCircle, color: 'text-rose-500', bg: 'bg-rose-50' },
                    { label: 'Draft Count', val: '12', icon: FileText, color: 'text-slate-500', bg: 'bg-slate-50' },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -5 }}
                        className="bg-white p-6 rounded-[2.5rem] shadow-soft border border-gray-100 flex items-center gap-5"
                    >
                        <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                            <stat.icon className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
                            <h3 className="text-lg font-black text-gray-900">{stat.val}</h3>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Invoice List Table */}
            <div className="bg-white rounded-[3rem] shadow-soft border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-50 bg-gray-50/30 flex items-center justify-between">
                    <div className="flex-1 relative max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Find invoice by number or recipient..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-slate-500/10 transition-all"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Document</th>
                                <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Recipient</th>
                                <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount</th>
                                <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                                <th className="text-right py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Audit Terminal</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {MOCK_INVOICES.map((inv) => (
                                <tr key={inv.id} className="group hover:bg-slate-50/50 transition-all">
                                    <td className="py-6 px-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center border border-slate-100 group-hover:bg-slate-900 group-hover:text-white transition-all shadow-sm">
                                                <ClipboardCheck className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-gray-900 italic tracking-tight uppercase leading-none">{inv.id}</p>
                                                <p className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-widest leading-none">Dated: {inv.date}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-6 px-8">
                                        <div>
                                            <p className="text-xs font-black text-gray-900 uppercase italic tracking-tight leading-none">{inv.recipient}</p>
                                            <p className="text-[9px] font-bold text-slate-500 mt-1 uppercase tracking-widest leading-none italic">{inv.type}</p>
                                        </div>
                                    </td>
                                    <td className="py-6 px-8">
                                        <p className="text-xs font-black text-gray-900">$ {inv.amount.toLocaleString()}</p>
                                    </td>
                                    <td className="py-6 px-8">
                                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${getStatusStyles(inv.status)}`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="py-6 px-8">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => setSelectedInvoice(inv)}
                                                className="p-2.5 bg-white border border-gray-100 text-gray-400 hover:text-slate-900 rounded-xl transition-all shadow-sm flex items-center gap-2 group/btn"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button className="p-2.5 bg-white border border-gray-100 text-gray-400 hover:text-blue-600 rounded-xl transition-all shadow-sm flex items-center gap-2 group/btn">
                                                <Download className="w-4 h-4" />
                                            </button>
                                            <button className="p-2.5 bg-white border border-gray-100 text-gray-300 hover:text-slate-900 rounded-xl transition-all">
                                                <MoreVertical className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Create Invoice Drawer */}
            <AnimatePresence>
                {isCreateDrawerOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsCreateDrawerOpen(false)}
                            className="fixed inset-0 bg-gray-900/60 backdrop-blur-md z-[500]"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed right-0 top-0 h-full w-full max-w-xl bg-white z-[501] shadow-2xl p-12 overflow-y-auto custom-scrollbar"
                        >
                            <div className="flex items-center justify-between mb-12">
                                <div>
                                    <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase italic">Generation Lab</h2>
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1 italic">Drafting institutional fiscal demand</p>
                                </div>
                                <button onClick={() => setIsCreateDrawerOpen(false)} className="p-4 bg-gray-50 text-gray-400 rounded-2xl hover:text-gray-900 transition-all">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <form onSubmit={handleCreateInvoice} className="space-y-8">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Recipient Subject</label>
                                    <div className="relative">
                                        <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 text-gray-300" />
                                        <input type="text" placeholder="Student Name or Department Title..." className="w-full pl-12 p-5 bg-gray-50 border border-gray-50 rounded-[2rem] font-bold text-sm focus:outline-none focus:ring-4 focus:ring-slate-100 transition-all" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Billing Category</label>
                                        <select className="w-full p-5 bg-gray-50 border border-gray-50 rounded-[2rem] font-bold text-sm focus:outline-none cursor-pointer">
                                            <option>Tuition Fee</option>
                                            <option>Hostel Charge</option>
                                            <option>Laboratory Fine</option>
                                            <option>Library Fine</option>
                                            <option>Dept Allocation</option>
                                        </select>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Demand Amount ($)</label>
                                        <div className="relative">
                                            <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 w-4 text-gray-300" />
                                            <input type="number" placeholder="0.00" className="w-full pl-12 p-5 bg-gray-50 border border-gray-50 rounded-[2rem] font-black text-xl focus:outline-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Billing Date</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-4 text-gray-300" />
                                            <input type="date" className="w-full pl-12 p-5 bg-gray-50 border border-gray-50 rounded-[2rem] font-bold text-sm focus:outline-none" />
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Term Expiry (Due)</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-4 text-gray-300" />
                                            <input type="date" className="w-full pl-12 p-5 bg-gray-50 border border-gray-50 rounded-[2rem] font-bold text-sm focus:outline-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Audit Notes</label>
                                    <textarea rows="4" placeholder="Brief metadata for this invoice..." className="w-full p-6 bg-gray-50 border border-gray-50 rounded-[2.5rem] font-bold text-sm focus:outline-none transition-all resize-none" />
                                </div>

                                <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-white text-blue-500 rounded-xl shadow-sm">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-900 uppercase">Dispatch on generation</p>
                                            <p className="text-[9px] font-bold text-gray-400 uppercase">Send to registered subject email</p>
                                        </div>
                                    </div>
                                    <div className="w-12 h-6 bg-slate-900 rounded-full p-1 cursor-pointer">
                                        <div className="w-4 h-4 bg-white rounded-full translate-x-6 transition-transform" />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isGenerating}
                                    className="w-full py-6 bg-gray-900 text-white rounded-[2.5rem] font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-slate-700 transition-all flex items-center justify-center gap-3 active:scale-95"
                                >
                                    {isGenerating ? <Clock className="w-4 h-4 animate-spin" /> : <ClipboardCheck className="w-4 h-4" />}
                                    {isGenerating ? 'Drafting Ledger...' : 'Generate & Dispatch'}
                                </button>
                            </form>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Invoice Preview Modal */}
            <AnimatePresence>
                {selectedInvoice && (
                    <div className="fixed inset-0 z-[600] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedInvoice(null)}
                            className="absolute inset-0 bg-gray-900/60 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-4xl bg-white rounded-[4rem] shadow-2xl z-[601] overflow-hidden max-h-[90vh] flex flex-col"
                        >
                            {/* Scrollable Content */}
                            <div className="overflow-y-auto custom-scrollbar p-16 flex-1">
                                <div className="flex flex-col md:flex-row justify-between gap-12 border-b border-gray-100 pb-16 mb-16">
                                    <div>
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="p-4 bg-slate-900 text-white rounded-[1.5rem] shadow-xl">
                                                <FileText className="w-8 h-8" />
                                            </div>
                                            <h1 className="text-3xl font-black text-gray-900 uppercase italic">Institutional Fiscal Demand</h1>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-black text-gray-900 uppercase">Universal College of Excellence</p>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Main Campus, Administrative Block A</p>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest italic">finance-terminal@uce.edu • +123 456 7890</p>
                                        </div>
                                    </div>
                                    <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 min-w-[280px]">
                                        <div className="flex justify-between items-center mb-6">
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Document ID</span>
                                            <span className="text-sm font-black text-gray-900 uppercase italic"># {selectedInvoice.id}</span>
                                        </div>
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Issued</span>
                                            <span className="text-[10px] font-black text-gray-900 uppercase">{selectedInvoice.date}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">Expiry</span>
                                            <span className="text-[10px] font-black text-rose-500 uppercase">{selectedInvoice.due}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-20 mb-16">
                                    <div>
                                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6">Billed Subject</h4>
                                        <div className="space-y-1">
                                            <p className="text-2xl font-black text-gray-900 uppercase italic leading-none">{selectedInvoice.recipient}</p>
                                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{selectedInvoice.email}</p>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-4">Verified institutional credential</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col justify-end items-end">
                                        <div className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border ${getStatusStyles(selectedInvoice.status)}`}>
                                            Status: {selectedInvoice.status}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
                                        <div className="grid grid-cols-4 gap-8 mb-4 border-b border-gray-200 pb-4">
                                            <span className="text-[10px] font-black text-gray-400 uppercase">Item Description</span>
                                            <span className="text-[10px] font-black text-gray-400 uppercase text-center">Unit</span>
                                            <span className="text-[10px] font-black text-gray-400 uppercase text-center">Qty</span>
                                            <span className="text-[10px] font-black text-gray-400 uppercase text-right">Line Total</span>
                                        </div>
                                        <div className="grid grid-cols-4 gap-8 py-4">
                                            <span className="text-xs font-black text-gray-900 uppercase italic">{selectedInvoice.type} Allocation</span>
                                            <span className="text-xs font-bold text-gray-900 text-center">-</span>
                                            <span className="text-xs font-bold text-gray-900 text-center">01</span>
                                            <span className="text-xs font-black text-gray-900 text-right">$ {selectedInvoice.amount.toLocaleString()}</span>
                                        </div>
                                    </div>

                                    <div className="flex justify-end pr-10">
                                        <div className="w-80 space-y-4">
                                            <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase">
                                                <span>Audit Sub-Total</span>
                                                <span className="text-gray-900 font-black">$ {selectedInvoice.amount.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase">
                                                <span>Regulatory Tax (0%)</span>
                                                <span className="text-gray-900 font-black">$ 0.00</span>
                                            </div>
                                            <div className="flex justify-between items-center pt-8 border-t-2 border-slate-900">
                                                <span className="text-sm font-black text-slate-900 uppercase italic">Demand Total</span>
                                                <span className="text-3xl font-black text-slate-900 tracking-tighter">$ {selectedInvoice.amount.toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-20 pt-16 border-t border-gray-100 flex justify-between items-end">
                                    <div className="space-y-4">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Digital Verification Hash</p>
                                        <p className="text-[8px] font-bold text-slate-300 break-all max-w-[400px]">
                                            e792da8c9735a2656910e5ba6443c683b7f... (Institutional Audit Node Validated)
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setSelectedInvoice(null)}
                                        className="p-4 bg-gray-50 text-gray-400 rounded-2xl hover:text-gray-900"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>

                            {/* Sticky Footer for Actions */}
                            <div className="bg-slate-900 p-8 flex justify-between items-center">
                                <div className="flex items-center gap-4 text-white">
                                    <div className="p-3 bg-white/10 rounded-xl">
                                        <Printer className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60 italic">Ready for audit print</p>
                                        <p className="text-sm font-black uppercase">Standard ISO/A4 Layout</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <button className="px-10 py-4 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all shadow-xl">
                                        Generate Receipt
                                    </button>
                                    <button className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl flex items-center gap-3">
                                        <Download className="w-4 h-4" /> Export PDF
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

export default InvoiceManagement;
