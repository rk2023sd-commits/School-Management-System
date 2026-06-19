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

const getDepartments = async (req, res) => {
    try {
        const { departments, students, faculty, courses } = getModels();
        let list = await departments.find();
        
        // Dynamically compute student, faculty and course counts from other collections
        const allStudents = await students.find();
        const allFaculty = await faculty.find();
        const allCourses = await courses.find();
        
        // Match lists and update counters
        const updatedList = list.map(dept => {
            // Find student count for this department name/code
            const deptStudentsCount = allStudents.filter(s => s.dept === dept.name || s.dept.includes(dept.code)).length;
            // Find faculty count who teach in this department
            const deptFacultyCount = allFaculty.filter(f => f.departments && f.departments.some(d => d.includes(dept.name) || d.includes(dept.code))).length;
            
            return {
                ...dept,
                students: deptStudentsCount > 0 ? deptStudentsCount : (dept.students || 0),
                faculty: deptFacultyCount > 0 ? deptFacultyCount : (dept.faculty || 0),
            };
        });
        
        const { search } = req.query;
        let result = updatedList;
        if (search) {
            const lowerSearch = search.toLowerCase();
            result = result.filter(d => 
                d.name.toLowerCase().includes(lowerSearch) ||
                d.code.toLowerCase().includes(lowerSearch)
            );
        }
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getDepartmentById = async (req, res) => {
    try {
        const { departments } = getModels();
        const dept = await departments.findById(req.params.id);
        if (!dept) {
            return res.status(404).json({ message: 'Department not found' });
        }
        res.json(dept);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createDepartment = async (req, res) => {
    try {
        const { departments } = getModels();
        const deptData = req.body;
        
        if (!deptData.id) {
            const rand = Math.floor(100 + Math.random() * 900);
            deptData.id = `DEP-${rand}`;
        }
        if (!deptData.color) {
            const colors = [
                'bg-indigo-100 text-indigo-600',
                'bg-orange-100 text-orange-600',
                'bg-blue-100 text-blue-600',
                'bg-emerald-100 text-emerald-600',
                'bg-purple-100 text-purple-600'
            ];
            deptData.color = colors[Math.floor(Math.random() * colors.length)];
        }
        
        const newDept = await departments.create(deptData);
        await logAdminActivity(`Created new department "${newDept.name}" (${newDept.code})`);
        res.status(201).json(newDept);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateDepartment = async (req, res) => {
    try {
        const { departments } = getModels();
        const updatedDept = await departments.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedDept) {
            return res.status(404).json({ message: 'Department not found' });
        }
        await logAdminActivity(`Updated department "${updatedDept.name}"`);
        res.json(updatedDept);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteDepartment = async (req, res) => {
    try {
        const { departments } = getModels();
        const deletedDept = await departments.findByIdAndDelete(req.params.id);
        if (!deletedDept) {
            return res.status(404).json({ message: 'Department not found' });
        }
        await logAdminActivity(`Deleted department "${deletedDept.name}"`);
        res.json({ message: 'Department deleted successfully', department: deletedDept });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDepartments,
    getDepartmentById,
    createDepartment,
    updateDepartment,
    deleteDepartment
};
