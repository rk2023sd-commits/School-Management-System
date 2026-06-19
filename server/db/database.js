const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Initial mock data seeds
const initialSeeds = {
    students: [
        {
            id: '2023-CS-045',
            name: 'Alex Johnson',
            dept: 'Computer Science',
            course: 'B.Tech',
            semester: 4,
            gpa: 3.8,
            attendance: 92,
            fees: 'Paid',
            email: 'alex.j@college.edu',
            phone: '+1 234-567-8901',
            admissionYear: 2023,
            status: 'Active',
            avatar: 'bg-indigo-100 text-indigo-600'
        },
        {
            id: '2022-ME-112',
            name: 'Sarah Williams',
            dept: 'Mechanical',
            course: 'B.Tech',
            semester: 6,
            gpa: 3.5,
            attendance: 85,
            fees: 'Pending',
            email: 'sarah.w@college.edu',
            phone: '+1 234-567-8902',
            admissionYear: 2022,
            status: 'Active',
            avatar: 'bg-pink-100 text-pink-600'
        },
        {
            id: '2024-MBA-008',
            name: 'Michael Brown',
            dept: 'Business',
            course: 'MBA',
            semester: 1,
            gpa: 4.0,
            attendance: 98,
            fees: 'Paid',
            email: 'michael.b@college.edu',
            phone: '+1 234-567-8903',
            admissionYear: 2024,
            status: 'Active',
            avatar: 'bg-blue-100 text-blue-600'
        }
    ],
    faculty: [
        {
            id: 'FAC-001',
            name: 'Dr. Sarah Wilson',
            email: 'sarah.w@college.edu',
            phone: '+1 234-567-8901',
            departments: ['Computer Science', 'Artificial Intelligence'],
            designation: 'Professor',
            qualification: 'Ph.D. in Computer Science',
            experience: '12 Years',
            subjects: ['Data Structures', 'Machine Learning', 'AI Ethics'],
            workload: 18,
            status: 'Active',
            avatar: 'bg-purple-100 text-purple-600',
            ratings: 4.8
        },
        {
            id: 'FAC-002',
            name: 'Prof. James Rodriguez',
            email: 'james.r@college.edu',
            phone: '+1 234-567-8902',
            departments: ['Mechanical Engineering'],
            designation: 'Associate Professor',
            qualification: 'M.Tech in Thermodynamics',
            experience: '8 Years',
            subjects: ['Fluid Mechanics', 'Thermodynamics'],
            workload: 22,
            status: 'Active',
            avatar: 'bg-orange-100 text-orange-600',
            ratings: 4.5
        },
        {
            id: 'FAC-003',
            name: 'Ms. Emily Chen',
            email: 'emily.c@college.edu',
            phone: '+1 234-567-8903',
            departments: ['Electrical Engineering', 'Electronics'],
            designation: 'Assistant Professor',
            qualification: 'M.S. in Electrical Engineering',
            experience: '4 Years',
            subjects: ['Circuit Theory', 'Digital Logic'],
            workload: 20,
            status: 'On Leave',
            avatar: 'bg-blue-100 text-blue-600',
            ratings: 4.2
        }
    ],
    departments: [
        {
            id: 'DEP-001',
            name: 'Computer Science & Engineering',
            code: 'CSE',
            hod: 'Dr. Sarah Wilson',
            faculty: 24,
            students: 450,
            courses: 12,
            status: 'Active',
            budget: 120000,
            color: 'bg-indigo-100 text-indigo-600'
        },
        {
            id: 'DEP-002',
            name: 'Mechanical Engineering',
            code: 'ME',
            hod: 'Prof. James Rodriguez',
            faculty: 18,
            students: 320,
            courses: 8,
            status: 'Active',
            budget: 95000,
            color: 'bg-orange-100 text-orange-600'
        },
        {
            id: 'DEP-003',
            name: 'Electrical Engineering',
            code: 'EE',
            hod: 'Dr. Emily Chen',
            faculty: 20,
            students: 280,
            courses: 10,
            status: 'Active',
            budget: 110000,
            color: 'bg-blue-100 text-blue-600'
        },
        {
            id: 'DEP-004',
            name: 'Civil Engineering',
            code: 'CE',
            hod: 'Vacant',
            faculty: 15,
            students: 250,
            courses: 8,
            status: 'Inactive',
            budget: 85000,
            color: 'bg-emerald-100 text-emerald-600'
        }
    ],
    courses: [
        {
            id: 'dept1',
            name: 'Computer Science',
            courses: ['B.Tech CS', 'M.Tech AI', 'BCA'],
            curriculum: {
                'B.Tech CS': {
                    semesters: 8,
                    subjects: {
                        'Sem 1': [
                            { id: 101, name: 'Engineering Mathematics I', code: 'MAT101', credits: 4, type: 'Core' },
                            { id: 102, name: 'Programming in C', code: 'CS101', credits: 3, type: 'Core' },
                            { id: 103, name: 'Engineering Physics', code: 'PHY101', credits: 4, type: 'Core' }
                        ],
                        'Sem 2': [
                            { id: 201, name: 'Data Structures', code: 'CS201', credits: 4, type: 'Core' },
                            { id: 202, name: 'Digital Logic', code: 'CS202', credits: 3, type: 'Core' }
                        ],
                        'Sem 3': [
                            { id: 301, name: 'Object Oriented Programming', code: 'CS301', credits: 4, type: 'Core' },
                            { id: 302, name: 'Database Management Systems', code: 'CS302', credits: 4, type: 'Core' }
                        ]
                    }
                }
            }
        },
        {
            id: 'dept2',
            name: 'Mechanical Engineering',
            courses: ['B.Tech ME', 'M.Tech Thermal'],
            curriculum: {
                'B.Tech ME': {
                    semesters: 8,
                    subjects: {
                        'Sem 1': [
                            { id: 401, name: 'Thermodynamics Intro', code: 'ME101', credits: 4, type: 'Core' }
                        ]
                    }
                }
            }
        },
        {
            id: 'dept3',
            name: 'Business Administration',
            courses: ['BBA', 'MBA'],
            curriculum: {
                'MBA': {
                    semesters: 4,
                    subjects: {
                        'Sem 1': [
                            { id: 501, name: 'Management Principles', code: 'MGT101', credits: 3, type: 'Core' },
                            { id: 502, name: 'Financial Accounting', code: 'ACC101', credits: 4, type: 'Core' }
                        ]
                    }
                }
            }
        }
    ],
    activities: [
        { user: 'Dr. Sarah Wilson', action: 'Added a new course "Advanced Mathematics"', time: '2 mins ago', createdAt: new Date(Date.now() - 2 * 60 * 1000) },
        { user: 'Prof. James Rodriguez', action: 'Approved student registrations', time: '1 hour ago', createdAt: new Date(Date.now() - 60 * 60 * 1000) },
        { user: 'Ms. Emily Chen', action: 'Updated the exam schedule', time: '3 hours ago', createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000) },
        { user: 'System', action: 'Automated backup completed', time: '5 hours ago', createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000) }
    ]
};

