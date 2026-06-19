import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Clock,
    MapPin,
    User,
    ChevronLeft,
    ChevronRight,
    Calendar,
    Zap,
    BookOpen
} from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TIME_SLOTS = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
];

const TIMETABLE_DATA = {
    'Monday': [
        { subject: 'Machine Learning', code: 'CS401', faculty: 'Dr. Sarah Miller', room: 'LT-402', startTime: '09:00', endTime: '10:30', type: 'Lecture' },
        { subject: 'Database Systems', code: 'CS402', faculty: 'Prof. Robert Chen', room: 'Lab-2', startTime: '11:00', endTime: '12:30', type: 'Lab' },
        { subject: 'Computer Networks', code: 'CS403', faculty: 'Dr. James Wilson', room: 'LT-201', startTime: '02:00', endTime: '03:30', type: 'Lecture' },
    ],
    'Tuesday': [
        { subject: 'Software Engineering', code: 'CS404', faculty: 'Prof. Maria Garcia', room: 'LT-105', startTime: '10:00', endTime: '11:30', type: 'Lecture' },
        { subject: 'Machine Learning', code: 'CS401', faculty: 'Dr. Sarah Miller', room: 'Lab-1', startTime: '01:00', endTime: '02:30', type: 'Lab' },
        { subject: 'Open Elective', code: 'OE401', faculty: 'Dr. John Doe', room: 'EH-102', startTime: '03:00', endTime: '04:30', type: 'Lecture' },
    ],
    'Wednesday': [
        { subject: 'Machine Learning', code: 'CS401', faculty: 'Dr. Sarah Miller', room: 'LT-402', startTime: '09:00', endTime: '10:30', type: 'Lecture' },
        { subject: 'Database Systems', code: 'CS402', faculty: 'Prof. Robert Chen', room: 'LT-301', startTime: '11:00', endTime: '12:30', type: 'Lecture' },
        { subject: 'Seminar', code: 'SM401', faculty: 'Dept. Faculty', room: 'Seminar Hall', startTime: '02:00', endTime: '04:00', type: 'Presentation' },
    ],
    'Thursday': [
        { subject: 'Computer Networks', code: 'CS403', faculty: 'Dr. James Wilson', room: 'Lab-3', startTime: '11:00', endTime: '1:00', type: 'Lab' },
        { subject: 'Software Engineering', code: 'CS404', faculty: 'Prof. Maria Garcia', room: 'LT-105', startTime: '02:00', endTime: '03:30', type: 'Lecture' },
    ],
    'Friday': [
        { subject: 'Machine Learning', code: 'CS401', faculty: 'Dr. Sarah Miller', room: 'LT-402', startTime: '09:00', endTime: '10:30', type: 'Lecture' },
        { subject: 'Open Elective', code: 'OE401', faculty: 'Dr. John Doe', room: 'EH-102', startTime: '11:00', endTime: '12:30', type: 'Lecture' },
        { subject: 'Soft Skills', code: 'SS401', faculty: 'Prof. Anna Lee', room: 'LT-201', startTime: '02:00', endTime: '03:30', type: 'Lecture' },
    ],
    'Saturday': [
        { subject: 'Project Work', code: 'PW401', faculty: 'Guides', room: 'Lab-Complex', startTime: '09:00', endTime: '12:00', type: 'Lab' },
        { subject: 'Extra-Curricular', code: 'EC401', faculty: 'Club Heads', room: 'Ground', startTime: '01:00', endTime: '03:00', type: 'Activity' },
    ]
};

