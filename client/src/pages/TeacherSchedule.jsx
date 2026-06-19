import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Clock,
    MapPin,
    Users,
    ChevronLeft,
    ChevronRight,
    Calendar,
    Zap,
    BookOpen,
    Bell,
    CheckCircle2
} from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const HOURS = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

const TEACHER_SCHEDULE_DATA = {
    'Monday': [
        { subject: 'Machine Learning', code: 'CS401', semester: 'Sem 4', room: 'LT-402', startTime: '09:00', endTime: '10:30', batch: 'CSE-A' },
        { subject: 'Database Systems', code: 'CS402', semester: 'Sem 4', room: 'Lab-2', startTime: '11:00', endTime: '12:30', batch: 'CSE-B' },
    ],
    'Tuesday': [
        { subject: 'Computer Networks', code: 'CS403', semester: 'Sem 6', room: 'LT-201', startTime: '10:00', endTime: '11:30', batch: 'ECE-A' },
        { subject: 'Project Lab', code: 'PL401', semester: 'Sem 8', room: 'Project Hub', startTime: '01:00', endTime: '03:00', batch: 'CSE-All' },
    ],
    'Wednesday': [
        { subject: 'Machine Learning', code: 'CS401', semester: 'Sem 4', room: 'LT-402', startTime: '09:00', endTime: '10:30', batch: 'CSE-A' },
        { subject: 'HOD Meeting', code: 'ADMIN', semester: 'N/A', room: 'Conference Room', startTime: '11:00', endTime: '12:00', batch: 'Staff' },
        { subject: 'Mentorship', code: 'MENTOR', semester: 'Mixed', room: 'Cabin 4', startTime: '02:00', endTime: '03:30', batch: 'Sem 4' },
    ],
    'Thursday': [
        { subject: 'Database Systems', code: 'CS402', semester: 'Sem 4', room: 'Lab-2', startTime: '11:00', endTime: '1:00', batch: 'CSE-B' },
        { subject: 'Machine Learning', code: 'CS401', semester: 'Sem 4', room: 'LT-402', startTime: '02:00', endTime: '03:30', batch: 'CSE-A' },
    ],
    'Friday': [
        { subject: 'Computer Networks', code: 'CS403', semester: 'Sem 6', room: 'LT-201', startTime: '09:00', endTime: '10:30', batch: 'ECE-A' },
        { subject: 'Seminar', code: 'SEM402', semester: 'Sem 4', room: 'Seminar Hall', startTime: '02:00', endTime: '04:00', batch: 'CSE-B' },
    ],
    'Saturday': [
        { subject: 'Extra Classes', code: 'EXT-1', semester: 'Sem 4', room: 'Online', startTime: '10:00', endTime: '12:00', batch: 'CSE-A' },
    ]
};

