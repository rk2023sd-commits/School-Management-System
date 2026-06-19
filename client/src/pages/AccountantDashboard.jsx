import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    DollarSign,
    ArrowUpRight,
    ArrowDownRight,
    CreditCard,
    Wallet,
    Briefcase,
    TrendingUp,
    Search,
    Filter,
    Download,
    PieChart as LucidePieChart,
    Clock,
    CheckCircle2,
    AlertCircle,
    ChevronRight,
    ArrowRight,
    Building2,
    LayoutDashboard
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, AreaChart, Area,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import toast from 'react-hot-toast';

const REVENUE_EXPENSE_DATA = [
    { month: 'Sep', revenue: 65000, expense: 42000 },
    { month: 'Oct', revenue: 72000, expense: 45000 },
    { month: 'Nov', revenue: 58000, expense: 38000 },
    { month: 'Dec', revenue: 84000, expense: 52000 },
    { month: 'Jan', revenue: 95000, expense: 48000 },
    { month: 'Feb', revenue: 110000, expense: 55000 },
];

const DEPT_INCOME = [
    { name: 'Computer Sci', value: 45000, color: '#2563eb' },
    { name: 'Mechanical', value: 32000, color: '#0ea5e9' },
    { name: 'Electrical', value: 28000, color: '#06b6d4' },
    { name: 'Civil Eng', value: 25000, color: '#10b981' },
    { name: 'Management', value: 40000, color: '#3b82f6' },
];

const RECENT_TRANSACTIONS = [
    { id: 'TXN-9021', type: 'Credit', category: 'Fee Collection', amount: 1200, user: 'Sarah Connor', date: '10 min ago', status: 'Completed' },
    { id: 'TXN-9022', type: 'Debit', category: 'Utility Bill', amount: 450, user: 'Energy Corp', date: '45 min ago', status: 'Completed' },
    { id: 'TXN-9023', type: 'Debit', category: 'Salary', amount: 3500, user: 'Dr. John Smith', date: '2 hours ago', status: 'Processing' },
    { id: 'TXN-9024', type: 'Credit', category: 'Library Fine', amount: 15, user: 'Alex Stone', date: '3 hours ago', status: 'Completed' },
    { id: 'TXN-9025', type: 'Credit', category: 'Hostel Fee', amount: 850, user: 'Mike Ross', date: '5 hours ago', status: 'Completed' },
];

const PENDING_DUES = [
    { name: 'Mechanical Batch B', amount: 12400, count: 8, priority: 'High' },
    { name: 'CS Semester 4', amount: 8500, count: 5, priority: 'Medium' },
    { name: 'Civil Final Year', amount: 15200, count: 12, priority: 'Critical' },
];

const CountUp = ({ to, prefix = "$", decimals = 0 }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        let start = 0;
        const duration = 2000;
        const increment = to / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= to) {
                setCount(to);
                clearInterval(timer);
            } else {
                setCount(start);
            }
        }, 16);
        return () => clearInterval(timer);
    }, [to]);
    return <span>{prefix}{count.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span>;
};