// File-based database engine
class FileModel {
    constructor(name) {
        this.name = name;
        this.filePath = path.join(dataDir, `${name}.json`);
        this.init();
    }

    init() {
        if (!fs.existsSync(this.filePath)) {
            fs.writeFileSync(this.filePath, JSON.stringify(initialSeeds[this.name] || [], null, 4), 'utf8');
        }
    }

    read() {
        try {
            const content = fs.readFileSync(this.filePath, 'utf8');
            return JSON.parse(content);
        } catch (e) {
            console.error(`Error reading database file: ${this.filePath}`, e);
            return [];
        }
    }

    write(data) {
        try {
            fs.writeFileSync(this.filePath, JSON.stringify(data, null, 4), 'utf8');
        } catch (e) {
            console.error(`Error writing database file: ${this.filePath}`, e);
        }
    }

    async find(query = {}) {
        const items = this.read();
        return items.filter(item => {
            for (const key in query) {
                if (Array.isArray(item[key])) {
                    if (!item[key].includes(query[key])) return false;
                } else if (item[key] !== query[key]) {
                    return false;
                }
            }
            return true;
        });
    }

    async findOne(query = {}) {
        const items = this.read();
        return items.find(item => {
            for (const key in query) {
                if (item[key] !== query[key]) return false;
            }
            return true;
        }) || null;
    }

    async findById(id) {
        const items = this.read();
        return items.find(item => item.id === id || item._id === id) || null;
    }

    async create(doc) {
        const items = this.read();
        const newDoc = {
            _id: Math.random().toString(36).substring(2, 9),
            ...doc,
            createdAt: new Date()
        };
        items.push(newDoc);
        this.write(items);
        return newDoc;
    }

    async findByIdAndUpdate(id, update, options = {}) {
        const items = this.read();
        const index = items.findIndex(item => item.id === id || item._id === id);
        if (index === -1) return null;
        
        items[index] = {
            ...items[index],
            ...update,
            updatedAt: new Date()
        };
        this.write(items);
        return items[index];
    }

    async findByIdAndDelete(id) {
        const items = this.read();
        const index = items.findIndex(item => item.id === id || item._id === id);
        if (index === -1) return null;
        
        const removed = items.splice(index, 1)[0];
        this.write(items);
        return removed;
    }

    async countDocuments(query = {}) {
        const matched = await this.find(query);
        return matched.length;
    }
}

// Check MongoDB connection or fallback
let dbType = 'file';
const dbModels = {};

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/school_management_system';
        console.log(`Connecting to MongoDB at: ${mongoUri}...`);
        
        // Connect with a short timeout to prevent hanging the application in case MongoDB is offline
        await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 2000
        });
        
        console.log('MongoDB Connected successfully!');
        dbType = 'mongo';
        
        // Define schemas & register models dynamically
        const studentSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
        const facultySchema = new mongoose.Schema({}, { strict: false, timestamps: true });
        const departmentSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
        const courseSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
        const activitySchema = new mongoose.Schema({}, { strict: false, timestamps: true });

        dbModels.students = mongoose.models.Student || mongoose.model('Student', studentSchema);
        dbModels.faculty = mongoose.models.Faculty || mongoose.model('Faculty', facultySchema);
        dbModels.departments = mongoose.models.Department || mongoose.model('Department', departmentSchema);
        dbModels.courses = mongoose.models.Course || mongoose.model('Course', courseSchema);
        dbModels.activities = mongoose.models.Activity || mongoose.model('Activity', activitySchema);
        
        // Seed MongoDB if empty
        for (const modelKey of Object.keys(initialSeeds)) {
            const count = await dbModels[modelKey].countDocuments();
            if (count === 0) {
                console.log(`Seeding initial ${modelKey} into MongoDB...`);
                await dbModels[modelKey].insertMany(initialSeeds[modelKey]);
            }
        }
        
    } catch (err) {
        console.warn('MongoDB connection failed. Gracefully falling back to JSON local file database!');
        console.warn(`Error message: ${err.message}`);
        dbType = 'file';
        
        // Initialize file databases
        dbModels.students = new FileModel('students');
        dbModels.faculty = new FileModel('faculty');
        dbModels.departments = new FileModel('departments');
        dbModels.courses = new FileModel('courses');
        dbModels.activities = new FileModel('activities');
    }
};

// Export active db interface
module.exports = {
    connectDB,
    getDbType: () => dbType,
    getModels: () => dbModels
};
