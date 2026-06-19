import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Send,
    Paperclip,
    MoreVertical,
    Bell,
    Megaphone,
    Info,
    User,
    Clock,
    Image as ImageIcon,
    FileText,
    Smile,
    ArrowLeft,
    CheckCheck,
    Phone,
    Video,
    Hash
} from 'lucide-react';

const CONTACTS = [
    { id: 1, name: 'Dr. Sarah Miller', subject: 'Artificial Intelligence', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2574&auto=format&fit=crop', lastMsg: 'The project submission deadline is extended.', time: '10:24 AM', unread: 2, status: 'online' },
    { id: 2, name: 'Prof. James Wilson', subject: 'Machine Learning', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2670&auto=format&fit=crop', lastMsg: 'Please check the lecture notes.', time: 'Yesterday', unread: 0, status: 'offline' },
    { id: 3, name: 'Dr. Emily Chen', subject: 'Data Structures', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2670&auto=format&fit=crop', lastMsg: 'Great progress on the assessment.', time: 'Monday', unread: 0, status: 'online' },
    { id: 4, name: 'Prof. Robert Fox', subject: 'Database Systems', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2574&auto=format&fit=crop', lastMsg: 'Meeting at 3 PM today.', time: 'Feb 28', unread: 1, status: 'away' },
];

const NOTICES = [
    { id: 1, title: 'Annual Cultural Fest 2026', category: 'College', date: 'Mar 05, 2026', density: 'High', color: 'bg-indigo-500' },
    { id: 2, title: 'Inter-Departmental Sports Meet', category: 'Department', date: 'Mar 12, 2026', density: 'Medium', color: 'bg-emerald-500' },
    { id: 3, title: 'Library Hour Extension', category: 'Facility', date: 'Ongoing', density: 'Info', color: 'bg-blue-500' },
];

const INITIAL_MESSAGES = [
    { id: 1, sender: 'teacher', text: 'Hello Mr. Johnson, I wanted to discuss Alex\'s progress in the AI lab.', time: '09:00 AM' },
    { id: 2, sender: 'parent', text: 'Hello Dr. Miller. I was looking at his recent grades. Is everything on track?', time: '09:05 AM' },
    { id: 3, sender: 'teacher', text: 'He is doing exceptionally well. However, his attendance for the theory classes has been slightly lower than usual.', time: '09:10 AM' },
    { id: 4, sender: 'teacher', text: 'I have attached the progress report for your reference.', time: '09:11 AM', file: 'Progress_Report_Q1.pdf' },
];

const ParentMessages = () => {
    const [selectedContact, setSelectedContact] = useState(CONTACTS[0]);
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [newMessage, setNewMessage] = useState('');
    const [showNotices, setShowNotices] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const msg = {
            id: messages.length + 1,
            sender: 'parent',
            text: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages([...messages, msg]);
        setNewMessage('');

        // Simulate teacher reply
        setTimeout(() => {
            const reply = {
                id: messages.length + 2,
                sender: 'teacher',
                text: 'Acknowledged. I will get back to you shortly.',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, reply]);
        }, 2000);
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex overflow-hidden bg-white rounded-[3rem] shadow-2xl border border-gray-100">

            {/* Sidebar: Contacts & Notices */}
            <div className={`w-full md:w-80 lg:w-96 flex flex-col border-r border-gray-100 bg-gray-50/30 ${selectedContact && 'hidden md:flex'}`}>

                {/* Search Header */}
                <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight italic uppercase">Whisper <span className="text-blue-600">Sync</span></h2>
                        <button className="p-2 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-400 hover:text-blue-600 transition-all">
                            <MoreVertical className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search correspondence..."
                            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all shadow-inner"
                        />
                    </div>
                </div>

                {/* Tab Switches */}
                <div className="flex px-6 gap-2 mb-4">
                    <button
                        onClick={() => setShowNotices(false)}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${!showNotices ? 'bg-gray-900 text-white shadow-xl' : 'text-gray-400 hover:bg-gray-100'}`}
                    >
                        Contacts
                    </button>
                    <button
                        onClick={() => setShowNotices(true)}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${showNotices ? 'bg-gray-900 text-white shadow-xl' : 'text-gray-400 hover:bg-gray-100'}`}
                    >
                        Notices
                    </button>
                </div>

                {/* Main Sidebar Content */}
                <div className="flex-1 overflow-y-auto px-4 space-y-2 no-scrollbar">
                    {showNotices ? (
                        <div className="space-y-4 py-2">
                            {NOTICES.map((notice) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={notice.id}
                                    className="p-5 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`w-10 h-10 rounded-xl ${notice.color} flex items-center justify-center text-white shadow-lg`}>
                                            <Megaphone className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{notice.category}</span>
                                                <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest">{notice.date}</span>
                                            </div>
                                            <h4 className="text-sm font-black text-gray-900 mt-1 leading-tight group-hover:text-blue-600 transition-colors">{notice.title}</h4>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        CONTACTS.map((contact) => (
                            <motion.div
                                key={contact.id}
                                onClick={() => setSelectedContact(contact)}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`p-4 rounded-[2rem] flex items-center gap-4 cursor-pointer transition-all ${selectedContact?.id === contact.id ? 'bg-white shadow-xl border border-gray-100' : 'hover:bg-gray-100/50'}`}
                            >
                                <div className="relative">
                                    <img src={contact.avatar} alt={contact.name} className="w-14 h-14 rounded-2xl object-cover shadow-md" />
                                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 border-4 border-white rounded-full ${contact.status === 'online' ? 'bg-emerald-500' :
                                            contact.status === 'away' ? 'bg-amber-500' : 'bg-gray-300'
                                        }`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="text-sm font-black text-gray-900 truncate uppercase italic">{contact.name}</h4>
                                        <span className="text-[9px] font-bold text-gray-400">{contact.time}</span>
                                    </div>
                                    <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest mb-1">{contact.subject}</p>
                                    <p className="text-xs font-bold text-gray-400 truncate leading-none">{contact.lastMsg}</p>
                                </div>
                                {contact.unread > 0 && (
                                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                                        <span className="text-[9px] font-black text-white">{contact.unread}</span>
                                    </div>
                                )}
                            </motion.div>
                        ))
                    )}
                </div>

                {/* Institutional Footer */}
                <div className="p-6 border-t border-gray-100 bg-white/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white text-xs font-black">UJ</div>
                        <div>
                            <p className="text-[10px] font-black text-gray-900 uppercase italic leading-none">Unified Journal</p>
                            <p className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-widest">End-to-End Encrypted</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Chat Interface */}
            <div className={`flex-1 flex flex-col relative transition-all duration-500 ${!selectedContact && 'hidden md:flex'}`}>

                {/* Chat Header */}
                {selectedContact ? (
                    <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-10">
                        <div className="flex items-center gap-4">
                            <button onClick={() => setSelectedContact(null)} className="md:hidden p-2 hover:bg-gray-100 rounded-xl">
                                <ArrowLeft className="w-5 h-5 text-gray-900" />
                            </button>
                            <div className="relative">
                                <img src={selectedContact.avatar} alt={selectedContact.name} className="w-12 h-12 rounded-xl object-cover shadow-inner" />
                                <div className={`absolute -bottom-1 -right-1 w-3 h-3 border-2 border-white rounded-full ${selectedContact.status === 'online' ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                            </div>
                            <div>
                                <h3 className="text-base font-black text-gray-900 uppercase italic leading-none">{selectedContact.name}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{selectedContact.subject}</span>
                                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                                    <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">{selectedContact.status}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="p-3 hover:bg-blue-50 hover:text-blue-600 text-gray-400 rounded-2xl transition-all shadow-sm bg-gray-50/50">
                                <Phone className="w-5 h-5" />
                            </button>
                            <button className="p-3 hover:bg-indigo-50 hover:text-indigo-600 text-gray-400 rounded-2xl transition-all shadow-sm bg-gray-50/50">
                                <Video className="w-5 h-5" />
                            </button>
                            <button className="p-3 hover:bg-gray-900 hover:text-white text-gray-400 rounded-2xl transition-all shadow-sm bg-gray-50/50">
                                <Info className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-6">
                        <div className="w-32 h-32 bg-gray-50 rounded-[3rem] flex items-center justify-center border-4 border-dashed border-gray-100 text-gray-200">
                            <User className="w-16 h-16" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-gray-900 uppercase italic">Terminal Neutral</h3>
                            <p className="max-w-xs text-sm font-bold text-gray-400 mt-2 italic leading-relaxed">Select a faculty member from the registry to initiate correspondence.</p>
                        </div>
                    </div>
                )}

                {/* Message Thread */}
                {selectedContact && (
                    <div
                        ref={scrollRef}
                        className="flex-1 overflow-y-auto p-8 space-y-8 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed"
                    >
                        <div className="text-center py-4">
                            <span className="px-6 py-2 bg-gray-900 text-white rounded-full text-[9px] font-black uppercase tracking-[0.3em] shadow-xl">Today</span>
                        </div>

                        {messages.map((msg) => (
                            <motion.div
                                initial={{ opacity: 0, x: msg.sender === 'parent' ? 20 : -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                key={msg.id}
                                className={`flex ${msg.sender === 'parent' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[80%] md:max-w-[70%] space-y-2 ${msg.sender === 'parent' ? 'items-end' : 'items-start'}`}>
                                    <div className={`relative px-6 py-4 rounded-[2rem] shadow-soft border ${msg.sender === 'parent'
                                            ? 'bg-blue-600 text-white border-blue-500 rounded-tr-sm'
                                            : 'bg-white text-gray-800 border-gray-100 rounded-tl-sm'
                                        }`}>
                                        {msg.file && (
                                            <div className={`mb-3 p-4 rounded-2xl flex items-center gap-4 border ${msg.sender === 'parent' ? 'bg-white/10 border-white/20' : 'bg-gray-50 border-gray-100'}`}>
                                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${msg.sender === 'parent' ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'}`}>
                                                    <FileText className="w-5 h-5" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className={`text-[10px] font-black uppercase truncate ${msg.sender === 'parent' ? 'text-white' : 'text-gray-900'}`}>{msg.file}</p>
                                                    <p className={`text-[8px] font-bold uppercase tracking-widest ${msg.sender === 'parent' ? 'text-white/60' : 'text-gray-400'}`}>1.2 MB • PDF</p>
                                                </div>
                                            </div>
                                        )}
                                        <p className="text-sm font-bold leading-relaxed">{msg.text}</p>
                                        <div className={`absolute -bottom-6 flex items-center gap-2 ${msg.sender === 'parent' ? 'right-2' : 'left-2'}`}>
                                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{msg.time}</span>
                                            {msg.sender === 'parent' && <CheckCheck className="w-3 h-3 text-blue-500" />}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Message Input Area */}
                {selectedContact && (
                    <div className="p-6 bg-white border-t border-gray-100 sticky bottom-0">
                        <form
                            onSubmit={handleSendMessage}
                            className="bg-gray-50 rounded-[2.5rem] p-3 flex items-center gap-3 border border-gray-100 shadow-inner focus-within:ring-4 focus-within:ring-blue-500/5 transition-all"
                        >
                            <div className="flex items-center gap-1">
                                <button type="button" className="p-3 text-gray-400 hover:text-blue-600 hover:bg-white rounded-full transition-all">
                                    <Paperclip className="w-5 h-5" />
                                </button>
                                <button type="button" className="p-3 text-gray-400 hover:text-amber-500 hover:bg-white rounded-full transition-all">
                                    <Smile className="w-5 h-5" />
                                </button>
                            </div>

                            <input
                                type="text"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder="Type a high-priority message..."
                                className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-bold text-gray-900 placeholder:text-gray-400"
                            />

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                type="submit"
                                className="bg-blue-600 text-white p-4 rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group"
                            >
                                <span className="hidden md:block text-[10px] font-black uppercase tracking-widest pl-1">Send</span>
                                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </motion.button>
                        </form>
                    </div>
                )}

            </div>

        </div>
    );
};

export default ParentMessages;
