// ============================================
// EDUSENSE - Dynamic Data-Driven Dashboard
// ============================================

// DOM Elements
const navItems = document.querySelectorAll('.nav-item');
const modules = document.querySelectorAll('.module');
const pageTitle = document.getElementById('pageTitle');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');
const filterBtns = document.querySelectorAll('.filter-btn');

// Module titles
const moduleTitles = {
    dashboard: 'Dashboard',
    timetable: 'Timetable',
    assignments: 'All Assignments',
    grades: 'Grades & Performance',
    subjects: 'My Subjects',
    profile: 'Profile'
};

// Current logged-in user
let currentStudent = null;

// ============================================
// Initialize App with Dynamic Data
// ============================================

async function initializeApp() {
    try {
        // Ensure data is loaded
        if (!dataManager.isLoaded) {
            await dataManager.loadData();
        }

        // Get current student from auth
        try {
            currentStudent = currentUser && currentUser();
            if (!currentStudent) {
                console.warn('No student logged in');
                return;
            }
        } catch (e) {
            console.warn('Could not get current user:', e);
        }

        // Populate all modules with dynamic data
        populateDashboard();
        populateAssignments();
        populateGrades();
        populateSubjects();
        populateProfile();
        populateTimetable();

        console.log('✓ App initialized with dynamic data');
    } catch (error) {
        console.error('Failed to initialize app:', error);
    }
}

// ============================================
// Dashboard Module - Dynamic Population
// ============================================

function populateDashboard() {
    if (!currentStudent) return;

    const studentEmail = currentStudent.email;
    
    // Get student's enrolled courses
    const enrolledCourses = dataManager.getStudents()
        .find(s => s.email === studentEmail)?.enrolledCourses || [];
    
    // Get pending and completed assignments
    const allAssignments = enrolledCourses
        .flatMap(courseId => dataManager.getAssignmentsByCourse(courseId));
    
    const studentGrades = dataManager.getGradesByStudent(studentEmail);
    const submittedIds = new Set(studentGrades.map(g => g.assignmentId));
    
    const pendingAssignments = allAssignments.filter(a => !submittedIds.has(a.id));
    const completedAssignments = allAssignments.filter(a => submittedIds.has(a.id));

    // Update stats cards
    const statCards = document.querySelectorAll('.stats-row .stat-card');
    if (statCards[0]) {
        statCards[0].querySelector('.stat-number').textContent = pendingAssignments.length;
    }
    if (statCards[1]) {
        statCards[1].querySelector('.stat-number').textContent = completedAssignments.length;
    }

    // Update upcoming assignments
    const upcomingContainer = document.getElementById('upcomingAssignments');
    if (upcomingContainer) {
        const upcoming = pendingAssignments
            .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
            .slice(0, 5);

        upcomingContainer.innerHTML = upcoming.length > 0 ? upcoming.map(assignment => `
            <div class="assignment-item">
                <div>
                    <h4>${assignment.title}</h4>
                    <p class="small-text">${dataManager.getCourseById(assignment.course)?.name || assignment.course}</p>
                </div>
                <div class="due-date">Due: ${formatDate(assignment.dueDate)}</div>
            </div>
        `).join('') : '<p class="empty-state">No pending assignments</p>';
    }

    // Update average GPA
    const avgGPA = dataManager.calculateStudentAverage(studentEmail);
    const gpaElement = document.querySelector('.stat-card.card-purple .stat-number');
    if (gpaElement) {
        gpaElement.textContent = avgGPA > 0 ? (avgGPA / 100 * 4).toFixed(2) : '0.00';
    }

    // Update announcements
    const announcementsContainer = document.getElementById('announcements');
    if (announcementsContainer) {
        const announcements = dataManager.getAnnouncements().slice(0, 3);
        announcementsContainer.innerHTML = announcements.map(ann => `
            <div class="announcement-item ${ann.priority}">
                <h4>${ann.title}</h4>
                <p>${ann.message}</p>
                <small>${formatDate(ann.date)}</small>
            </div>
        `).join('');
    }
}

// ============================================
// Assignments Module - Dynamic Population
// ============================================