const AccountantDashboard = () => {
    const [isExporting, setIsExporting] = useState(false);

    const handleExport = () => {
        setIsExporting(true);
        setTimeout(() => {
            setIsExporting(false);
            toast.success("Accounts Summary Exported", {
                icon: '📈',
                style: { borderRadius: '15px', background: '#1e293b', color: '#fff' }
            });
        }, 1500);
    };

    const kpiData = [
        { title: 'Fees Collected (Month)', val: 110000, change: '+18%', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-50' },
        { title: 'Total Pending Fees', val: 45000, change: '-5.2%', icon: AlertCircle, color: 'text-blue-500', bg: 'bg-blue-50' },
        { title: 'Total Expenses', val: 55000, change: '+12%', icon: CreditCard, color: 'text-rose-500', bg: 'bg-rose-50' },
        { title: 'Net Balance', val: 565000, change: '+8.4%', icon: Wallet, color: 'text-blue-600', bg: 'bg-blue-50' },
        { title: 'Salary Paid', val: 320000, change: 'Sync', icon: Briefcase, color: 'text-cyan-500', bg: 'bg-cyan-50' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-16">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-blue-600 rounded-[1.5rem] shadow-xl shadow-blue-100">
                        <Wallet className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Accounts Hub</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest leading-none underline decoration-blue-500 decoration-2 underline-offset-4">Fiscal Oversight & Revenue Management</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-600 hover:text-blue-600 transition-all shadow-sm">
                        <Filter className="w-4 h-4" /> Filter Range
                    </button>
                    <button
                        onClick={handleExport}
                        disabled={isExporting}
                        className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl"
                    >
                        {isExporting ? <Clock className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                        {isExporting ? 'Generating...' : 'Export Ledger'}
                    </button>
                </div>
            </div>

            {/* KPI Cards Row */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6"
            >
                {kpiData.map((stat, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        whileHover={{ y: -8, scale: 1.02 }}
                        className="bg-white p-6 rounded-[2.5rem] shadow-soft border border-gray-100 flex flex-col justify-between h-48 group transition-all duration-300"
                    >
                        <div className="flex justify-between items-start">
                            <div className={`p-4 rounded-2xl ${stat.bg} transition-transform group-hover:scale-110 shadow-sm`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <div className={`flex items-center gap-1 text-[10px] font-black ${stat.change.startsWith('+') ? 'text-emerald-500 bg-emerald-50' : stat.change === 'Sync' ? 'text-cyan-500 bg-cyan-50' : 'text-rose-500 bg-rose-50'} px-2 py-0.5 rounded uppercase`}>
                                {stat.change.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : stat.change.startsWith('-') ? <ArrowDownRight className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />} {stat.change}
                            </div>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.title}</p>
                            <h3 className="text-3xl font-black text-gray-900 tracking-tighter">
                                <CountUp to={stat.val} />
                            </h3>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Revenue vs Expense (Left) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="lg:col-span-8 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100"
                >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight italic">Fiscal Correlation</h2>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Monthly Revenue Streams vs Expenditure Flow</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                                <span className="text-[9px] font-black text-gray-400 uppercase">Revenue</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                                <span className="text-[9px] font-black text-gray-400 uppercase">Expense</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={REVENUE_EXPENSE_DATA} barGap={12}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dy={15} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dx={-15} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '25px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)' }}
                                    cursor={{ fill: 'transparent' }}
                                />
                                <Bar dataKey="revenue" name="Revenue" fill="#3b82f6" radius={[12, 12, 0, 0]} barSize={28} />
                                <Bar dataKey="expense" name="Expense" fill="#10b981" radius={[12, 12, 0, 0]} barSize={28} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Dept Breakdown (Right) */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-4 bg-gray-900 p-10 rounded-[3rem] text-white shadow-2xl flex flex-col items-center text-center relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Building2 className="w-24 h-24" />
                    </div>
                    <div className="relative z-10 w-full h-full flex flex-col">
                        <h2 className="text-xl font-black tracking-tight mb-2 uppercase">Income breakdown</h2>
                        <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-10 italic">Source optimization by Department</p>

                        <div className="flex-1 min-h-[250px] relative w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={DEPT_INCOME}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={65}
                                        outerRadius={95}
                                        paddingAngle={8}
                                        dataKey="value"
                                    >
                                        {DEPT_INCOME.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-2xl font-black text-white">$175K</span>
                                <span className="text-[8px] font-black text-blue-400 uppercase">Total Intake</span>
                            </div>
                        </div>

                        <div className="mt-8 space-y-3 text-left w-full">
                            {DEPT_INCOME.slice(0, 3).map((dept) => (
                                <div key={dept.name} className="flex items-center justify-between group cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: dept.color }} />
                                        <span className="text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors uppercase tracking-widest">{dept.name}</span>
                                    </div>
                                    <span className="text-xs font-black text-white">$ {dept.value.toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Transactions & Pending Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Recent Transactions (Left) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="lg:col-span-8 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3 italic">
                            <Clock className="w-7 h-7 text-blue-600" /> Recent Activity
                        </h2>
                        <button className="text-[10px] font-black text-blue-600 hover:underline uppercase tracking-widest">View All Log</button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-50">
                                    <th className="text-left pb-4 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Transaction Details</th>
                                    <th className="text-left pb-4 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Entity</th>
                                    <th className="text-left pb-4 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Amount</th>
                                    <th className="text-left pb-4 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {RECENT_TRANSACTIONS.map((txn, idx) => (
                                    <tr key={idx} className="group hover:bg-blue-50/50 transition-all rounded-2xl">
                                        <td className="py-5 px-4">
                                            <div>
                                                <p className="text-sm font-black text-gray-900 tracking-tight">{txn.category}</p>
                                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{txn.id} • {txn.date}</p>
                                            </div>
                                        </td>
                                        <td className="py-5 px-4">
                                            <p className="text-xs font-black text-gray-700 uppercase">{txn.user}</p>
                                        </td>
                                        <td className="py-5 px-4 font-black">
                                            <span className={`text-sm ${txn.type === 'Credit' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                                {txn.type === 'Credit' ? '+' : '-'} ${txn.amount}
                                            </span>
                                        </td>
                                        <td className="py-5 px-4">
                                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${txn.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                                                {txn.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* Pending Dues Spotlight (Right) */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="lg:col-span-4 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100 flex flex-col"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                            <AlertCircle className="w-7 h-7 text-blue-500" /> Pending Dues
                        </h2>
                    </div>

                    <div className="flex-1 space-y-4">
                        {PENDING_DUES.map((due, i) => (
                            <div key={i} className="p-6 bg-gray-50 rounded-[2rem] border border-gray-50 group hover:bg-white hover:shadow-card hover:border-blue-100 transition-all cursor-pointer">
                                <div className="flex justify-between items-start mb-3">
                                    <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-[0.2em] transform -rotate-1 group-hover:rotate-0 transition-transform ${due.priority === 'Critical' ? 'bg-rose-500 text-white shadow-xl shadow-rose-100' :
                                        due.priority === 'High' ? 'bg-blue-600 text-white shadow-xl shadow-blue-100' :
                                            'bg-emerald-500 text-white'
                                        }`}>
                                        {due.priority} Focus
                                    </span>
                                    <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-blue-600 group-hover:scale-110 shadow-sm transition-transform">
                                        <ArrowRight className="w-5 h-5" />
                                    </div>
                                </div>
                                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight italic">{due.name}</h4>
                                <div className="mt-4 flex justify-between items-end">
                                    <div>
                                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Total Dues</p>
                                        <p className="text-lg font-black text-blue-600">$ {due.amount.toLocaleString()}</p>
                                    </div>
                                    <p className="text-[10px] font-bold text-gray-400 italic mb-1">{due.count} Students Pending</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 p-5 bg-blue-600 rounded-[2rem] shadow-2xl shadow-blue-200 text-center group cursor-pointer overflow-hidden relative">
                        <motion.div
                            className="absolute inset-0 bg-white/10 origin-left"
                            initial={{ scaleX: 0 }}
                            whileHover={{ scaleX: 1 }}
                        />
                        <span className="relative z-10 text-[10px] font-black text-white uppercase tracking-[0.3em]">Launch Collection Hub</span>
                    </div>
                </motion.div>
            </div>

        </div>
    );
};

export default AccountantDashboard;
