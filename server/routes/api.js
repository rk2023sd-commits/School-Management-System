const express = require('express');
const router = express.Router();

const {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

const {
    getFaculty,
    getFacultyById,
    createFaculty,
    updateFaculty,
    deleteFaculty
} = require('../controllers/facultyController');

const {
    getDepartments,
    getDepartmentById,
    createDepartment,
    updateDepartment,
    deleteDepartment
} = require('../controllers/departmentController');

const {
    getCourses,
    getCurriculum,
    createCourse,
    addSubject,
    deleteSubject
} = require('../controllers/courseController');

const {
    getDashboardStats,
    getRecentActivities,
    createActivity
} = require('../controllers/statsController');

// Students Routes
router.get('/students', getStudents);
router.get('/students/:id', getStudentById);
router.post('/students', createStudent);
router.put('/students/:id', updateStudent);
router.delete('/students/:id', deleteStudent);

// Faculty Routes
router.get('/faculty', getFaculty);
router.get('/faculty/:id', getFacultyById);
router.post('/faculty', createFaculty);
router.put('/faculty/:id', updateFaculty);
router.delete('/faculty/:id', deleteFaculty);

// Department Routes
router.get('/departments', getDepartments);
router.get('/departments/:id', getDepartmentById);
router.post('/departments', createDepartment);
router.put('/departments/:id', updateDepartment);
router.delete('/departments/:id', deleteDepartment);

// Courses & Subjects Routes
router.get('/courses', getCourses);
router.get('/courses/curriculum', getCurriculum);
router.post('/courses', createCourse);
router.post('/courses/subject', addSubject);
router.delete('/courses/subject/:courseName/:semester/:subjectId', deleteSubject);

// Admin Stats & Activity Routes
router.get('/admin/stats', getDashboardStats);
router.get('/admin/activities', getRecentActivities);
router.post('/admin/activities', createActivity);

module.exports = router;