const StudentTimetable = () => {
    const [selectedDay, setSelectedDay] = useState(DAYS[new Date().getDay() - 1] || 'Monday');
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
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

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200">
                        <Calendar className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Academic Timetable</h1>
                        <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Spring Session 2024</p>
                    </div>
                </div>

                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-soft border border-gray-100">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-black text-gray-600 uppercase tracking-widest">Live Updates</span>
                </div>
            </div>

            {/* Desktop View: Day Selector Tabs */}
            <div className="flex bg-gray-100 p-1 rounded-2xl overflow-x-auto no-scrollbar">
                {DAYS.map((day) => (
                    <button
                        key={day}
                        onClick={() => setSelectedDay(day)}
                        className={`
                            flex-1 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap
                            ${selectedDay === day
                                ? 'bg-white text-indigo-600 shadow-sm'
                                : 'text-gray-400 hover:text-gray-600'}
                        `}
                    >
                        {day}
                    </button>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

                {/* Daily Schedule List */}
                <div className="xl:col-span-8 space-y-4">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedDay}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-4"
                        >
                            <div className="flex items-center justify-between px-2 mb-2">
                                <h2 className="text-lg font-black text-gray-900 tracking-tight flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-indigo-600" /> {selectedDay} Schedule
                                </h2>
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                    {TIMETABLE_DATA[selectedDay].length} Classes Scheduled
                                </span>
                            </div>

                            {TIMETABLE_DATA[selectedDay].map((cls, idx) => {
                                const active = isOngoing(cls.startTime, cls.endTime, selectedDay);
                                return (
                                    <motion.div
                                        key={`${selectedDay}-${idx}`}
                                        whileHover={{ x: 8 }}
                                        className={`
                                            p-6 rounded-[2rem] border transition-all duration-300 relative overflow-hidden group
                                            ${active
                                                ? 'bg-indigo-600 border-indigo-600 shadow-xl shadow-indigo-100'
                                                : 'bg-white border-gray-100 shadow-soft hover:shadow-card'}
                                        `}
                                    >
                                        {active && (
                                            <div className="absolute top-0 right-0 p-4">
                                                <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">
                                                    <Zap className="w-3 h-3 text-white fill-white animate-pulse" />
                                                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Ongoing</span>
                                                </div>
                                            </div>
                                        )}

                                        <div className="flex flex-col md:flex-row gap-6 md:items-center">
                                            {/* Time Column */}
                                            <div className={`
                                                flex flex-col items-center justify-center min-w-[120px] p-4 rounded-2xl border
                                                ${active ? 'bg-white/10 border-white/20' : 'bg-gray-50 border-gray-100'}
                                            `}>
                                                <span className={`text-sm font-black ${active ? 'text-white' : 'text-indigo-600'}`}>{cls.startTime}</span>
                                                <div className={`h-px w-6 my-2 ${active ? 'bg-white/20' : 'bg-gray-200'}`} />
                                                <span className={`text-[10px] font-bold ${active ? 'text-indigo-100' : 'text-gray-400'} uppercase tracking-widest`}>Starts</span>
                                            </div>

                                            {/* Subject Column */}
                                            <div className="flex-1 space-y-2">
                                                <div className="flex items-center gap-3">
                                                    <h3 className={`text-xl font-black tracking-tight ${active ? 'text-white' : 'text-gray-900'}`}>
                                                        {cls.subject}
                                                    </h3>
                                                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ${active ? 'bg-white/10 border-white/20 text-white' : 'bg-gray-50 border-gray-100 text-gray-400'
                                                        }`}>
                                                        {cls.code}
                                                    </span>
                                                </div>

                                                <div className="flex flex-wrap gap-x-6 gap-y-2">
                                                    <p className={`text-xs font-bold flex items-center gap-1.5 ${active ? 'text-indigo-100' : 'text-gray-500'}`}>
                                                        <User className="w-3.5 h-3.5" /> {cls.faculty}
                                                    </p>
                                                    <p className={`text-xs font-bold flex items-center gap-1.5 ${active ? 'text-emerald-300' : 'text-emerald-600'}`}>
                                                        <MapPin className="w-3.5 h-3.5" /> {cls.room}
                                                    </p>
                                                    <p className={`text-xs font-bold flex items-center gap-1.5 ${active ? 'text-indigo-100' : 'text-gray-400'}`}>
                                                        <BookOpen className="w-3.5 h-3.5" /> {cls.type}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Action Column */}
                                            <div className="text-right">
                                                <p className={`text-xs font-black uppercase tracking-widest ${active ? 'text-white' : 'text-gray-400'} mb-1`}>Duration</p>
                                                <p className={`text-lg font-black ${active ? 'text-white' : 'text-gray-900'}`}>90 Mins</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}

                            {TIMETABLE_DATA[selectedDay].length === 0 && (
                                <div className="py-20 text-center bg-white rounded-[2rem] border border-dashed border-gray-200">
                                    <Calendar className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                                    <h3 className="text-gray-400 font-bold tracking-widest uppercase text-xs">No classes scheduled</h3>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Sidebar Context */}
                <div className="xl:col-span-4 space-y-6">
                    {/* Current Progress Card */}
                    <div className="bg-white p-8 rounded-[2rem] shadow-soft border border-gray-100">
                        <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6">Today's Progress</h3>
                        <div className="relative h-4 bg-gray-100 rounded-full overflow-hidden mb-4">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '65%' }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="absolute inset-y-0 left-0 bg-indigo-600 rounded-full shadow-[0_0_12px_rgba(79,70,229,0.4)]"
                            />
                        </div>
                        <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest">
                            <span className="text-indigo-600">65% Completed</span>
                            <span className="text-gray-400">2 Classes Left</span>
                        </div>
                    </div>

                    {/* Quick Reminders */}
                    <div className="bg-gray-900 p-8 rounded-[2rem] shadow-xl text-white">
                        <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-6 underline decoration-indigo-500 underline-offset-8">Quick Reminders</h3>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <div className="p-2 bg-indigo-500/20 rounded-xl">
                                    <Calendar className="w-4 h-4 text-indigo-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold">Lab Records Submission</p>
                                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-1">Due: Thursday, 10:00 AM</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="p-2 bg-emerald-500/20 rounded-xl">
                                    <User className="w-4 h-4 text-emerald-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold">Meeting with HOD</p>
                                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-1">Friday, 02:00 PM</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Legend */}
                    <div className="p-6 bg-white rounded-[2.5rem] border border-gray-100 shadow-soft">
                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Schedule Legend</h4>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-indigo-500" />
                                <span className="text-[10px] font-bold text-gray-600">Lecture</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                                <span className="text-[10px] font-bold text-gray-600">Lab/Practical</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-orange-500" />
                                <span className="text-[10px] font-bold text-gray-600">Seminar</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentTimetable;
