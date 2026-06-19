import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import {
    Users, Briefcase, Building, BookOpen, DollarSign, TrendingUp,
    AlertCircle, CheckCircle, Clock, Calendar, ChevronRight
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';

// --- Components ---

const AnimatedCounter = ({ value }) => {
    const spring = useSpring(0, { bounce: 0, duration: 2000 });
    const displayValue = useTransform(spring, (current) => Math.floor(current).toLocaleString());

    useEffect(() => {
        spring.set(value);
    }, [value, spring]);

    return <motion.span>{displayValue}</motion.span>;
};

const KPICard = ({ title, value, icon: Icon, color, trend }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group"
    >
        <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity`}>
            <Icon className={`w-24 h-24 ${color}`} />
        </div>
        <div className="relative z-10">
            <div className={`p-3 rounded-xl w-fit ${color.replace('text-', 'bg-').replace('600', '50')} mb-4`}>
                <Icon className={`w-6 h-6 ${color}`} />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">
                <AnimatedCounter value={value} />
            </h3>
            <p className="text-sm font-medium text-gray-500">{title}</p>
            {trend && (
                <div className="flex items-center gap-1 mt-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${trend >= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                        {trend > 0 ? '+' : ''}{trend}%
                    </span>
                    <span className="text-xs text-gray-400">vs last month</span>
                </div>
            )}
        </div>
    </motion.div>
);

// --- Mock Data ---

const DEPT_DATA = [
    { name: 'Computer Science', students: 450, color: '#6366f1' },
    { name: 'Mechanical', students: 320, color: '#8b5cf6' },
    { name: 'Electrical', students: 280, color: '#ec4899' },
    { name: 'Civil', students: 250, color: '#10b981' },
    { name: 'Business', students: 380, color: '#f59e0b' },
];

const ADMISSION_TREND = [
    { month: 'Jan', count: 45 },
    { month: 'Feb', count: 52 },
    { month: 'Mar', count: 38 },
    { month: 'Apr', count: 65 },
    { month: 'May', count: 85 },
    { month: 'Jun', count: 120 },
];

const FINANCE_OVERVIEW = [
    { month: 'Jan', income: 45000, expense: 32000 },
    { month: 'Feb', income: 52000, expense: 35000 },
    { month: 'Mar', income: 48000, expense: 42000 },
    { month: 'Apr', income: 61000, expense: 38000 },
    { month: 'May', income: 55000, expense: 30000 },
    { month: 'Jun', income: 67000, expense: 45000 },
];

// Helper to determine activity icon
const getActivityIcon = (desc) => {
    const d = desc.toLowerCase();
    if (d.includes('student') || d.includes('admission')) return Users;
    if (d.includes('fee') || d.includes('payment') || d.includes('collected')) return DollarSign;
    if (d.includes('course') || d.includes('subject') || d.includes('curriculum')) return BookOpen;
    if (d.includes('faculty') || d.includes('teacher')) return Briefcase;
    return Calendar;
};

// Helper to determine activity color
const getActivityColor = (desc) => {
    const d = desc.toLowerCase();
    if (d.includes('student') || d.includes('admission')) return 'bg-blue-100 text-blue-600';
    if (d.includes('fee') || d.includes('payment') || d.includes('collected')) return 'bg-green-100 text-green-600';
    if (d.includes('course') || d.includes('subject') || d.includes('curriculum')) return 'bg-purple-100 text-purple-600';
    if (d.includes('faculty') || d.includes('teacher')) return 'bg-indigo-100 text-indigo-600';
    return 'bg-orange-100 text-orange-600';
};

// --- Dashboard ---

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalStudents: 2850,
        totalFaculty: 145,
        totalDepts: 8,
        totalCourses: 42,
        feesCollected: 125000,
        feesPending: 15200,
        trends: { students: 12, faculty: 4, courses: 2, collected: 15, pending: -5 }
    });
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const loadDashboardData = async () => {
            try {
                const [resStats, resActivities] = await Promise.all([
                    api.getStats(),
                    api.getActivities()
                ]);
                if (isMounted) {
                    setStats(resStats);
                    setActivities(resActivities);
                    setLoading(false);
                }
            } catch (err) {
                console.error('Error loading dashboard data:', err);
                if (isMounted) setLoading(false);
            }
        };
        loadDashboardData();
        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <p className="text-sm text-gray-500 mt-1">Welcome back, Administrator. Here's what's happening today.</p>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                <KPICard title="Total Students" value={stats.totalStudents} icon={Users} color="text-indigo-600" trend={stats.trends.students} />
                <KPICard title="Total Faculty" value={stats.totalFaculty} icon={Briefcase} color="text-purple-600" trend={stats.trends.faculty} />
                <KPICard title="Departments" value={stats.totalDepts} icon={Building} color="text-pink-600" />
                <KPICard title="Active Courses" value={stats.totalCourses} icon={BookOpen} color="text-emerald-600" trend={stats.trends.courses} />
                <KPICard title="Fees Collected" value={stats.feesCollected} icon={DollarSign} color="text-blue-600" trend={stats.trends.collected} />
                <KPICard title="Pending Fees" value={stats.feesPending} icon={Clock} color="text-orange-600" trend={stats.trends.pending} />
            </div>

            {/* Charts Section 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Admission Trends */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Admission Trends</h3>
                        <select className="text-xs border-gray-200 rounded-lg text-gray-500 focus:ring-indigo-500">
                            <option>Last 6 Months</option>
                            <option>This Year</option>
                        </select>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={ADMISSION_TREND}>
                                <defs>
                                    <linearGradient id="colorAdmissions" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ color: '#1f2937' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="count"
                                    stroke="#6366f1"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorAdmissions)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Department Distribution */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Students by Department</h3>
                    <div className="h-64 relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={DEPT_DATA}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="students"
                                >
                                    {DEPT_DATA.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-3xl font-bold text-gray-900">2.8k</span>
                            <span className="text-xs text-gray-500 uppercase tracking-widest">Total</span>
                        </div>
                    </div>
                    <div className="mt-4 space-y-3">
                        {DEPT_DATA.slice(0, 4).map((dept) => (
                            <div key={dept.name} className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }} />
                                    <span className="text-gray-600">{dept.name}</span>
                                </div>
                                <span className="font-semibold text-gray-900">{dept.students}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Charts Section 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Finance Overview */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Financial Overview</h3>
                        <div className="flex items-center gap-2">
                            <span className="text-xs flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Income</span>
                            <span className="text-xs flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500"></div> Expense</span>
                        </div>
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={FINANCE_OVERVIEW} barSize={20}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                                <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '8px', border: 'none' }} />
                                <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Activities */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activities</h3>
                    <div className="flow-root">
                        {activities.length > 0 ? (
                            <ul className="-mb-8">
                                {activities.map((activity, activityIdx) => {
                                    const IconComponent = getActivityIcon(activity.action);
                                    const colorClasses = getActivityColor(activity.action);
                                    return (
                                        <li key={activityIdx}>
                                            <div className="relative pb-8">
                                                {activityIdx !== activities.length - 1 ? (
                                                    <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                                                ) : null}
                                                <div className="relative flex space-x-3">
                                                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${colorClasses}`}>
                                                        <IconComponent className="w-4 h-4" />
                                                    </div>
                                                    <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                                        <div>
                                                            <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                                                            <p className="text-xs text-gray-500">{activity.action}</p>
                                                        </div>
                                                        <div className="whitespace-nowrap text-right text-xs text-gray-500">
                                                            {activity.time}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        ) : (
                            <div className="text-center py-8 text-gray-500 text-sm">No recent activities.</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
