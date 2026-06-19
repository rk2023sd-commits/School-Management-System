import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    BookOpen, Clock, Calendar, CheckCircle,
    AlertCircle, TrendingUp, Award, User,
    Bell, ChevronRight, Bookmark, CreditCard,
    MapPin, GraduationCap, Monitor, Zap
} from 'lucide-react';

const STUDENT_DATA = {
    name: "Alex Thompson",
    photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&h=256&auto=format&fit=crop",
    rollNumber: "2024CS108",
    department: "Computer Science & Engineering",
    course: "B.Tech Specialization in AI/ML",
    semester: "4th Semester",
    attendance: 85,
    stats: {
        totalSubjects: 6,
        upcomingExams: 2,
        pendingAssignments: 3,
        feeDue: "$1,200"
    }
};

const UPCOMING_CLASSES = [
    { id: 1, subject: "Machine Learning", time: "09:00 AM - 10:30 AM", room: "LT-402", faculty: "Dr. Sarah Miller", type: "Lecture" },
    { id: 2, subject: "Database Systems", time: "11:00 AM - 12:30 PM", room: "Lab-2", faculty: "Prof. Robert Chen", type: "Lab" },
    { id: 3, subject: "Computer Networks", time: "02:00 PM - 03:30 PM", room: "LT-201", faculty: "Dr. James Wilson", type: "Lecture" },
];

