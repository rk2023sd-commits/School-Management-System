import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    DollarSign,
    TrendingUp,
    PieChart as LucidePieChart,
    ArrowUpRight,
    ArrowDownRight,
    Download,
    Printer,
    Filter,
    CreditCard,
    Briefcase,
    GraduationCap,
    AlertCircle,
    Wallet,
    FileText,
    Calendar,
    ChevronDown
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, AreaChart, Area,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import toast from 'react-hot-toast';

const REVENUE_EXPENSE_DATA = [
    { month: 'Jan', revenue: 45000, expense: 32000 },
    { month: 'Feb', revenue: 52000, expense: 34000 },
    { month: 'Mar', revenue: 48000, expense: 31000 },
    { month: 'Apr', revenue: 61000, expense: 38000 },
    { month: 'May', revenue: 55000, expense: 35000 },
    { month: 'Jun', revenue: 67000, expense: 40000 },
];

const DEPT_INCOME = [
    { name: 'Computer Sci', value: 350000, color: '#6366f1' },
    { name: 'Mechanical', value: 210000, color: '#10b981' },
    { name: 'Electrical', value: 185000, color: '#f59e0b' },
    { name: 'Civil Eng', value: 140000, color: '#f43f5e' },
    { name: 'Management', value: 280000, color: '#ec4899' },
];

const YEARLY_TREND = [
    { year: '2020', amount: 850000 },
    { year: '2021', amount: 980000 },
    { year: '2022', amount: 1150000 },
    { year: '2023', amount: 1320000 },
    { year: '2024', amount: 1450000 },
];

const SEMESTER_REVENUE = [
    { semester: 'Odd Sem 2023', revenue: 680000, expense: 420000, profit: 260000 },
    { semester: 'Even Sem 2024', revenue: 770000, expense: 480000, profit: 290000 },
];

