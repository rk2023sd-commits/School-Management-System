import {
    Library,
    Users,
    GraduationCap,
    Calendar,
    Settings,
    LayoutDashboard,
    FileText,
    DollarSign,
    BookOpen,
    ClipboardList,
    UserCheck,
    TrendingUp,
    CreditCard,
    Briefcase,
    Activity,
    User,
    PieChart,
    Building
} from 'lucide-react';

export const ROLE_MENUS = {
    Admin: [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { name: 'Student Management', icon: GraduationCap, path: '/students' },
        { name: 'Teacher Management', icon: Users, path: '/teachers' },
        { name: 'Department Management', icon: Building, path: '/departments' },
        { name: 'Courses & Subjects', icon: BookOpen, path: '/academics' },
        { name: 'Fees & Finance', icon: DollarSign, path: '/finance' },
        { name: 'Roles & Permissions', icon: UserCheck, path: '/roles' },
        { name: 'Reports', icon: FileText, path: '/reports' },
        { name: 'Grades', icon: ClipboardList, path: '/grades' },
        { name: 'Academic Timetable', icon: Calendar, path: '/timetable' },
        { name: 'Student Fees', icon: CreditCard, path: '/fees' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ],
    Director: [
        { name: 'Overview', icon: LayoutDashboard, path: '/' },
        { name: 'Strategy', icon: TrendingUp, path: '/strategy' },
        { name: 'Financials', icon: DollarSign, path: '/finance-overview' },
        { name: 'Staff Performance', icon: Activity, path: '/performance' },
        { name: 'Reports', icon: PieChart, path: '/reports' },
    ],
    HOD: [
        { name: 'Dept Dashboard', icon: LayoutDashboard, path: '/' },
        { name: 'My Teachers', icon: Users, path: '/department-teachers' },
        { name: 'Curriculum', icon: BookOpen, path: '/curriculum' },
        { name: 'Classes', icon: Library, path: '/classes' },
        { name: 'Dept Reports', icon: FileText, path: '/dept-reports' },
    ],
    Teacher: [
        { name: 'Classroom', icon: LayoutDashboard, path: '/classroom' },
        { name: 'Schedule', icon: Calendar, path: '/schedule' },
        { name: 'Attendance', icon: UserCheck, path: '/attendance' },
        { name: 'Gradebook', icon: ClipboardList, path: '/gradebook' },
        { name: 'Assignments', icon: BookOpen, path: '/assignments' },
    ],
    Student: [
        { name: 'My Portal', icon: LayoutDashboard, path: '/' },
        { name: 'My Courses', icon: BookOpen, path: '/my-courses' },
        { name: 'Timetable', icon: Calendar, path: '/timetable' },
        { name: 'Grades', icon: ClipboardList, path: '/grades' },
        { name: 'Fees', icon: CreditCard, path: '/fees' },
    ],
    Accountant: [
        { name: 'Accounts', icon: LayoutDashboard, path: '/' },
        { name: 'Fee Collection', icon: CreditCard, path: '/fee-collection' },
        { name: 'Expenses', icon: TrendingUp, path: '/expenses' },
        { name: 'Payroll', icon: Briefcase, path: '/payroll' },
        { name: 'Invoices', icon: FileText, path: '/invoices' },
    ],
    Parent: [
        { name: 'Family Portal', icon: LayoutDashboard, path: '/' },
        { name: 'Children', icon: User, path: '/children' },
        { name: 'Attendance', icon: UserCheck, path: '/attendance-report' },
        { name: 'Fee Payments', icon: CreditCard, path: '/payments' },
        { name: 'Messages', icon: ClipboardList, path: '/messages' },
    ]
};

// Default export for backward compatibility if needed
export const MENU_ITEMS = ROLE_MENUS.Admin;

export const MOCK_STATS_BY_ROLE = {
    Admin: [
        { title: 'Total Students', value: '2,845', change: '+12%', icon: GraduationCap, color: 'bg-indigo-500' },
        { title: 'Total Teachers', value: '142', change: '+4%', icon: Users, color: 'bg-emerald-500' },
        { title: 'Total Parents', value: '2,400', change: '+10%', icon: User, color: 'bg-purple-500' },
        { title: 'Total Classes', value: '48', change: '+2', icon: BookOpen, color: 'bg-pink-500' },
        { title: 'Fees Collected', value: '$84,200', change: '+23%', icon: DollarSign, color: 'bg-blue-500' },
        { title: 'Pending Fees', value: '$12,500', change: '-5%', icon: CreditCard, color: 'bg-red-500' },
    ],
    Director: [
        { title: 'Total Revenue', value: '$1.2M', change: '+15%', icon: DollarSign, color: 'bg-green-600' },
        { title: 'Growth Rate', value: '18%', change: '+2%', icon: TrendingUp, color: 'bg-blue-600' },
        { title: 'Staff Retention', value: '94%', change: '-1%', icon: Users, color: 'bg-purple-600' },
        { title: 'Dept Performance', value: 'A', change: 'Excellent', icon: Activity, color: 'bg-orange-500' },
    ],
    Teacher: [
        { title: 'My Students', value: '120', change: 'Total', icon: Users, color: 'bg-indigo-500' },
        { title: 'Upcoming Classes', value: '4', change: 'Today', icon: Calendar, color: 'bg-blue-500' },
        { title: 'Pending Grades', value: '25', change: 'Urgent', icon: ClipboardList, color: 'bg-orange-500' },
        { title: 'Average Attendance', value: '92%', change: '+2%', icon: UserCheck, color: 'bg-emerald-500' },
    ],
    Student: [
        { title: 'Attendance', value: '95%', change: 'Excellent', icon: UserCheck, color: 'bg-green-500' },
        { title: 'Assignments', value: '3', change: 'Pending', icon: BookOpen, color: 'bg-blue-500' },
        { title: 'GPA', value: '3.8', change: 'Last Sem', icon: GraduationCap, color: 'bg-purple-500' },
        { title: 'Next Class', value: 'Math', change: '10:00 AM', icon: Calendar, color: 'bg-orange-500' },
    ],
    Parent: [
        { title: 'Fees Due', value: '$500', change: 'Due in 5 days', icon: CreditCard, color: 'bg-red-500' },
        { title: 'Attendance', value: '98%', change: 'This Month', icon: UserCheck, color: 'bg-green-500' },
        { title: 'Recent Grade', value: 'A', change: 'Science', icon: GraduationCap, color: 'bg-blue-500' },
        { title: 'Messages', value: '2', change: 'New', icon: ClipboardList, color: 'bg-orange-500' },
    ],
    Accountant: [
        { title: 'Collected Today', value: '$12,400', change: '+5%', icon: DollarSign, color: 'bg-green-600' },
        { title: 'Pending Fees', value: '$45,000', change: 'Total', icon: CreditCard, color: 'bg-red-500' },
        { title: 'Expenses', value: '$2,300', change: 'Today', icon: TrendingUp, color: 'bg-orange-500' },
        { title: 'Net Cashflow', value: '+$10,100', change: 'Today', icon: Activity, color: 'bg-blue-500' },
    ],
    HOD: [
        { title: 'Dept Students', value: '450', change: 'Total', icon: Users, color: 'bg-indigo-500' },
        { title: 'Teachers', value: '12', change: 'Active', icon: Briefcase, color: 'bg-blue-500' },
        { title: 'Course Coverage', value: '75%', change: 'On Track', icon: BookOpen, color: 'bg-emerald-500' },
        { title: 'Dept Budget', value: '$5k', change: 'Remaining', icon: DollarSign, color: 'bg-purple-500' },
    ]
};

export const MOCK_STATS = MOCK_STATS_BY_ROLE.Admin; // Fallback


export const RECENT_ACTIVITY = [
    { user: 'Sarah Wilson', action: 'Added a new course "Advanced Mathematics"', time: '2 mins ago' },
    { user: 'James Rodriquez', action: 'Approved student registrations', time: '1 hour ago' },
    { user: 'Emily Chen', action: 'Updated the exam schedule', time: '3 hours ago' },
    { user: 'System', action: 'Automated backup completed', time: '5 hours ago' },
];
