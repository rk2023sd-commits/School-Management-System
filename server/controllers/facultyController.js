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

const getFaculty = async (req, res) => {
    try {
        const { faculty } = getModels();
        let list = await faculty.find();
        
        const { search } = req.query;
        if (search) {
            const lowerSearch = search.toLowerCase();
            list = list.filter(member => 
                (member.name && member.name.toLowerCase().includes(lowerSearch)) ||
                (member.email && member.email.toLowerCase().includes(lowerSearch)) ||
                (member.departments && member.departments.some(d => d.toLowerCase().includes(lowerSearch)))
            );
        }
        res.json(list);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getFacultyById = async (req, res) => {
    try {
        const { faculty } = getModels();
        const member = await faculty.findById(req.params.id);
        if (!member) {
            return res.status(404).json({ message: 'Faculty member not found' });
        }
        res.json(member);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createFaculty = async (req, res) => {
    try {
        const { faculty } = getModels();
        const facultyData = req.body;
        
        if (!facultyData.id) {
            const rand = Math.floor(100 + Math.random() * 900);
            facultyData.id = `FAC-${rand}`;
        }
        if (!facultyData.avatar) {
            facultyData.avatar = 'bg-purple-100 text-purple-600';
        }
        if (typeof facultyData.departments === 'string') {
            facultyData.departments = facultyData.departments.split(',').map(d => d.trim());
        }
        if (typeof facultyData.subjects === 'string') {
            facultyData.subjects = facultyData.subjects.split(',').map(s => s.trim());
        } else if (!facultyData.subjects) {
            facultyData.subjects = [];
        }
        
        const newMember = await faculty.create(facultyData);
        await logAdminActivity(`Added faculty member "${newMember.name}" (${newMember.designation})`);
        res.status(201).json(newMember);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateFaculty = async (req, res) => {
    try {
        const { faculty } = getModels();
        const updateData = req.body;
        
        if (typeof updateData.departments === 'string') {
            updateData.departments = updateData.departments.split(',').map(d => d.trim());
        }
        if (typeof updateData.subjects === 'string') {
            updateData.subjects = updateData.subjects.split(',').map(s => s.trim());
        }
        
        const updatedMember = await faculty.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!updatedMember) {
            return res.status(404).json({ message: 'Faculty member not found' });
        }
        await logAdminActivity(`Updated profile of faculty member "${updatedMember.name}"`);
        res.json(updatedMember);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteFaculty = async (req, res) => {
    try {
        const { faculty } = getModels();
        const deletedMember = await faculty.findByIdAndDelete(req.params.id);
        if (!deletedMember) {
            return res.status(404).json({ message: 'Faculty member not found' });
        }
        await logAdminActivity(`Removed faculty member "${deletedMember.name}"`);
        res.json({ message: 'Faculty member deleted successfully', faculty: deletedMember });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getFaculty,
    getFacultyById,
    createFaculty,
    updateFaculty,
    deleteFaculty
};
