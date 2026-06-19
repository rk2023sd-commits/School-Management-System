import React from 'react';
import { motion } from 'framer-motion';
import {
    User,
    BookOpen,
    Calendar,
    Clock,
    CreditCard,
    MessageSquare,
    ChevronRight,
    Bell,
    Award,
    FileText,
    MapPin,
    ArrowUpRight,
    CheckCircle2,
    Building2
} from 'lucide-react';

const ParentDashboard = () => {
    const studentData = {
        name: 'Alex Johnson',
        roll: 'CS2024042',
        dept: 'Computer Science',
        course: 'B.Tech - Artificial Intelligence',
        semester: 'Semester 4',
        gpa: '3.8',
        attendance: 88,
        pendingAssignments: 3,
        upcomingExams: 2,
        photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=2574&auto=format&fit=crop'
    };

    const notices = [
        { id: 1, title: 'Annual Cultural Fest 2024', date: 'Mar 15, 2024', type: 'Event' },
        { id: 2, title: 'Mid-Semester Results Published', date: 'Mar 10, 2024', type: 'Academic' },
        { id: 3, title: 'Summer Internship Applications Open', date: 'Mar 05, 2024', type: 'Placement' },
    ];

    const events = [
        { id: 1, title: 'Parent-Teacher Meeting', time: '10:00 AM', date: 'Mar 25', location: 'Block A, Hall 1' },
        { id: 2, title: 'Workshop on Cyber Security', time: '02:00 PM', date: 'Apr 02', location: 'Main Auditorium' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10 max-w-7xl mx-auto pb-20 p-4 sm:p-6"
        >
            {/* Header Greeting */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Welcome, <span className="text-blue-600">Parent</span></h1>
                    <p className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-[0.2em]">Monitoring Alex's Academic Journey</p>
                </div>
                <div className="flex items-center gap-4 bg-white p-3 rounded-[2rem] shadow-soft border border-gray-100">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                        <Bell className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] font-black text-gray-900 uppercase tracking-widest mr-4">4 New Updates</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                {/* Left Column: Profile & Summary */}
                <div className="lg:col-span-8 space-y-10">

                    {/* Child Profile Card */}
                    <div className="bg-white rounded-[3.5rem] p-10 shadow-soft border border-gray-100 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-700" />

                        <div className="relative flex flex-col md:flex-row items-center gap-10">
                            <div className="relative">
                                <img
                                    src={studentData.photo}
                                    alt={studentData.name}
                                    className="w-40 h-40 rounded-[3rem] object-cover shadow-2xl border-4 border-white"
                                />
                                <div className="absolute -bottom-4 -right-4 bg-emerald-500 text-white p-3 rounded-2xl shadow-lg border-4 border-white">
                                    <CheckCircle2 className="w-5 h-5" />
                                </div>
                            </div>

                            <div className="flex-1 text-center md:text-left space-y-4">
                                <div>
                                    <h2 className="text-3xl font-black text-gray-900 uppercase italic tracking-tight">{studentData.name}</h2>
                                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mt-1">{studentData.roll}</p>
                                </div>

                                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                    <div className="px-5 py-2 bg-gray-50 rounded-2xl flex items-center gap-2 border border-gray-100">
                                        <Building2 className="w-4 h-4 text-gray-400" />
                                        <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{studentData.dept}</span>
                                    </div>
                                    <div className="px-5 py-2 bg-gray-50 rounded-2xl flex items-center gap-2 border border-gray-100">
                                        <BookOpen className="w-4 h-4 text-gray-400" />
                                        <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{studentData.course}</span>
                                    </div>
                                    <div className="px-5 py-2 bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-100">
                                        <span className="text-[10px] font-black uppercase tracking-widest">{studentData.semester}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Academic Summary Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { label: 'Cumulative GPA', val: studentData.gpa, icon: Award, color: 'text-amber-500', bg: 'bg-amber-50' },
                            { label: 'Assignments', val: studentData.pendingAssignments, icon: FileText, color: 'text-blue-500', bg: 'bg-blue-50', sub: 'Pending Review' },
                            { label: 'Upcoming Exams', val: studentData.upcomingExams, icon: Clock, color: 'text-rose-500', bg: 'bg-rose-50', sub: 'Starting next week' },
                            { label: 'Attendance', val: `${studentData.attendance}%`, icon: Calendar, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="bg-white p-8 rounded-[3rem] shadow-soft border border-gray-100 flex flex-col items-center text-center space-y-4"
                            >
                                <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color}`}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-gray-900">{stat.val}</h3>
                                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">{stat.label}</p>
                                    {stat.sub && <p className="text-[8px] font-bold text-gray-300 uppercase tracking-widest mt-1">{stat.sub}</p>}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Attendance Ring & Visual Insight */}
                    <div className="bg-white p-10 rounded-[3.5rem] shadow-soft border border-gray-100 flex flex-col md:flex-row items-center gap-12">
                        <div className="relative w-48 h-48">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    className="text-gray-100"
                                    strokeWidth="12"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="80"
                                    cx="96"
                                    cy="96"
                                />
                                <motion.circle
                                    initial={{ strokeDasharray: "0, 503" }}
                                    animate={{ strokeDasharray: `${(studentData.attendance / 100) * 503}, 503` }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    className="text-emerald-500"
                                    strokeWidth="12"
                                    strokeDashcap="round"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="80"
                                    cx="96"
                                    cy="96"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-4xl font-black text-gray-900">{studentData.attendance}%</span>
                                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Attendance</span>
                            </div>
                        </div>
                        <div className="flex-1 space-y-6">
                            <div>
                                <h3 className="text-xl font-black text-gray-900 uppercase italic">Learning Consistency</h3>
                                <p className="text-sm text-gray-400 font-bold mt-2">Alex maintains a consistent presence in lectures. The current status is "Excellent" and above institutional requirements.</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                                    <p className="text-[9px] font-black text-gray-400 uppercase">Total Classes</p>
                                    <p className="text-lg font-black tracking-tight">240</p>
                                </div>
                                <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                                    <p className="text-[9px] font-black text-gray-400 uppercase">Classes Attended</p>
                                    <p className="text-lg font-black tracking-tight text-emerald-500">211</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Actions & Events */}
                <div className="lg:col-span-4 space-y-10">

                    {/* Quick Actions */}
                    <div className="space-y-4">
                        <h4 className="text-[11px] font-black text-gray-900 uppercase tracking-[0.2em] ml-6">Portal Actions</h4>
                        <div className="space-y-4">
                            {[
                                { label: 'Audit Attendance', icon: Calendar, color: 'bg-emerald-500' },
                                { label: 'Academic Fee Pay', icon: CreditCard, color: 'bg-blue-600' },
                                { label: 'Connect with Faculty', icon: MessageSquare, color: 'bg-indigo-600' },
                            ].map((action, i) => (
                                <motion.button
                                    key={i}
                                    whileHover={{ x: 10 }}
                                    className="w-full group bg-white p-6 rounded-[2.5rem] shadow-soft border border-gray-100 flex items-center justify-between transition-all"
                                >
                                    <div className="flex items-center gap-5">
                                        <div className={`p-4 ${action.color} text-white rounded-2xl shadow-lg ring-4 ring-white`}>
                                            <action.icon className="w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-black text-gray-900 uppercase italic transition-colors group-hover:text-blue-600">{action.label}</span>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-600 transition-colors" />
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Recent Notices */}
                    <div className="bg-white rounded-[3.5rem] p-10 shadow-soft border border-gray-100">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-black text-gray-900 italic uppercase">Notices</h3>
                            <ArrowUpRight className="w-5 h-5 text-gray-400" />
                        </div>
                        <div className="space-y-6">
                            {notices.map((notice) => (
                                <div key={notice.id} className="group cursor-pointer">
                                    <div className="flex items-start gap-4">
                                        <div className="mt-1 w-2 h-2 rounded-full bg-blue-500 group-hover:scale-150 transition-transform" />
                                        <div>
                                            <p className="text-xs font-black text-gray-900 leading-tight uppercase group-hover:text-blue-600 transition-colors">{notice.title}</p>
                                            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1 italic">{notice.date} • {notice.type}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Upcoming Calendar Events */}
                    <div className="bg-gray-900 text-white rounded-[3.5rem] p-10 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <Calendar className="w-24 h-24" />
                        </div>
                        <h3 className="text-xl font-black italic uppercase relative z-10 mb-8 tracking-tight">Family Calendar</h3>
                        <div className="space-y-8 relative z-10">
                            {events.map((event) => (
                                <div key={event.id} className="flex gap-6 items-start">
                                    <div className="text-center">
                                        <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest leading-none mb-1">{event.date.split(' ')[0]}</p>
                                        <p className="text-2xl font-black leading-none">{event.date.split(' ')[1]}</p>
                                    </div>
                                    <div className="space-y-1 flex-1">
                                        <p className="text-xs font-black uppercase leading-tight">{event.title}</p>
                                        <div className="flex items-center gap-3 opacity-50">
                                            <Clock className="w-3 h-3" />
                                            <span className="text-[9px] font-bold uppercase tracking-widest">{event.time}</span>
                                        </div>
                                        <div className="flex items-center gap-3 opacity-50">
                                            <MapPin className="w-3 h-3" />
                                            <span className="text-[9px] font-bold uppercase tracking-widest">{event.location}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-10 p-5 bg-white/10 rounded-[2rem] text-[10px] font-black uppercase tracking-widest hover:bg-white/20 transition-all backdrop-blur-md border border-white/10">
                            View Full Itinerary
                        </button>
                    </div>

                </div>
            </div>
        </motion.div>
    );
};

export default ParentDashboard;
