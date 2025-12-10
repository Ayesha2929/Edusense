// Admin Dashboard JavaScript

const SCHOOLS_KEY = 'edusense_admin_schools';

class AdminDashboard {
    constructor() {
        this.schools = this.loadSchools();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateDashboard();
        this.ensureAuth();
    }

    ensureAuth() {
        try {
            if (!currentAdmin || !currentAdmin()) {
                window.location.href = 'admin-login.html';
            }
        } catch (e) {
            console.warn('Admin auth check failed', e);
        }
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.admin-nav .nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const module = item.dataset.module;
                this.switchModule(module);
            });
        });

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                try {
                    logoutAdmin();
                } catch (e) {
                    localStorage.removeItem('edusense_admin_auth');
                    window.location.href = 'admin-login.html';
                }
            });
        }

        // Update user name
        this.updateAdminProfile();

        // Add buttons
        document.getElementById('addUserBtn')?.addEventListener('click', () => {
            document.getElementById('addUserModal').style.display = 'flex';
        });

        // Search
        document.querySelector('.search-box input')?.addEventListener('input', (e) => {
            this.searchData(e.target.value);
        });
    }

    updateAdminProfile() {
        try {
            const admin = currentAdmin && currentAdmin();
            if (admin) {
                const nameEl = document.getElementById('currentAdminName');
                if (nameEl) nameEl.textContent = admin.name;
            }
        } catch (e) {
            console.warn('Could not update admin profile', e);
        }
    }

    switchModule(module) {
        document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));
        document.getElementById(module).classList.add('active');

        document.querySelectorAll('.admin-nav .nav-item').forEach(item => item.classList.remove('active'));
        document.querySelector(`[data-module="${module}"]`).classList.add('active');

        const titles = {
            dashboard: 'Dashboard',
            users: 'Manage Students',
            teachers: 'Manage Teachers',
            schools: 'Manage Schools',
            reports: 'System Reports',
            settings: 'System Settings'
        };

        document.getElementById('pageTitle').textContent = titles[module] || module;

        if (module === 'teachers') {
            this.renderTeachers();
        } else if (module === 'users') {
            this.renderUsers();
        } else if (module === 'schools') {
            this.renderSchools();
        }
    }

    updateDashboard() {
        this.updateStats();
        this.populateRecentActivity();
    }

    updateStats() {
        const users = this.getAllUsers();
        const teachers = getTeachers();
        const schools = this.schools;

        document.getElementById('totalStudents').textContent = users.length;
        document.getElementById('totalTeachers').textContent = teachers.length;
        document.getElementById('totalSchools').textContent = schools.length;
        document.getElementById('systemHealth').textContent = '100%';
    }

    populateRecentActivity() {
        const activityList = document.getElementById('recentActivity');
        if (!activityList) return;

        const activities = [
            { msg: 'System initialized', time: new Date().toLocaleTimeString() },
            { msg: 'Demo admin account created', time: new Date().toLocaleTimeString() }
        ];

        if (activities.length === 0) {
            activityList.innerHTML = '<p class="empty-state">No recent activity.</p>';
            return;
        }

        activityList.innerHTML = activities.map(a => `
            <div class="activity-item">
                <span>${a.msg}</span>
                <span style="font-size:12px; color:var(--text-secondary);">${a.time}</span>
            </div>
        `).join('');
    }

    renderTeachers() {
        const tbody = document.getElementById('teachersTableBody');
        const teachers = getTeachers();

        if (teachers.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No teachers yet.</td></tr>';
            return;
        }

        tbody.innerHTML = teachers.map(teacher => `
            <tr>
                <td>${teacher.name}</td>
                <td>${teacher.email}</td>
                <td>N/A</td>
                <td><span class="status-badge online">Active</span></td>
                <td>${new Date().toLocaleDateString()}</td>
                <td>
                    <button class="btn-secondary" style="padding:4px 8px; font-size:11px;">Edit</button>
                    <button class="btn-secondary" style="padding:4px 8px; font-size:11px;">Remove</button>
                </td>
            </tr>
        `).join('');
    }

    renderUsers() {
        const tbody = document.getElementById('usersTableBody');
        const users = this.getAllUsers();

        if (users.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="empty-state">No students yet.</td></tr>';
            return;
        }

        tbody.innerHTML = users.map(user => `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="status-badge online">Active</span></td>
                <td>${new Date().toLocaleDateString()}</td>
                <td>
                    <button class="btn-secondary" style="padding:4px 8px; font-size:11px;">Edit</button>
                    <button class="btn-secondary" style="padding:4px 8px; font-size:11px;">Remove</button>
                </td>
            </tr>
        `).join('');
    }

    renderSchools() {
        const grid = document.getElementById('schoolsGrid');

        if (this.schools.length === 0) {
            grid.innerHTML = '<p class="empty-state">No schools registered. Add a school to get started.</p>';
            return;
        }

        grid.innerHTML = this.schools.map((school, i) => `
            <div class="school-card">
                <div class="school-header">${school.name}</div>
                <div class="school-info">
                    <p><strong>Location:</strong> ${school.location || 'N/A'}</p>
                    <p><strong>Teachers:</strong> ${school.teacherCount || 0}</p>
                    <p><strong>Students:</strong> ${school.studentCount || 0}</p>
                </div>
                <button class="btn-secondary" style="width:100%;">View Details</button>
            </div>
        `).join('');
    }

    getAllUsers() {
        try {
            return getUsers && getUsers() ? getUsers() : [];
        } catch (e) {
            return [];
        }
    }

    searchData(query) {
        const lowerQuery = query.toLowerCase();
        // Implement search across users, teachers, and schools
        console.log('Search:', lowerQuery);
    }

    loadSchools() {
        try {
            return JSON.parse(localStorage.getItem(SCHOOLS_KEY)) || [];
        } catch (e) {
            return [];
        }
    }

    saveSchools() {
        localStorage.setItem(SCHOOLS_KEY, JSON.stringify(this.schools));
    }

    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        if (!toast) return;
        
        toast.textContent = message;
        toast.className = `toast show ${type}`;

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Global function to switch module
function switchAdminModule(module) {
    if (window.adminDashboard) {
        window.adminDashboard.switchModule(module);
    }
}

// Global function to close modal
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    const dashboard = new AdminDashboard();
    window.adminDashboard = dashboard;
});
