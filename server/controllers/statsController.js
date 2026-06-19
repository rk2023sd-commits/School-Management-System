const { getModels } = require('../db/database');

const getDashboardStats = async (req, res) => {
    try {
        const { students, faculty, departments, courses } = getModels();
        
        const totalStudents = await students.countDocuments();
        const totalFaculty = await faculty.countDocuments();
        const totalDepts = await departments.countDocuments();
        
        // Count active courses by aggregating course list
        const deptsList = await courses.find();
        let totalCourses = 0;
        deptsList.forEach(dept => {
            if (dept.courses) {
                totalCourses += dept.courses.length;
            }
        });
        
        // Calculate fees dynamically based on student records
        const studentList = await students.find();
        let feesCollected = 120000; // Base baseline fee
        let feesPending = 10000;   // Base baseline pending
        
        studentList.forEach(s => {
            if (s.fees === 'Paid') {
                feesCollected += 1500;
            } else {
                feesPending += 1500;
            }
        });
        
        res.json({
            totalStudents,
            totalFaculty,
            totalDepts,
            totalCourses,
            feesCollected,
            feesPending,
            trends: {
                students: 12,
                faculty: 4,
                courses: 2,
                collected: 15,
                pending: -5
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getRecentActivities = async (req, res) => {
    try {
        const { activities } = getModels();
        let list = await activities.find();
        
        // Sort by createdAt descending
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        // Keep latest 10
        const latest = list.slice(0, 10);
        
        // Format time strings (e.g. "2 mins ago" or local time)
        const formatted = latest.map(act => {
            const diffMs = Date.now() - new Date(act.createdAt);
            const diffMins = Math.floor(diffMs / 60000);
            
            let timeStr = 'Just now';
            if (diffMins > 0 && diffMins < 60) {
                timeStr = `${diffMins} min${diffMins > 1 ? 's' : ''} ago`;
            } else if (diffMins >= 60 && diffMins < 1440) {
                const hours = Math.floor(diffMins / 60);
                timeStr = `${hours} hour${hours > 1 ? 's' : ''} ago`;
            } else if (diffMins >= 1440) {
                const days = Math.floor(diffMins / 1440);
                timeStr = `${days} day${days > 1 ? 's' : ''} ago`;
            }
            
            return {
                user: act.user || 'System',
                action: act.action,
                time: timeStr
            };
        });
        
        res.json(formatted);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createActivity = async (req, res) => {
    try {
        const { activities } = getModels();
        const { user, action } = req.body;
        const newAct = await activities.create({
            user: user || 'Administrator',
            action,
            createdAt: new Date()
        });
        res.status(201).json(newAct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getDashboardStats,
    getRecentActivities,
    createActivity
};