function populateAssignments() {
    if (!currentStudent) return;

    const studentEmail = currentStudent.email;
    const assignmentsContainer = document.getElementById('assignmentsList');
    
    if (!assignmentsContainer) return;

    // Get all assignments for enrolled courses
    const enrolledCourses = dataManager.getStudents()
        .find(s => s.email === studentEmail)?.enrolledCourses || [];
    
    const assignments = enrolledCourses
        .flatMap(courseId => dataManager.getAssignmentsByCourse(courseId))
        .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

    const studentGrades = dataManager.getGradesByStudent(studentEmail);
    const gradeMap = new Map(studentGrades.map(g => [g.assignmentId, g]));

    assignmentsContainer.innerHTML = assignments.length > 0 ? assignments.map(assignment => {
        const grade = gradeMap.get(assignment.id);
        const status = grade ? 'submitted' : 'pending';
        const scoreDisplay = grade ? `${grade.score}/${assignment.totalPoints}` : 'Not submitted';

        return `
            <div class="assignment-card card ${status}">
                <div class="assignment-header">
                    <h3>${assignment.title}</h3>
                    <span class="badge ${status}">${status.toUpperCase()}</span>
                </div>
                <p class="assignment-course">${dataManager.getCourseById(assignment.course)?.name || assignment.course}</p>
                <p class="assignment-description">${assignment.description}</p>
                <div class="assignment-meta">
                    <span><i class="fas fa-calendar"></i> Due: ${formatDate(assignment.dueDate)}</span>
                    <span><i class="fas fa-star"></i> Points: ${assignment.totalPoints}</span>
                    <span><i class="fas fa-award"></i> Score: ${scoreDisplay}</span>
                </div>
            </div>
        `;
    }).join('') : '<p class="empty-state">No assignments yet</p>';
}

// ============================================
// Grades Module - Dynamic Population
// ============================================

function populateGrades() {
    if (!currentStudent) return;

    const studentEmail = currentStudent.email;
    const gradesContainer = document.getElementById('gradesList');
    
    if (!gradesContainer) return;

    const enrolledCourses = dataManager.getStudents()
        .find(s => s.email === studentEmail)?.enrolledCourses || [];

    const courseGrades = enrolledCourses.map(courseId => {
        const course = dataManager.getCourseById(courseId);
        const grades = dataManager.getGradesByStudent(studentEmail)
            .filter(g => g.courseId === courseId);
        
        const avgScore = grades.length > 0 
            ? (grades.reduce((sum, g) => sum + g.score, 0) / grades.length).toFixed(2)
            : 'N/A';

        return { course, grades, avgScore };
    });

    gradesContainer.innerHTML = courseGrades.length > 0 ? courseGrades.map(({ course, avgScore }) => `
        <div class="grade-card card">
            <div class="grade-header">
                <h3>${course.name}</h3>
                <div class="grade-display ${getGradeColor(avgScore)}">
                    ${avgScore !== 'N/A' ? parseFloat(avgScore).toFixed(1) : 'N/A'}%
                </div>
            </div>
            <p class="grade-course">${course.id}</p>
            <div class="grade-bar">
                <div class="grade-fill" style="width: ${Math.min(parseFloat(avgScore) || 0, 100)}%"></div>
            </div>
        </div>
    `).join('') : '<p class="empty-state">No grades yet</p>';
}

// ============================================
// Subjects Module - Dynamic Population
// ============================================

function populateSubjects() {
    if (!currentStudent) return;

    const studentEmail = currentStudent.email;
    const subjectsContainer = document.getElementById('subjectsList');
    
    if (!subjectsContainer) return;

    const enrolledCourses = dataManager.getStudents()
        .find(s => s.email === studentEmail)?.enrolledCourses || [];

    const subjects = enrolledCourses.map(courseId => dataManager.getCourseById(courseId));

    subjectsContainer.innerHTML = subjects.length > 0 ? subjects.map(subject => `
        <div class="subject-card card">
            <div class="subject-icon">
                <i class="fas fa-book"></i>
            </div>
            <h3>${subject.name}</h3>
            <p class="subject-code">${subject.id}</p>
            <p class="subject-teacher">Teacher: ${subject.teacher}</p>
            <p class="subject-credits">Credits: ${subject.credits}</p>
            <div class="subject-stats">
                <span>${subject.students} Students</span>
            </div>
        </div>
    `).join('') : '<p class="empty-state">Not enrolled in any courses</p>';
}

// ============================================
// Timetable Module - Dynamic Population
// ============================================

