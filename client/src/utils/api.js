const API_BASE_URL = 'http://localhost:5000/api';

const apiFetch = async (endpoint, options = {}) => {
    const url = `${API_BASE_URL}${endpoint}`;
    
    // Set headers
    const headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {})
    };

    const config = {
        ...options,
        headers
    };

    if (config.body && typeof config.body === 'object') {
        config.body = JSON.stringify(config.body);
    }

    try {
        const response = await fetch(url, config);
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `API error: ${response.status} ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error(`API Fetch error on ${endpoint}:`, error);
        throw error;
    }
};

export const api = {
    // Admin Stats & Activities
    getStats: () => apiFetch('/admin/stats'),
    getActivities: () => apiFetch('/admin/activities'),
    logActivity: (action) => apiFetch('/admin/activities', {
        method: 'POST',
        body: { action }
    }),

    // Students
    getStudents: (params = {}) => {
        const query = new URLSearchParams(params).toString();
        return apiFetch(`/students?${query}`);
    },
    getStudentById: (id) => apiFetch(`/students/${id}`),
    createStudent: (data) => apiFetch('/students', {
        method: 'POST',
        body: data
    }),
    updateStudent: (id, data) => apiFetch(`/students/${id}`, {
        method: 'PUT',
        body: data
    }),
    deleteStudent: (id) => apiFetch(`/students/${id}`, {
        method: 'DELETE'
    }),

    // Faculty
    getFaculty: (params = {}) => {
        const query = new URLSearchParams(params).toString();
        return apiFetch(`/faculty?${query}`);
    },
    getFacultyById: (id) => apiFetch(`/faculty/${id}`),
    createFaculty: (data) => apiFetch('/faculty', {
        method: 'POST',
        body: data
    }),
    updateFaculty: (id, data) => apiFetch(`/faculty/${id}`, {
        method: 'PUT',
        body: data
    }),
    deleteFaculty: (id) => apiFetch(`/faculty/${id}`, {
        method: 'DELETE'
    }),

    // Departments
    getDepartments: (params = {}) => {
        const query = new URLSearchParams(params).toString();
        return apiFetch(`/departments?${query}`);
    },
    getDepartmentById: (id) => apiFetch(`/departments/${id}`),
    createDepartment: (data) => apiFetch('/departments', {
        method: 'POST',
        body: data
    }),
    updateDepartment: (id, data) => apiFetch(`/departments/${id}`, {
        method: 'PUT',
        body: data
    }),
    deleteDepartment: (id) => apiFetch(`/departments/${id}`, {
        method: 'DELETE'
    }),

    // Courses & Curriculum
    getCourses: () => apiFetch('/courses'),
    getCurriculum: () => apiFetch('/courses/curriculum'),
    createCourse: (data) => apiFetch('/courses', {
        method: 'POST',
        body: data
    }),
    addSubject: (data) => apiFetch('/courses/subject', {
        method: 'POST',
        body: data
    }),
    deleteSubject: (courseName, semester, subjectId) => 
        apiFetch(`/courses/subject/${encodeURIComponent(courseName)}/${encodeURIComponent(semester)}/${subjectId}`, {
            method: 'DELETE'
        })
};