const ANNOUNCEMENTS = [
    { id: 1, title: "Mid-Semester Examination Schedule", date: "Oct 12, 2023", priority: "high", content: "The mid-semester examinations for the 4th semester will commence from October 25th. Please check the portal for the detailed schedule." },
    { id: 2, title: "Hackathon Registration Open", date: "Oct 10, 2023", priority: "medium", content: "Annual Tech-Nova Hackathon is here! Register your teams by the end of this week to participate in the 48-hour event." },
    { id: 3, title: "Library Hours Extended", date: "Oct 08, 2023", priority: "low", content: "Good news! The central library will now remain open until midnight during exam weeks." },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, duration: 0.5 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const AttendanceRing = ({ percentage }) => {
    const radius = 60;
    const stroke = 8;
    const normalizedRadius = radius - stroke * 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center">
            <svg
                height={radius * 2}
                width={radius * 2}
                className="transform -rotate-90"
            >
                {/* Background Ring */}
                <circle
                    stroke="#F3F4F6"
                    fill="transparent"
                    strokeWidth={stroke}
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                />
                {/* Progress Ring */}
                <motion.circle
                    stroke="#6366f1"
                    fill="transparent"
                    strokeWidth={stroke}
                    strokeDasharray={circumference + ' ' + circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                    strokeLinecap="round"
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-black text-gray-900 leading-none">{percentage}%</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Present</span>
            </div>
        </div>
    );
};

const StudentDashboard = () => {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8 max-w-7xl mx-auto"
        >
            {/* Upper Section: Profile & Main Highlights */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

                {/* Profile Card */}
                <motion.div
                    variants={itemVariants}
                    className="xl:col-span-8 bg-white rounded-[2rem] p-8 shadow-soft border border-gray-100 relative overflow-hidden group hover:shadow-card transition-all duration-500"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/50 rounded-bl-full -mr-20 -mt-20 group-hover:scale-110 transition-transform duration-700"></div>

                    <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
                        {/* Photo Container */}
                        <div className="relative">
                            <div className="w-40 h-40 rounded-3xl overflow-hidden border-4 border-white shadow-lg ring-1 ring-gray-100">
                                <img
                                    src={STUDENT_DATA.photo}
                                    alt={STUDENT_DATA.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-2 -right-2 bg-indigo-600 p-2.5 rounded-2xl shadow-lg border-4 border-white">
                                <Zap className="w-5 h-5 text-white fill-white" />
                            </div>
                        </div>

                        {/* Info Section */}
                        <div className="flex-1 text-center md:text-left space-y-4">
                            <div>
                                <h1 className="text-3xl font-black text-gray-900 tracking-tight">{STUDENT_DATA.name}</h1>
                                <p className="text-indigo-600 font-bold tracking-wide mt-1 uppercase text-sm">Roll No: {STUDENT_DATA.rollNumber}</p>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4 border-t border-gray-100">
                                <div>
                                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Department</p>
                                    <p className="text-sm font-bold text-gray-700 mt-1">{STUDENT_DATA.department}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Course</p>
                                    <p className="text-sm font-bold text-gray-700 mt-1">{STUDENT_DATA.course}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Semester</p>
                                    <p className="text-sm font-bold text-indigo-600 mt-1">{STUDENT_DATA.semester}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Attendance Card */}
                <motion.div
                    variants={itemVariants}
                    className="xl:col-span-4 bg-white rounded-[2rem] p-8 shadow-soft border border-gray-100 flex flex-col items-center justify-center hover:shadow-card transition-all duration-500"
                >
                    <h3 className="text-lg font-black text-gray-900 mb-6 uppercase tracking-wider text-center">Semester Attendance</h3>
                    <AttendanceRing percentage={STUDENT_DATA.attendance} />
                    <div className="mt-6 text-center">
                        <p className="text-sm font-bold text-emerald-600 bg-emerald-50 px-4 py-1.5 rounded-full inline-block">
                            Condition: Good
                        </p>
                        <p className="text-xs text-gray-400 mt-3 font-medium">Keep it above 75% to sit for exams</p>
                    </div>
                </motion.div>
            </div>

            {/* Quick Stats Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "Total Subjects", value: STUDENT_DATA.stats.totalSubjects, sub: "Fall 2023", icon: BookOpen, color: "text-blue-600", bg: "bg-blue-50", path: "/my-courses" },
                    { label: "GPA", value: "3.8", sub: "Last Sem Result", icon: Award, color: "text-purple-600", bg: "bg-purple-50", path: "/grades" },
                    { label: "Upcoming Exams", value: STUDENT_DATA.stats.upcomingExams, sub: "Starts in 12 days", icon: GraduationCap, color: "text-orange-600", bg: "bg-orange-50", path: "/grades" },
                    { label: "Fee Due", value: STUDENT_DATA.stats.feeDue, sub: "Excluding scholarship", icon: CreditCard, color: "text-red-600", bg: "bg-red-50", path: "/fees" },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -8 }}
                        className="bg-white p-6 rounded-[1.5rem] shadow-soft border border-gray-100 transition-all group"
                    >
                        <Link to={stat.path} className="block cursor-pointer">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-2xl ${stat.bg} group-hover:scale-110 transition-transform`}>
                                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                </div>
                                <div className="text-gray-300 group-hover:text-indigo-600 transition-colors">
                                    <ChevronRight className="w-5 h-5" />
                                </div>
                            </div>
                            <h4 className="text-2xl font-black text-gray-900">{stat.value}</h4>
                            <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mt-1">{stat.label}</p>
                            <p className="text-[10px] font-bold text-gray-400 mt-2 flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {stat.sub}
                            </p>
                        </Link>
                    </motion.div>
                ))}
            </motion.div>

            {/* Main Content: Announcements & Classes */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

                {/* Announcements Section */}
                <motion.div variants={itemVariants} className="xl:col-span-5 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-2">
                            <Bell className="w-6 h-6 text-indigo-600" /> Announcements
                        </h2>
                        <button className="text-xs font-black text-indigo-600 hover:underline uppercase tracking-widest">View All</button>
                    </div>
                    <div className="space-y-4">
                        {ANNOUNCEMENTS.map((ann) => (
                            <div key={ann.id} className="bg-white p-6 rounded-[2rem] shadow-soft border border-gray-100 hover:border-indigo-100 transition-all group relative overflow-hidden">
                                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${ann.priority === 'high' ? 'bg-red-500' : ann.priority === 'medium' ? 'bg-orange-500' : 'bg-blue-500'
                                    }`}></div>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{ann.date}</span>
                                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${ann.priority === 'high' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                                        }`}>
                                        {ann.priority}
                                    </span>
                                </div>
                                <h4 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{ann.title}</h4>
                                <p className="text-xs text-gray-500 mt-2 leading-relaxed">{ann.content}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Upcoming Classes Preview */}
                <motion.div variants={itemVariants} className="xl:col-span-7 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-2">
                            <Monitor className="w-6 h-6 text-emerald-600" /> Upcoming Classes
                        </h2>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-3 py-1 bg-gray-100 rounded-lg">Today, Oct 11</span>
                    </div>
                    <div className="space-y-4">
                        {UPCOMING_CLASSES.map((cls) => (
                            <div key={cls.id} className="bg-white p-6 rounded-[2rem] shadow-soft border border-gray-100 hover:shadow-card transition-all duration-300 flex flex-col md:flex-row gap-6 md:items-center">
                                <div className="bg-gray-50 p-4 rounded-2xl flex flex-col items-center justify-center min-w-[100px] border border-gray-100">
                                    <span className="text-xs font-black text-indigo-600 uppercase tracking-widest">{cls.type}</span>
                                    <div className="h-px w-8 bg-gray-200 my-2"></div>
                                    <Clock className="w-4 h-4 text-gray-400" />
                                </div>

                                <div className="flex-1 space-y-1">
                                    <h4 className="text-lg font-black text-gray-900 tracking-tight">{cls.subject}</h4>
                                    <div className="flex flex-wrap gap-y-2 gap-x-4">
                                        <p className="text-xs font-bold text-gray-500 flex items-center gap-1.5">
                                            <User className="w-3.5 h-3.5" /> {cls.faculty}
                                        </p>
                                        <p className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                                            <MapPin className="w-3.5 h-3.5" /> {cls.room}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="text-sm font-black text-gray-900">{cls.time.split(' - ')[0]}</p>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Starting In 20m</p>
                                </div>
                            </div>
                        ))}

                        <Link
                            to="/timetable"
                            className="w-full flex items-center justify-center py-4 rounded-[1.5rem] border-2 border-dashed border-gray-200 text-gray-400 font-bold text-sm hover:border-indigo-300 hover:text-indigo-600 transition-all"
                        >
                            View Full Timetable
                        </Link>
                    </div>
                </motion.div>

            </div>
        </motion.div>
    );
};

export default StudentDashboard;
