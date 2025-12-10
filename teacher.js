// ============================================
// Teacher Dashboard - Dynamic Data Version
// ============================================

let currentTeacherData = null;
let teacherCourses = [];

// ============================================
// Initialize Dashboard with Dynamic Data
// ============================================

async function initTeacherDashboard() {
    try {
        // Ensure data is loaded
        if (!dataManager.isLoaded) {
            await dataManager.loadData();
        }

        // Get current teacher
        try {
            currentTeacherData = currentTeacher && currentTeacher();
            if (!currentTeacherData) {
                console.warn('No teacher logged in');
                window.location.href = 'teacher-login.html';
                return;
            }
        } catch (e) {
            console.warn('Could not get current teacher:', e);
        }

        // Get teacher's courses
        teacherCourses = dataManager.getCoursesByTeacher(currentTeacherData.email);

        // Populate dashboard sections
        populateTeacherOverview();
        populateTeacherStudents();
        setupTeacherEventListeners();

        console.log('✓ Teacher dashboard initialized with dynamic data');
    } catch (error) {
        console.error('Failed to initialize teacher dashboard:', error);
    }
}

// ============================================
// Populate Overview Section
// ============================================

function populateTeacherOverview() {
    if (!currentTeacherData) return;

    // Get all students in teacher's courses
    const allStudents = teacherCourses
        .flatMap(course => dataManager.getStudentsByCourse(course.id));
    
    const uniqueStudents = [...new Set(allStudents.map(s => s.email))]
        .map(email => dataManager.getStudentByEmail(email));

    // Get all grades for teacher's courses
    const grades = teacherCourses
        .flatMap(course => dataManager.getGradesByCourse(course.id));

    const avgScore = grades.length > 0
        ? (grades.reduce((sum, g) => sum + g.score, 0) / grades.length).toFixed(2)
        : '0';

    // Update stat cards
    const totalStudentsEl = document.getElementById('totalStudents');
    const avgScoreEl = document.getElementById('avgScore');
    
    if (totalStudentsEl) totalStudentsEl.textContent = uniqueStudents.length;
    if (avgScoreEl) avgScoreEl.textContent = parseFloat(avgScore).toFixed(1) + '%';

    // Populate courses section
    const coursesContainer = document.querySelector('[data-container="courses"]');
    if (coursesContainer) {
        coursesContainer.innerHTML = teacherCourses.length > 0 ? teacherCourses.map(course => `
            <div class="course-card card">
                <div class="course-header">
                    <h4>${course.name}</h4>
                    <span class="badge">${course.students} Students</span>
                </div>
                <p class="course-code">${course.id}</p>
                <p class="course-credits">Credits: ${course.credits}</p>
            </div>
        `).join('') : '<p class="empty-state">No courses assigned</p>';
    }
}

// ============================================
// Populate Students Section
// ============================================

function populateTeacherStudents() {
    if (!currentTeacherData || teacherCourses.length === 0) return;

    const studentsContainer = document.getElementById('studentsList');
    if (!studentsContainer) return;

    // Get unique students across all teacher's courses
    const allStudents = teacherCourses
        .flatMap(course => dataManager.getStudentsByCourse(course.id));
    
    const uniqueStudents = [...new Set(allStudents.map(s => s.email))]
        .map(email => dataManager.getStudentByEmail(email));

    studentsContainer.innerHTML = uniqueStudents.length > 0 ? uniqueStudents.map(student => {
        const studentGrades = dataManager.getGradesByStudent(student.email)
            .filter(g => teacherCourses.some(c => c.id === g.courseId));
        
        const avgGrade = studentGrades.length > 0
            ? (studentGrades.reduce((sum, g) => sum + g.score, 0) / studentGrades.length).toFixed(2)
            : 'N/A';

        const status = avgGrade >= 80 ? 'excellent' : avgGrade >= 70 ? 'good' : 'at-risk';

        return `
            <div class="student-card card ${status}">
                <div class="student-header">
                    <h4>${student.name}</h4>
                    <span class="badge ${status}">${status.toUpperCase()}</span>
                </div>
                <p class="student-email">${student.email}</p>
                <p class="student-avg">Average: <strong>${avgGrade !== 'N/A' ? avgGrade + '%' : avgGrade}</strong></p>
                <p class="student-gpa">GPA: ${student.gpa}</p>
            </div>
        `;
    }).join('') : '<p class="empty-state">No students assigned</p>';
}

// ============================================
// Setup Event Listeners
// ============================================

function setupTeacherEventListeners() {
    // Module switching
    document.querySelectorAll('.teacher-nav .nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const module = item.getAttribute('data-module');
            switchTeacherModule(module);
        });
    });

    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const studentCards = document.querySelectorAll('.student-card');
            studentCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(query) ? 'block' : 'none';
            });
        });
    }

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const filter = e.target.getAttribute('data-filter');
            filterStudentsByStatus(filter);
        });
    });
}

// ============================================
// Module Switching
// ============================================

function switchTeacherModule(moduleName) {
    document.querySelectorAll('.teacher-main .module').forEach(m => m.classList.remove('active'));
    const module = document.getElementById(moduleName);
    if (module) {
        module.classList.add('active');
        const pageTitle = document.getElementById('pageTitle');
        if (pageTitle) pageTitle.textContent = getModuleTitle(moduleName);

        document.querySelectorAll('.teacher-nav .nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-module="${moduleName}"]`)?.classList.add('active');
    }
}

function getModuleTitle(module) {
    const titles = {
        overview: 'Dashboard Overview',
        marks: 'Upload Marks',
        students: 'Students',
        analytics: 'Analytics',
        insights: 'Insights',
        settings: 'Settings'
    };
    return titles[module] || 'Dashboard';
}

// ============================================
// Filter & Search Functions
// ============================================

function filterStudentsByStatus(status) {
    const studentCards = document.querySelectorAll('.student-card');
    studentCards.forEach(card => {
        if (status === 'all' || card.classList.contains(status)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ============================================
// Utility Functions
// ============================================

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

// ============================================
// App Startup
// ============================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTeacherDashboard);
} else {
    initTeacherDashboard();
}
