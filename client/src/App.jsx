import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import { UserRoleProvider } from './context/UserRoleContext';

import { Toaster } from 'react-hot-toast';
import StudentManagement from './pages/StudentManagement';
import CourseManagement from './pages/CourseManagement';
import FacultyManagement from './pages/FacultyManagement';
import FinanceDashboard from './pages/FinanceDashboard';
import RoleManagement from './pages/RoleManagement';
import Reports from './pages/Reports';
import SettingsPage from './pages/SettingsPage';
import DepartmentManagement from './pages/DepartmentManagement';
import StudentCourses from './pages/StudentCourses';
import StudentTimetable from './pages/StudentTimetable';
import StudentGrades from './pages/StudentGrades';
import StudentFees from './pages/StudentFees';
import TeacherClassroom from './pages/TeacherClassroom';
import TeacherSchedule from './pages/TeacherSchedule';
import TeacherAttendance from './pages/TeacherAttendance';
import TeacherGradebook from './pages/TeacherGradebook';
import TeacherAssignments from './pages/TeacherAssignments';
import MyTeachers from './pages/MyTeachers';
import CurriculumManagement from './pages/CurriculumManagement';
import HODClasses from './pages/HODClasses';
import HODReports from './pages/HODReports';
import DirectorStrategy from './pages/DirectorStrategy';
import DirectorFinance from './pages/DirectorFinance';
import DirectorPerformance from './pages/DirectorPerformance';
import DirectorReportsApprovals from './pages/DirectorReportsApprovals';
import FeeCollection from './pages/FeeCollection';
import ExpenseTracking from './pages/ExpenseTracking';
import PayrollManagement from './pages/PayrollManagement';
import InvoiceManagement from './pages/InvoiceManagement';
import ParentDashboard from './pages/ParentDashboard';
import ChildrenManagement from './pages/ChildrenManagement';
import ParentAttendance from './pages/ParentAttendance';
import ParentPayments from './pages/ParentPayments';
import ParentMessages from './pages/ParentMessages';

function App() {
    return (
        <UserRoleProvider>
            <Router>
                <Toaster position="top-right" reverseOrder={false} />
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Dashboard />} />
                        <Route path="students" element={<StudentManagement />} />
                        <Route path="teachers" element={<FacultyManagement />} />
                        <Route path="academics" element={<CourseManagement />} />
                        <Route path="my-courses" element={<StudentCourses />} />
                        <Route path="timetable" element={<StudentTimetable />} />
                        <Route path="grades" element={<StudentGrades />} />
                        <Route path="fees" element={<StudentFees />} />
                        <Route path="classroom" element={<TeacherClassroom />} />
                        <Route path="schedule" element={<TeacherSchedule />} />
                        <Route path="attendance" element={<TeacherAttendance />} />
                        <Route path="gradebook" element={<TeacherGradebook />} />
                        <Route path="assignments" element={<TeacherAssignments />} />
                        <Route path="department-teachers" element={<MyTeachers />} />
                        <Route path="curriculum" element={<CurriculumManagement />} />
                        <Route path="classes" element={<HODClasses />} />
                        <Route path="dept-reports" element={<HODReports />} />
                        <Route path="strategy" element={<DirectorStrategy />} />
                        <Route path="finance-overview" element={<DirectorFinance />} />
                        <Route path="performance" element={<DirectorPerformance />} />
                        <Route path="reports" element={<DirectorReportsApprovals />} />
                        <Route path="fee-collection" element={<FeeCollection />} />
                        <Route path="expenses" element={<ExpenseTracking />} />
                        <Route path="payroll" element={<PayrollManagement />} />
                        <Route path="invoices" element={<InvoiceManagement />} />
                        <Route path="parent-dashboard" element={<ParentDashboard />} />
                        <Route path="children" element={<ChildrenManagement />} />
                        <Route path="attendance-report" element={<ParentAttendance />} />
                        <Route path="payments" element={<ParentPayments />} />
                        <Route path="messages" element={<ParentMessages />} />
                        <Route path="courses" element={<div className="p-8"><h1 className="text-2xl font-bold">Course Management</h1><p className="mt-4 text-gray-600">Please use "Class & Subjects" (Academics) for class management.</p></div>} />
                        <Route path="finance" element={<FinanceDashboard />} />
                        <Route path="reports" element={<Reports />} />
                        <Route path="roles" element={<RoleManagement />} />
                        <Route path="settings" element={<SettingsPage />} />
                        <Route path="departments" element={<DepartmentManagement />} />
                    </Route>
                </Routes>
            </Router>
        </UserRoleProvider>
    );
}

export default App;