const CountUp = ({ to, prefix = "", suffix = "", decimals = 0 }) => {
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
    return <span>{prefix}{count.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
};

const DirectorFinance = () => {
    const [timeframe, setTimeframe] = useState('Yearly');
    const [isPrinting, setIsPrinting] = useState(false);

    const handlePrint = () => {
        setIsPrinting(true);
        window.print();
        setTimeout(() => setIsPrinting(false), 2000);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-16 print:p-0">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 print:hidden">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-emerald-600 rounded-[1.5rem] shadow-xl shadow-emerald-100">
                        <Wallet className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Financial Intelligence</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest leading-none">Institutional Revenue & Fiscal Audit</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-600 hover:text-indigo-600 transition-all shadow-sm"
                    >
                        <Printer className="w-4 h-4" /> Print Summary
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-black transition-all shadow-xl">
                        <Download className="w-4 h-4" /> Export Audit
                    </button>
                </div>
            </div>

            {/* Print Header (Only visible when printing) */}
            <div className="hidden print:block text-center border-b-2 border-gray-100 pb-8 mb-10">
                <h1 className="text-3xl font-black uppercase text-gray-900">Institutional Financial Audit Report</h1>
                <p className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-widest">Confidential • Academic Year 2023-24</p>
            </div>

            {/* KPI Section */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
                {[
                    { label: 'Total Revenue', val: 1450000, prefix: '$', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Salary Expense', val: 560000, prefix: '$', icon: Briefcase, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { label: 'Scholarships', val: 125000, prefix: '$', icon: GraduationCap, color: 'text-purple-600', bg: 'bg-purple-50' },
                    { label: 'Pending Fees', val: 84000, prefix: '$', icon: CreditCard, color: 'text-rose-600', bg: 'bg-rose-50' },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        className="bg-white p-6 rounded-[2.5rem] shadow-soft border border-gray-100 flex flex-col justify-between h-48 group hover:shadow-card transition-all"
                    >
                        <div className="flex justify-between items-start">
                            <div className={`p-4 rounded-2xl ${stat.bg}`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase">
                                <TrendingUp className="w-3 h-3" /> +12%
                            </div>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                            <h3 className="text-3xl font-black text-gray-900 tracking-tighter">
                                <CountUp to={stat.val} prefix={stat.prefix} />
                            </h3>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Revenue vs Expense (Left) */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-8 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100"
                >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Revenue/Expense Correlation</h2>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Monthly Operational Flow Audit</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                                <span className="text-[9px] font-black text-gray-400 uppercase">Revenue</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                                <span className="text-[9px] font-black text-gray-400 uppercase">Expense</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={REVENUE_EXPENSE_DATA} barGap={10}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dy={15} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dx={-15} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '25px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)' }}
                                    cursor={{ fill: 'transparent' }}
                                />
                                <Bar dataKey="revenue" name="Revenue" fill="#10b981" radius={[8, 8, 0, 0]} barSize={24} />
                                <Bar dataKey="expense" name="Expense" fill="#f43f5e" radius={[8, 8, 0, 0]} barSize={24} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Dept Income Breakdown (Right) */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-4 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100 flex flex-col"
                >
                    <h2 className="text-xl font-black text-gray-900 tracking-tight mb-2">Income Source Index</h2>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-8">Departmental Contribution Breakdown</p>

                    <div className="flex-1 min-h-[250px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={DEPT_INCOME}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {DEPT_INCOME.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-2xl font-black text-gray-900">$1.1M</span>
                            <span className="text-[8px] font-black text-gray-400 uppercase">Core Depts</span>
                        </div>
                    </div>

                    <div className="mt-8 space-y-3">
                        {DEPT_INCOME.slice(0, 3).map((dept) => (
                            <div key={dept.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: dept.color }} />
                                    <span className="text-[10px] font-bold text-gray-600 uppercase">{dept.name}</span>
                                </div>
                                <span className="text-[10px] font-black text-gray-900">${(dept.value / 1000).toFixed(0)}K</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Growth Trend & Semester Audit */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Yearly Growth Trend (Left) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="lg:col-span-5 bg-gray-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <TrendingUp className="w-24 h-24" />
                    </div>
                    <div className="relative z-10 flex flex-col h-full">
                        <h2 className="text-2xl font-black tracking-tight mb-2">Institutional Velocity</h2>
                        <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-10">4-Year Strategic Revenue Growth</p>

                        <div className="flex-1 h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={YEARLY_TREND}>
                                    <defs>
                                        <linearGradient id="colorTrend" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="year" hide />
                                    <Tooltip
                                        contentStyle={{ background: '#111827', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Area type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorTrend)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-8 flex justify-between items-end">
                            <div>
                                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Growth Factor</p>
                                <p className="text-2xl font-black text-white">x1.72 <span className="text-xs text-emerald-400 ml-1">Peak</span></p>
                            </div>
                            <div className="text-right">
                                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Next Target</p>
                                <p className="text-2xl font-black text-white">$1.8M</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Semester Summary Table (Right) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="lg:col-span-7 bg-white p-10 rounded-[3rem] shadow-soft border border-gray-100 flex flex-col"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                            <FileText className="w-7 h-7 text-indigo-600" /> Semester Audit
                        </h2>
                        <button className="text-[10px] font-black text-indigo-600 hover:underline uppercase tracking-widest">Detailed Ledger</button>
                    </div>

                    <div className="space-y-4">
                        {SEMESTER_REVENUE.map((sem, i) => (
                            <div key={i} className="p-8 rounded-[2rem] bg-gray-50/50 border border-gray-100 hover:bg-white hover:shadow-card transition-all group">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex items-center gap-6">
                                        <div className="w-14 h-14 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-indigo-600 transition-colors shadow-sm">
                                            <Calendar className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-black text-gray-900 tracking-tight">{sem.semester}</h4>
                                            <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Fiscal Status: Active</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-10">
                                        <div className="text-right">
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Net Profit</p>
                                            <p className="text-lg font-black text-emerald-600">${sem.profit / 1000}K</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Rev/Exp Ratio</p>
                                            <p className="text-lg font-black text-gray-900">{(sem.revenue / sem.expense).toFixed(2)}</p>
                                        </div>
                                        <div className="p-3 bg-white rounded-xl text-gray-300 group-hover:text-indigo-600 transition-colors cursor-pointer">
                                            <ChevronDown className="w-5 h-5" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-auto pt-8 flex items-center gap-4 text-[10px] font-bold text-orange-600 uppercase tracking-[0.1em] border-t border-gray-50">
                        <AlertCircle className="w-4 h-4" /> Reports are synchronized with Accountant Ledger (Global Sync: 2min ago)
                    </div>
                </motion.div>
            </div>

        </div>
    );
};

export default DirectorFinance;
