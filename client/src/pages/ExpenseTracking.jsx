import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Search,
    Filter,
    Download,
    PieChart as LucidePieChart,
    TrendingDown,
    Calendar,
    Building2,
    FileText,
    Upload,
    X,
    ChevronRight,
    ChevronDown,
    MoreVertical,
    DollarSign,
    CheckCircle2,
    AlertCircle,
    ArrowUpRight,
    Briefcase
} from 'lucide-react';
import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';
import toast from 'react-hot-toast';

const CATEGORY_DATA = [
    { name: 'Salaries', value: 45000, color: '#f43f5e' },
    { name: 'Utilities', value: 8500, color: '#3b82f6' },
    { name: 'Infrastructure', value: 12000, color: '#8b5cf6' },
    { name: 'Lab Equipment', value: 15000, color: '#10b981' },
    { name: 'Stationery', value: 2500, color: '#f59e0b' },
];

const MOCK_EXPENSES = [
    { id: 'EXP-101', category: 'Utilities', dept: 'Administration', amount: 1200, date: '2024-03-01', description: 'Monthly electricity bill for Block A & B', status: 'Approved', document: 'bill_01.pdf' },
    { id: 'EXP-102', category: 'Lab Equipment', dept: 'Computer Science', amount: 3500, date: '2024-02-28', description: 'Purchase of 5 new high-end GPUs for AI Lab', status: 'Processing', document: 'invoice_gpu.pdf' },
    { id: 'EXP-103', category: 'Salaries', dept: 'Faculty', amount: 45000, date: '2024-02-27', description: 'February month faculty remuneration', status: 'Approved', document: 'payroll_feb.xlsx' },
    { id: 'EXP-104', category: 'Infrastructure', dept: 'Mechanical', amount: 8000, date: '2024-02-25', description: 'Repair and maintenance of CNC machines', status: 'Approved', document: 'repair_quote.pdf' },
    { id: 'EXP-105', category: 'Stationery', dept: 'Examination', amount: 500, date: '2024-02-24', description: 'Printing of answer sheets for final exams', status: 'Rejected', document: 'print_receipt.jpg' },
];

