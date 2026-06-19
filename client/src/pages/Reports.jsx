import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FileText, User, GraduationCap, DollarSign, Calendar,
    Download, Printer, Filter, X, ChevronDown, CheckSquare, Square,
    PieChart, BarChart2, TrendingUp, Layers
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, PieChart as RePieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import toast from 'react-hot-toast';

// Mock Data
const REPORT_TYPES = [
    { id: 'academic', name: 'Academic Performance', icon: GraduationCap, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { id: 'attendance', name: 'Attendance Trends', icon: Calendar, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 'financial', name: 'Financial Reports', icon: DollarSign, color: 'text-orange-600', bg: 'bg-orange-50' },
    { id: 'department', name: 'Department Analytics', icon: Layers, color: 'text-blue-600', bg: 'bg-blue-50' },
];

const PERFORMANCE_DATA = [
    { name: 'Sem 1', avg: 78, top: 92 },
    { name: 'Sem 2', avg: 82, top: 94 },
    { name: 'Sem 3', avg: 80, top: 95 },
    { name: 'Sem 4', avg: 85, top: 96 },
    { name: 'Sem 5', avg: 83, top: 93 },
    { name: 'Sem 6', avg: 87, top: 98 },
];

const ATTENDANCE_DISTRIBUTION = [
    { name: '> 90%', value: 450, color: '#10B981' },
    { name: '75-90%', value: 300, color: '#3B82F6' },
    { name: '60-75%', value: 150, color: '#F59E0B' },
    { name: '< 60%', value: 50, color: '#EF4444' },
];

const DEPT_PERFORMANCE = [
    { dept: 'CS', pass: 95, fail: 5 },
    { dept: 'Mech', pass: 88, fail: 12 },
    { dept: 'Civil', pass: 92, fail: 8 },
    { dept: 'Elec', pass: 90, fail: 10 },
    { dept: 'MBA', pass: 98, fail: 2 },
];

const ReportCard = ({ title, value, subtitle, trend, icon: Icon, color, bg }) => (
    <motion.div
        whileHover={{ y: -4 }}
        className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between h-full"
    >
        <div className="flex justify-between items-start mb-4">
            <div className={`p-2.5 rounded-lg ${bg}`}>
                <Icon className={`w-5 h-5 ${color}`} />
            </div>
            {trend && (
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${trend >= 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                    {trend > 0 ? '+' : ''}{trend}%
                </span>
            )}
        </div>
        <div>
            <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
            <p className="text-sm font-medium text-gray-700 mt-1">{title}</p>
            <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
        </div>
    </motion.div>
);

const Reports = () => {
    const [activeReport, setActiveReport] = useState('academic');
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [isExporting, setIsExporting] = useState(false);

    // Filters
    const [filters, setFilters] = useState({
        department: 'All Departments',
        course: 'All Courses',
        semester: 'All Semesters',
        dateRange: 'This Academic Year'
    });

    const handleExport = (format) => {
        setIsExporting(true);
        toast.promise(
            new Promise((resolve) => setTimeout(resolve, 1500)),
            {
                loading: `Preparing ${format} Report...`,
                success: `${format} report ready for download`,
                error: 'Export failed.',
            }
        ).finally(() => setIsExporting(false));
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
                    <p className="text-sm text-gray-500 mt-1">Generate insights, track performance, and export data.</p>
                </div>
                <div className="flex gap-3 w-full lg:w-auto">
                    <button
                        onClick={() => setIsFilterOpen(!isFilterOpen)}
                        className={`flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium transition-all active:scale-95 ${isFilterOpen ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                    >
                        <Filter className="w-4 h-4" /> Filters
                    </button>
                    <div className="relative group flex-1 lg:flex-none">
                        <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition-all active:scale-95">
                            <Download className="w-4 h-4" /> Export
                        </button>
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 hidden group-hover:block z-10 p-1">
                            <button onClick={() => handleExport('PDF')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md">Download PDF</button>
                            <button onClick={() => handleExport('Excel')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md">Download CSV/Excel</button>
                            <button onClick={() => window.print()} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md flex items-center gap-2"><Printer className="w-3 h-3" /> Print View</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Collapsible Filter Panel */}
            <AnimatePresence>
                {isFilterOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-white border border-gray-200 rounded-xl shadow-sm"
                    >
                        <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Department</label>
                                <select
                                    className="w-full rounded-lg border-gray-300 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    value={filters.department}
                                    onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                                >
                                    <option>All Departments</option>
                                    <option>Computer Science</option>
                                    <option>Mechanical</option>
                                    <option>Business</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Course</label>
                                <select
                                    className="w-full rounded-lg border-gray-300 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    value={filters.course}
                                    onChange={(e) => setFilters({ ...filters, course: e.target.value })}
                                >
                                    <option>All Courses</option>
                                    <option>B.Tech</option>
                                    <option>MBA</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Semester</label>
                                <select
                                    className="w-full rounded-lg border-gray-300 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    value={filters.semester}
                                    onChange={(e) => setFilters({ ...filters, semester: e.target.value })}
                                >
                                    <option>All Semesters</option>
                                    <option>Sem 1</option>
                                    <option>Sem 2</option>
                                    <option>Sem 3</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Time Period</label>
                                <select
                                    className="w-full rounded-lg border-gray-300 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    value={filters.dateRange}
                                    onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                                >
                                    <option>This Academic Year</option>
                                    <option>Last Semester</option>
                                    <option>Last 30 Days</option>
                                </select>
                            </div>
                        </div>
                        <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex justify-end">
                            <button className="text-sm text-indigo-600 font-medium hover:underline mr-4" onClick={() => setFilters({ department: 'All Departments', course: 'All Courses', semester: 'All Semesters', dateRange: 'This Academic Year' })}>Reset</button>
                            <button className="bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm">Apply Filters</button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Report Categories */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {REPORT_TYPES.map((type) => (
                    <button
                        key={type.id}
                        onClick={() => setActiveReport(type.id)}
                        className={`
                            relative overflow-hidden group flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200
                            ${activeReport === type.id
                                ? 'bg-white border-indigo-600 shadow-md ring-1 ring-indigo-600'
                                : 'bg-white border-gray-200 hover:border-indigo-300 hover:shadow-sm'}
                        `}
                    >
                        <div className={`p-3 rounded-full mb-3 transition-transform group-hover:scale-110 ${type.bg}`}>
                            <type.icon className={`w-6 h-6 ${type.color}`} />
                        </div>
                        <span className={`text-sm font-bold ${activeReport === type.id ? 'text-indigo-900' : 'text-gray-700'}`}>{type.name}</span>
                        {activeReport === type.id && (
                            <motion.div
                                layoutId="activeReportIndicator"
                                className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600"
                            />
                        )}
                    </button>
                ))}
            </div>

            {/* Dashboard Content */}
            <motion.div
                key={activeReport}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
            >
                {activeReport === 'academic' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <ReportCard
                                title="Overall Pass Rate"
                                value="94.2%"
                                subtitle="Across all courses"
                                trend={1.5}
                                icon={TrendingUp}
                                color="text-emerald-600"
                                bg="bg-emerald-50"
                            />
                            <ReportCard
                                title="Average GPA"
                                value="3.4/4.0"
                                subtitle="Slight improvement"
                                trend={0.2}
                                icon={GraduationCap}
                                color="text-indigo-600"
                                bg="bg-indigo-50"
                            />
                            <ReportCard
                                title="Students at Risk"
                                value="45"
                                subtitle="GPA < 2.0"
                                trend={-5}
                                icon={User}
                                color="text-red-600"
                                bg="bg-red-50"
                            />
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">Performance Trends (Avg vs Top GPA)</h3>
                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={PERFORMANCE_DATA}>
                                        <defs>
                                            <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                            </linearGradient>
                                            <linearGradient id="colorTop" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} />
                                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                        <Area type="monotone" dataKey="avg" stroke="#6366f1" fillOpacity={1} fill="url(#colorAvg)" name="Average Score" strokeWidth={2} />
                                        <Area type="monotone" dataKey="top" stroke="#10b981" fillOpacity={1} fill="url(#colorTop)" name="Top Score" strokeWidth={2} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                )}

                {activeReport === 'attendance' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">Attendance Distribution</h3>
                            <div className="h-64 relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RePieChart>
                                        <Pie
                                            data={ATTENDANCE_DISTRIBUTION}
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {ATTENDANCE_DISTRIBUTION.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </RePieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                    <span className="text-3xl font-bold text-gray-900">92%</span>
                                    <span className="text-xs text-gray-500">Avg Attendance</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mt-4">
                                {ATTENDANCE_DISTRIBUTION.map((item) => (
                                    <div key={item.name} className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                        <span className="text-sm text-gray-600">{item.name}</span>
                                        <span className="text-xs font-bold text-gray-900 ml-auto">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-4">Low Attendance Alert</h4>
                                <div className="space-y-3">
                                    {[
                                        { name: 'John Doe', class: 'CS - Sem 4', att: '45%' },
                                        { name: 'Jane Smith', class: 'MBA - Sem 2', att: '52%' },
                                        { name: 'Mike Ross', class: 'Mech - Sem 6', att: '58%' },
                                    ].map((student, i) => (
                                        <div key={i} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
                                            <div>
                                                <p className="font-semibold text-gray-900 text-sm">{student.name}</p>
                                                <p className="text-xs text-gray-500">{student.class}</p>
                                            </div>
                                            <span className="font-bold text-red-600">{student.att}</span>
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full mt-4 text-sm text-indigo-600 font-medium hover:text-indigo-800">View All At-Risk Students</button>
                            </div>
                        </div>
                    </div>
                )}

                {activeReport === 'department' && (
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Department-wise Pass Rate</h3>
                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={DEPT_PERFORMANCE} layout="vertical" barSize={20}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                                    <XAxis type="number" axisLine={false} tickLine={false} domain={[0, 100]} />
                                    <YAxis dataKey="dept" type="category" axisLine={false} tickLine={false} width={60} />
                                    <Tooltip cursor={{ fill: '#F9FAFB' }} contentStyle={{ borderRadius: '8px', border: 'none' }} />
                                    <Bar dataKey="pass" stackId="a" fill="#10B981" radius={[0, 4, 4, 0]} name="Pass %" />
                                    <Bar dataKey="fail" stackId="a" fill="#EF4444" radius={[0, 4, 4, 0]} name="Fail %" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default Reports;
