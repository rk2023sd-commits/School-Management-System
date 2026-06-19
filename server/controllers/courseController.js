const { getModels } = require('../db/database');

const logAdminActivity = async (action) => {
    try {
        const { activities } = getModels();
        await activities.create({
            user: 'Administrator',
            action,
            createdAt: new Date()
        });
    } catch (e) {
        console.error('Error logging activity:', e);
    }
};

const getCourses = async (req, res) => {
    try {
        const { courses } = getModels();
        const list = await courses.find();
        res.json(list);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getCurriculum = async (req, res) => {
    try {
        const { courses } = getModels();
        const list = await courses.find();
        
        // Accumulate curriculum from all course documents into a single dictionary
        const curriculum = {};
        list.forEach(dept => {
            if (dept.curriculum) {
                Object.keys(dept.curriculum).forEach(courseName => {
                    curriculum[courseName] = dept.curriculum[courseName];
                });
            }
        });
        res.json(curriculum);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createCourse = async (req, res) => {
    try {
        const { courses } = getModels();
        const { deptId, courseName, semesters } = req.body;
        
        const dept = await courses.findById(deptId);
        if (!dept) {
            return res.status(404).json({ message: 'Department not found' });
        }
        
        // Add course name to list of courses if not already there
        if (!dept.courses) dept.courses = [];
        if (!dept.courses.includes(courseName)) {
            dept.courses.push(courseName);
        }
        
        // Create empty curriculum entry
        if (!dept.curriculum) dept.curriculum = {};
        dept.curriculum[courseName] = {
            semesters: semesters || 8,
            subjects: {}
        };
        
        // Initialize empty semesters
        for (let i = 1; i <= (semesters || 8); i++) {
            dept.curriculum[courseName].subjects[`Sem ${i}`] = [];
        }
        
        await courses.findByIdAndUpdate(deptId || dept.id || dept._id, dept);
        await logAdminActivity(`Created course "${courseName}" in department "${dept.name}"`);
        res.status(201).json(dept);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const addSubject = async (req, res) => {
    try {
        const { courses } = getModels();
        const { courseName, semester, subject } = req.body;
        
        // Find the department containing this course
        const list = await courses.find();
        const dept = list.find(d => d.courses && d.courses.includes(courseName));
        if (!dept) {
            return res.status(404).json({ message: `Course "${courseName}" not found` });
        }
        
        const curriculum = dept.curriculum || {};
        if (!curriculum[courseName]) {
            return res.status(404).json({ message: `Curriculum for "${courseName}" not found` });
        }
        
        if (!curriculum[courseName].subjects) {
            curriculum[courseName].subjects = {};
        }
        
        if (!curriculum[courseName].subjects[semester]) {
            curriculum[courseName].subjects[semester] = [];
        }
        
        const newSubject = {
            id: Date.now(),
            ...subject
        };
        
        curriculum[courseName].subjects[semester].push(newSubject);
        dept.curriculum = curriculum;
        
        await courses.findByIdAndUpdate(dept.id || dept._id, dept);
        await logAdminActivity(`Added subject "${newSubject.name}" to ${courseName} ${semester}`);
        
        res.status(201).json(newSubject);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteSubject = async (req, res) => {
    try {
        const { courses } = getModels();
        const { courseName, semester, subjectId } = req.params;
        
        // Find the department containing this course
        const list = await courses.find();
        const dept = list.find(d => d.courses && d.courses.includes(courseName));
        if (!dept) {
            return res.status(404).json({ message: `Course "${courseName}" not found` });
        }
        
        const curriculum = dept.curriculum || {};
        if (!curriculum[courseName] || !curriculum[courseName].subjects || !curriculum[courseName].subjects[semester]) {
            return res.status(404).json({ message: 'Curriculum or semester not found' });
        }
        
        const subjectsList = curriculum[courseName].subjects[semester];
        const subjectToDelete = subjectsList.find(s => s.id.toString() === subjectId.toString());
        
        curriculum[courseName].subjects[semester] = subjectsList.filter(s => s.id.toString() !== subjectId.toString());
        dept.curriculum = curriculum;
        
        await courses.findByIdAndUpdate(dept.id || dept._id, dept);
        
        if (subjectToDelete) {
            await logAdminActivity(`Removed subject "${subjectToDelete.name}" from ${courseName} ${semester}`);
        }
        
        res.json({ message: 'Subject removed successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getCourses,
    getCurriculum,
    createCourse,
    addSubject,
    deleteSubject
};
