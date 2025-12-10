/**
 * API Client for EduSense Django Backend
 * Handles all API communication with the Django REST API
 */

class APIClient {
    constructor(baseURL = (window && window.EDUSENSE_API_BASE) || 'http://127.0.0.1:8001/api') {
        this.baseURL = baseURL;
        this.token = localStorage.getItem('edusense_token');
        this.user = JSON.parse(localStorage.getItem('edusense_user') || 'null');
    }

    /**
     * Set authentication token
     */
    setToken(token) {
        this.token = token;
        localStorage.setItem('edusense_token', token);
    }

    /**
     * Get default headers with auth
     */
    getHeaders(includeAuth = true) {
        const headers = {
            'Content-Type': 'application/json',
        };
        if (includeAuth && this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }
        return headers;
    }

    /**
     * Make API request
     */
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: this.getHeaders(options.includeAuth !== false),
            ...options
        };

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                if (response.status === 401) {
                    // Token expired, redirect to login
                    this.logout();
                    window.location.href = 'login.html';
                }
                throw new Error(`API Error: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Request Failed:', error);
            throw error;
        }
    }

    /**
     * Authentication Methods
     */

    async register(userData) {
        return this.request('/users/register/', {
            method: 'POST',
            body: JSON.stringify(userData),
            includeAuth: false
        });
    }

    async login(username, password) {
        const data = await this.request('/users/login/', {
            method: 'POST',
            body: JSON.stringify({ username, password }),
            includeAuth: false
        });

        if (data) {
            this.user = data;
            localStorage.setItem('edusense_user', JSON.stringify(data));
        }

        return data;
    }

    async getCurrentUser() {
        return this.request('/users/me/');
    }

    logout() {
        this.token = null;
        this.user = null;
        localStorage.removeItem('edusense_token');
        localStorage.removeItem('edusense_user');
    }

    /**
     * Course Methods
     */

    async getCourses() {
        return this.request('/courses/');
    }

    async getCourse(id) {
        return this.request(`/courses/${id}/`);
    }

    async createCourse(courseData) {
        return this.request('/courses/', {
            method: 'POST',
            body: JSON.stringify(courseData)
        });
    }

    async enrollCourse(courseId) {
        return this.request(`/courses/${courseId}/enroll/`, {
            method: 'POST',
            body: JSON.stringify({})
        });
    }

    /**
     * Assignment Methods
     */

    async getAssignments() {
        return this.request('/assignments/');
    }

    async getAssignment(id) {
        return this.request(`/assignments/${id}/`);
    }

    async createAssignment(assignmentData) {
        return this.request('/assignments/', {
            method: 'POST',
            body: JSON.stringify(assignmentData)
        });
    }

    /**
     * Grade Methods
     */

    async getGrades() {
        return this.request('/grades/');
    }

    async getGrade(id) {
        return this.request(`/grades/${id}/`);
    }

    async submitGrade(gradeData) {
        return this.request('/grades/', {
            method: 'POST',
            body: JSON.stringify(gradeData)
        });
    }

    async gradeSubmission(gradeId, score, feedback = '') {
        return this.request(`/grades/${gradeId}/grade/`, {
            method: 'POST',
            body: JSON.stringify({ score, feedback })
        });
    }

    /**
     * Announcement Methods
     */

    async getAnnouncements() {
        return this.request('/announcements/');
    }

    async createAnnouncement(announcementData) {
        return this.request('/announcements/', {
            method: 'POST',
            body: JSON.stringify(announcementData)
        });
    }

    /**
     * User Profile Methods
     */

    async getProfile() {
        return this.request('/profiles/me/');
    }

    async updateProfile(profileData) {
        const profile = await this.getProfile();
        return this.request(`/profiles/${profile.id}/`, {
            method: 'PATCH',
            body: JSON.stringify(profileData)
        });
    }
}

// Create global instance
const api = new APIClient();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = APIClient;
}