const TeacherSchedule = () => {
    const [selectedDay, setSelectedDay] = useState(DAYS[new Date().getDay() - 1] || 'Monday');
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 60000); // Update every minute
        return () => clearInterval(timer);
    }, []);

    const isOngoing = (startTime, endTime, day) => {
        const today = DAYS[currentTime.getDay() - 1];
        if (today !== day) return false;

        const currentMinutes = currentTime.getHours() * 60 + currentTime.getMinutes();
        const startParts = startTime.split(':').map(Number);
        const endParts = endTime.split(':').map(Number);

        const startMinutes = startParts[0] * 60 + startParts[1];
        const endMinutes = endParts[0] * 60 + endParts[1];

        return currentMinutes >= startMinutes && currentMinutes <= endMinutes;
    };

    const getNextClass = () => {
        const today = DAYS[currentTime.getDay() - 1] || 'Monday';
        const classes = TEACHER_SCHEDULE_DATA[today] || [];
        const currentMinutes = currentTime.getHours() * 60 + currentTime.getMinutes();

        return classes.find(cls => {
            const startParts = cls.startTime.split(':').map(Number);
            const startMinutes = startParts[0] * 60 + startParts[1];
            return startMinutes > currentMinutes;
        });
    };

    const nextClass = getNextClass();
    const todayClasses = TEACHER_SCHEDULE_DATA[selectedDay] || [];

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-12">

            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-indigo-600 rounded-[1.5rem] shadow-xl shadow-indigo-100 flex-shrink-0">
                        <Calendar className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Academic Schedule</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Teaching Timetable & Commitments</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-2xl shadow-soft border border-gray-100">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest leading-none">Status: Active Teaching Hours</span>
                </div>
            </div>

            {/* Quick Context Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Upcoming Notification */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="lg:col-span-4 bg-gray-900 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden flex flex-col justify-between"
                >
                    <div className="absolute top-0 right-0 p-6 opacity-10">
                        <Bell className="w-20 h-20" />
                    </div>
                    <div>
                        <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-4">Upcoming Next</h3>
                        {nextClass ? (
                            <div className="space-y-4">
                                <h2 className="text-2xl font-black tracking-tight leading-tight">{nextClass.subject}</h2>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3 text-sm font-bold text-gray-400">
                                        <Clock className="w-4 h-4 text-indigo-500" /> {nextClass.startTime} - {nextClass.endTime}
                                    </div>
                                    <div className="flex items-center gap-3 text-sm font-bold text-gray-400">
                                        <MapPin className="w-4 h-4 text-emerald-500" /> {nextClass.room}
                                    </div>
                                    <div className="flex items-center gap-3 text-sm font-bold text-gray-400">
                                        <Users className="w-4 h-4 text-orange-500" /> {nextClass.batch}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm font-bold text-gray-500">No more classes scheduled for today.</p>
                        )}
                    </div>
                    <div className="mt-8 pt-6 border-t border-white/10">
                        <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-400 hover:text-white transition-colors">
                            View Full Daily Agenda <ChevronRight className="w-3 h-3" />
                        </button>
                    </div>
                </motion.div>

                {/* Today's Stats Summary */}
                <div className="lg:col-span-8 bg-white rounded-[2.5rem] p-8 shadow-soft border border-gray-100 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">Daily Lecture Volume</h2>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Teaching Load Distribution</p>
                        </div>
                        <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { label: 'Classes Today', value: todayClasses.length, color: 'indigo' },
                            { label: 'Teaching Hours', value: '4.5 hrs', color: 'emerald' },
                            { label: 'Total Batches', value: '03', color: 'orange' },
                            { label: 'Prep Time', value: '1.5 hrs', color: 'purple' },
                        ].map((stat, i) => (
                            <div key={i} className="space-y-1">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                                <p className={`text-2xl font-black text-${stat.color}-600`}>{stat.value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-50">
                        <div className="flex bg-gray-50 p-1 rounded-2xl overflow-x-auto no-scrollbar">
                            {DAYS.map((day) => (
                                <button
                                    key={day}
                                    onClick={() => setSelectedDay(day)}
                                    className={`
                                        flex-1 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap
                                        ${selectedDay === day
                                            ? 'bg-white text-indigo-600 shadow-sm border border-gray-100'
                                            : 'text-gray-400 hover:text-gray-600'}
                                    `}
                                >
                                    {day.substring(0, 3)}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Weekly Detailed Timeline Grid */}
            <div className="bg-white rounded-[2.5rem] shadow-soft border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex items-center justify-between bg-gray-50/20">
                    <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                        <Clock className="w-6 h-6 text-indigo-600" /> Timeline Overview
                        <span className="text-[10px] font-black text-gray-400 bg-gray-50 px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-2">
                            Full Week Mode
                        </span>
                    </h2>
                    <div className="flex gap-2">
                        <button className="p-2 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-indigo-600 transition-colors shadow-sm">
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button className="p-2 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-indigo-600 transition-colors shadow-sm">
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto scroll-smooth">
                    <div className="min-w-[1000px] p-8">
                        <div className="grid grid-cols-7 border-b border-gray-50">
                            <div className="py-4 text-[10px] font-black text-gray-300 uppercase tracking-widest">Time Slot</div>
                            {DAYS.map(day => (
                                <div key={day} className={`py-4 text-[10px] font-black text-center uppercase tracking-widest ${selectedDay === day ? 'text-indigo-600' : 'text-gray-400'}`}>
                                    {day}
                                </div>
                            ))}
                        </div>

                        {HOURS.map((hour, hourIdx) => (
                            <div key={hour} className="grid grid-cols-7 group">
                                <div className="py-8 border-r border-gray-50/50 flex flex-col justify-center">
                                    <span className="text-xs font-black text-gray-400 group-hover:text-indigo-600 transition-colors">{hour}</span>
                                </div>
                                {DAYS.map(day => {
                                    const currentClasses = TEACHER_SCHEDULE_DATA[day] || [];
                                    const cls = currentClasses.find(c => {
                                        const h = parseInt(hour.split(':')[0]);
                                        const isPM = hour.includes('PM') && h !== 12;
                                        const slotStart = isPM ? h + 12 : h;
                                        const clsStart = parseInt(c.startTime.split(':')[0]);
                                        return clsStart === slotStart;
                                    });

                                    const active = cls && isOngoing(cls.startTime, cls.endTime, day);

                                    return (
                                        <div key={`${day}-${hour}`} className={`p-2 border-r border-b border-gray-50 last:border-r-0 flex items-center justify-center min-h-[140px] relative transition-colors ${selectedDay === day ? 'bg-indigo-50/10' : ''}`}>
                                            {cls ? (
                                                <motion.div
                                                    whileHover={{ scale: 1.02, y: -2 }}
                                                    className={`
                                                        w-full h-full p-4 rounded-2xl flex flex-col justify-between transition-all duration-300 relative overflow-hidden group/card
                                                        ${active
                                                            ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100'
                                                            : 'bg-white border border-gray-100 shadow-soft hover:shadow-card hover:border-indigo-100'}
                                                    `}
                                                >
                                                    {active && (
                                                        <div className="absolute top-0 right-0 p-2 opacity-30">
                                                            <Zap className="w-12 h-12 text-white fill-white animate-pulse" />
                                                        </div>
                                                    )}
                                                    <div>
                                                        <div className="flex justify-between items-start mb-2">
                                                            <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${active ? 'bg-white/10 text-white' : 'bg-gray-50 text-gray-400'}`}>
                                                                {cls.code}
                                                            </span>
                                                            <span className={`text-[9px] font-black uppercase tracking-widest ${active ? 'text-indigo-200' : 'text-gray-300'}`}>
                                                                {cls.batch}
                                                            </span>
                                                        </div>
                                                        <h4 className={`text-[13px] font-black leading-tight ${active ? 'text-white' : 'text-gray-900'} group-hover/card:text-indigo-600 transition-colors`}>
                                                            {cls.subject}
                                                        </h4>
                                                    </div>
                                                    <div className="flex flex-col gap-1 mt-4">
                                                        <div className={`flex items-center gap-1.5 text-[10px] font-bold ${active ? 'text-indigo-100' : 'text-gray-400'}`}>
                                                            <Clock className="w-3 h-3" /> {cls.startTime} - {cls.endTime}
                                                        </div>
                                                        <div className={`flex items-center gap-1.5 text-[10px] font-bold ${active ? 'text-indigo-200' : 'text-emerald-500'}`}>
                                                            <MapPin className="w-3 h-3" /> {cls.room}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center opacity-[0.03] grayscale transition-all group-hover:opacity-[0.08]">
                                                    <BookOpen className="w-8 h-8" />
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mobile View Support Note */}
            <div className="lg:hidden p-6 bg-indigo-50 rounded-3xl border border-indigo-100 text-center">
                <p className="text-xs font-black text-indigo-600 uppercase tracking-widest italic flex items-center justify-center gap-2">
                    <Zap className="w-4 h-4 fill-indigo-600" /> Desktop mode recommended for full grid view
                </p>
            </div>
        </div>
    );
};

export default TeacherSchedule;