function populateTimetable() {
    const timetableContainer = document.getElementById('timetableContent');
    if (!timetableContainer) return;

    // Sample timetable - can be extended with data from data.json
    const timetable = [
        { day: 'Monday', time: '09:00 AM', class: 'Mathematics', room: 'A101' },
        { day: 'Monday', time: '11:00 AM', class: 'English', room: 'B205' },
        { day: 'Tuesday', time: '10:00 AM', class: 'Physics', room: 'C301' },
        { day: 'Wednesday', time: '02:00 PM', class: 'Computer Science', room: 'D102' }
    ];

    timetableContainer.innerHTML = timetable.map(slot => `
        <div class="timetable-slot card">
            <h4>${slot.day}</h4>
            <p><strong>${slot.time}</strong></p>
            <p>${slot.class}</p>
            <p class="small-text">Room: ${slot.room}</p>
        </div>
    `).join('');
}

// ============================================
// Profile Module - Dynamic Population
// ============================================

function populateProfile() {
    if (!currentStudent) return;

    const student = dataManager.getStudentByEmail(currentStudent.email);
    if (!student) return;

    // Update profile header
    const profileName = document.getElementById('profileName');
    const profileStudentId = document.getElementById('profileStudentId');
    const profileEnrolled = document.getElementById('profileEnrolled');
    const profileAvatar = document.getElementById('profileAvatar');
    const profileEmail = document.getElementById('profileEmail');
    const profileGPA = document.getElementById('profileGPA');
    const profileRegDate = document.getElementById('profileRegDate');
    const profileCourses = document.getElementById('profileCourses');

    // Get initials for avatar
    const nameInitials = student.name.split(' ').map(n => n[0]).join('').toUpperCase();

    if (profileName) profileName.textContent = student.name;
    if (profileStudentId) profileStudentId.textContent = `Student ID: ${student.id}`;
    if (profileEnrolled) profileEnrolled.textContent = `Enrolled Courses: ${student.enrolledCourses.length}`;
    if (profileAvatar) profileAvatar.src = `https://via.placeholder.com/120?text=${nameInitials}`;
    if (profileEmail) profileEmail.textContent = student.email;
    if (profileGPA) profileGPA.textContent = student.gpa;
    if (profileRegDate) profileRegDate.textContent = formatDate(student.registrationDate);

    // Populate enrolled courses
    if (profileCourses) {
        const coursesHtml = student.enrolledCourses.map(courseId => {
            const course = dataManager.getCourseById(courseId);
            return `
                <div class="info-item">
                    <label>${course ? course.name : courseId}</label>
                    <p>${course ? `${course.credits} credits` : 'Course info'}</p>
                </div>
            `;
        }).join('');
        profileCourses.innerHTML = coursesHtml || '<div class="info-item"><label>No courses</label><p>Not enrolled in any courses</p></div>';
    }
}

// ============================================
// Navigation & Module Switching
// ============================================

function switchModule(moduleName) {
    modules.forEach(module => module.classList.remove('active'));
    const selectedModule = document.getElementById(moduleName);
    if (selectedModule) {
        selectedModule.classList.add('active');
        pageTitle.textContent = moduleTitles[moduleName] || 'Dashboard';
        
        navItems.forEach(item => item.classList.remove('active'));
        const activeNav = document.querySelector(`[data-module="${moduleName}"]`);
        if (activeNav) activeNav.classList.add('active');

        if (window.innerWidth <= 768) {
            sidebar?.classList.remove('active');
        }
    }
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

function getGradeColor(score) {
    score = parseFloat(score);
    if (score >= 90) return 'excellent';
    if (score >= 80) return 'good';
    if (score >= 70) return 'average';
    return 'poor';
}

function showNotification(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #2563eb, #06b6d4);
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 8px 20px rgba(37,99,235,0.4);
        z-index: 9999;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ============================================
// Event Listeners
// ============================================

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const moduleName = item.getAttribute('data-module');
        if (moduleName) switchModule(moduleName);
    });
});

menuToggle?.addEventListener('click', () => {
    sidebar?.classList.toggle('active');
});

// Search functionality
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length > 0) {
            const activeModule = document.querySelector('.module.active');
            if (activeModule) {
                const cards = activeModule.querySelectorAll('.card, .assignment-card, .subject-card');
                cards.forEach(card => {
                    const text = card.textContent.toLowerCase();
                    card.style.display = text.includes(query) ? 'block' : 'none';
                });
            }
        }
    });
}

// ============================================
// App Startup
// ============================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}