const ExpenseTracking = () => {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [expandedId, setExpandedId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleAddExpense = (e) => {
        e.preventDefault();
        toast.success("Expense logged into fiscal ledger", {
            icon: '📉',
            style: { borderRadius: '15px', background: '#1e293b', color: '#fff' }
        });
        setIsDrawerOpen(false);
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-16">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-rose-500 rounded-[1.5rem] shadow-xl shadow-rose-100">
                        <TrendingDown className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase italic decoration-rose-500 decoration-4 underline-offset-8 underline">Expenditure Audit</h1>
                        <p className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-[0.2em] leading-none">Institutional Expense Flow & Outflow Intelligence</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setIsDrawerOpen(true)}
                        className="flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-rose-600 transition-all shadow-2xl active:scale-95"
                    >
                        <Plus className="w-4 h-4" /> Log Expense
                    </button>
                </div>
            </div>

            {/* Monthly Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[3rem] shadow-soft border border-gray-100 flex items-center gap-6">
                    <div className="p-4 bg-rose-50 text-rose-500 rounded-2xl">
                        <DollarSign className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Total outflow (month)</p>
                        <h3 className="text-2xl font-black text-gray-900">$ 83,000</h3>
                    </div>
                </motion.div>
                <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[3rem] shadow-soft border border-gray-100 flex items-center gap-6">
                    <div className="p-4 bg-blue-50 text-blue-500 rounded-2xl">
                        <Briefcase className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">highest dept burn</p>
                        <h3 className="text-2xl font-black text-gray-900 italic">Faculty</h3>
                    </div>
                </motion.div>
                <motion.div whileHover={{ y: -5 }} className="bg-gray-900 p-8 rounded-[3rem] shadow-2xl text-white flex items-center gap-6 overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <ArrowUpRight className="w-16 h-16" />
                    </div>
                    <div className="p-4 bg-white/10 text-white rounded-2xl relative z-10">
                        <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="relative z-10">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Budget Confidence</p>
                        <h3 className="text-2xl font-black italic">94.2%</h3>
                    </div>
                </motion.div>
            </div>

            {/* Dashboard Visuals */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Expenditure List (Left) */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-soft border border-gray-100 flex items-center gap-4">
                        <Search className="w-5 h-5 text-gray-400 ml-2" />
                        <input
                            type="text"
                            placeholder="Identify expense by ID or description..."
                            className="bg-transparent border-none text-sm font-bold text-gray-700 focus:ring-0 w-full"
                        />
                    </div>

                    <div className="bg-white rounded-[3rem] shadow-soft border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gray-50/50">
                                        <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Entry Details</th>
                                        <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Department</th>
                                        <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount</th>
                                        <th className="text-left py-6 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {MOCK_EXPENSES.map((expense) => (
                                        <React.Fragment key={expense.id}>
                                            <tr
                                                onClick={() => setExpandedId(expandedId === expense.id ? null : expense.id)}
                                                className="group hover:bg-rose-50/30 transition-all cursor-pointer"
                                            >
                                                <td className="py-6 px-8">
                                                    <div>
                                                        <p className="text-sm font-black text-gray-900 italic uppercase">{expense.category}</p>
                                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{expense.id} • {expense.date}</p>
                                                    </div>
                                                </td>
                                                <td className="py-6 px-8">
                                                    <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{expense.dept}</span>
                                                </td>
                                                <td className="py-6 px-8">
                                                    <p className="text-sm font-black text-gray-900">$ {expense.amount.toLocaleString()}</p>
                                                </td>
                                                <td className="py-6 px-8">
                                                    <div className={`p-2 rounded-xl transition-all ${expandedId === expense.id ? 'bg-rose-100 text-rose-500' : 'bg-gray-50 text-gray-300'}`}>
                                                        {expandedId === expense.id ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                                                    </div>
                                                </td>
                                            </tr>
                                            <AnimatePresence>
                                                {expandedId === expense.id && (
                                                    <tr>
                                                        <td colSpan="4" className="p-0">
                                                            <motion.div
                                                                initial={{ height: 0, opacity: 0 }}
                                                                animate={{ height: 'auto', opacity: 1 }}
                                                                exit={{ height: 0, opacity: 0 }}
                                                                className="overflow-hidden bg-gray-50/50"
                                                            >
                                                                <div className="p-10 border-t border-gray-100 space-y-6">
                                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                                                        <div>
                                                                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Audit Description</h4>
                                                                            <p className="text-sm font-bold text-gray-600 leading-relaxed italic border-l-4 border-rose-500 pl-4 bg-white p-4 rounded-2xl shadow-sm">
                                                                                "{expense.description}"
                                                                            </p>
                                                                        </div>
                                                                        <div className="space-y-6">
                                                                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Evidence Bundle</h4>
                                                                            <div className="flex items-center justify-between p-5 bg-white rounded-[2rem] shadow-sm border border-gray-100 group hover:border-rose-200 transition-all cursor-pointer">
                                                                                <div className="flex items-center gap-4">
                                                                                    <div className="p-3 bg-rose-50 text-rose-500 rounded-xl">
                                                                                        <FileText className="w-5 h-5" />
                                                                                    </div>
                                                                                    <div>
                                                                                        <p className="text-xs font-black text-gray-900 uppercase italic">{expense.document}</p>
                                                                                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Verify integrity</p>
                                                                                    </div>
                                                                                </div>
                                                                                <Download className="w-4 h-4 text-gray-300 group-hover:text-rose-500 transition-colors" />
                                                                            </div>
                                                                        </div>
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

                {/* Distributions Chart (Right) */}
                <div className="lg:col-span-4 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100 flex flex-col items-center"
                    >
                        <h2 className="text-xl font-black text-gray-900 tracking-tight uppercase italic mb-8">Category Mix</h2>
                        <div className="h-64 w-full relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={CATEGORY_DATA}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={90}
                                        paddingAngle={8}
                                        dataKey="value"
                                    >
                                        {CATEGORY_DATA.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="w-full space-y-4 mt-8">
                            {CATEGORY_DATA.map((cat) => (
                                <div key={cat.name} className="flex items-center justify-between group cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-gray-900 transition-colors">{cat.name}</span>
                                    </div>
                                    <span className="text-xs font-black text-gray-900">$ {cat.value.toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Slide-in Form Drawer */}
            <AnimatePresence>
                {isDrawerOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsDrawerOpen(false)}
                            className="fixed inset-0 bg-gray-900/60 backdrop-blur-md z-[500]"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed right-0 top-0 h-full w-full max-w-lg bg-white z-[501] shadow-2xl p-12 overflow-y-auto custom-scrollbar"
                        >
                            <div className="flex items-center justify-between mb-12">
                                <div>
                                    <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase italic">Log expenditure</h2>
                                    <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mt-1">Manual Fiscal Entry Synchronization</p>
                                </div>
                                <button onClick={() => setIsDrawerOpen(false)} className="p-4 bg-gray-50 text-gray-400 rounded-2xl hover:text-gray-900 transition-all">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <form onSubmit={handleAddExpense} className="space-y-8">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Expense Category</label>
                                    <select className="w-full p-5 bg-gray-50 border border-gray-50 rounded-[2rem] font-bold text-sm focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all cursor-pointer">
                                        <option>Utilities & Bills</option>
                                        <option>Infrastructure Repair</option>
                                        <option>Lab Consumables</option>
                                        <option>Institutional Event</option>
                                        <option>Other Operational</option>
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Department</label>
                                        <select className="w-full p-5 bg-gray-50 border border-gray-50 rounded-[2rem] font-bold text-sm focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all cursor-pointer">
                                            <option>Computer Science</option>
                                            <option>Management</option>
                                            <option>Mechanical</option>
                                            <option>Admin Office</option>
                                        </select>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Fiscal Date</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-4 text-gray-400" />
                                            <input type="date" className="w-full pl-12 p-5 bg-gray-50 border border-gray-50 rounded-[2rem] font-bold text-sm focus:outline-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Amount ($)</label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 w-4 text-gray-400" />
                                        <input type="number" placeholder="0.00" className="w-full pl-12 p-5 bg-gray-50 border border-gray-50 rounded-[2rem] font-black text-xl focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all" />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Audit description</label>
                                    <textarea rows="4" placeholder="Briefly specify the purpose of this expenditure..." className="w-full p-6 bg-gray-50 border border-gray-50 rounded-[2.5rem] font-bold text-sm focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all resize-none" />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Documentation Audit</label>
                                    <div className="border-2 border-dashed border-gray-100 rounded-[2.5rem] p-10 flex flex-col items-center group cursor-pointer hover:border-rose-300 hover:bg-rose-50/30 transition-all">
                                        <div className="p-4 bg-rose-50 text-rose-500 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                                            <Upload className="w-6 h-6" />
                                        </div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Drop evidence bundle (PDF/JPG)</p>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-6 bg-gray-900 text-white rounded-[2.5rem] font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-rose-600 transition-all shadow-rose-100"
                                >
                                    Authorize Flow Into Ledger
                                </button>
                            </form>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

        </div>
    );
};

export default ExpenseTracking;
