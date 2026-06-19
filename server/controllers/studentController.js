const { getModels } = require('../db/database');

// Helper to log activities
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

const getStudents = async (req, res) => {
    try {
        const { students } = getModels();
        let list = await students.find();
        
        // Apply search query filter if exists
        const { search, dept, semester } = req.query;
        
        if (search) {
            const lowerSearch = search.toLowerCase();
            list = list.filter(student => 
                (student.name && student.name.toLowerCase().includes(lowerSearch)) ||
                (student.id && student.id.toLowerCase().includes(lowerSearch)) ||
                (student.email && student.email.toLowerCase().includes(lowerSearch))
            );
        }
        
        if (dept) {
            list = list.filter(student => student.dept === dept);
        }
        
        if (semester) {
            list = list.filter(student => student.semester.toString() === semester.toString());
        }
        
        res.json(list);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getStudentById = async (req, res) => {
    try {
        const { students } = getModels();
        const student = await students.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createStudent = async (req, res) => {
    try {
        const { students } = getModels();
        const studentData = req.body;
        
        // Generate automatic ID if not supplied
        if (!studentData.id) {
            const year = studentData.admissionYear || new Date().getFullYear();
            const deptCode = studentData.dept === 'Computer Science' ? 'CS' : 'GEN';
            const rand = Math.floor(100 + Math.random() * 900);
            studentData.id = `${year}-${deptCode}-${rand}`;
        }
        
        if (!studentData.avatar) {
            studentData.avatar = 'bg-indigo-100 text-indigo-600';
        }
        
        const newStudent = await students.create(studentData);
        await logAdminActivity(`Admitted new student "${newStudent.name}" (${newStudent.id})`);
        res.status(201).json(newStudent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateStudent = async (req, res) => {
    try {
        const { students } = getModels();
        const updatedStudent = await students.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }
        await logAdminActivity(`Updated profile of student "${updatedStudent.name}"`);
        res.json(updatedStudent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteStudent = async (req, res) => {
    try {
        const { students } = getModels();
        const deletedStudent = await students.findByIdAndDelete(req.params.id);
        if (!deletedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }
        await logAdminActivity(`Removed student record for "${deletedStudent.name}"`);
        res.json({ message: 'Student deleted successfully', student: deletedStudent });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};
