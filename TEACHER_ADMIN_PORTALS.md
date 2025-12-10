# Teacher & Admin Portals - EduSense

Complete authentication system with dedicated portals for students, teachers, and administrators.

## 📋 Portal Overview

### 1. **Student Portal** 
- **URL**: `/index.html` (after login at `/login.html`)
- **Features**: Dashboard, Timetable, Assignments, Grades, Subjects, Profile
- **Demo Account**: Standard user (demo@edusense.test / demo123)

### 2. **Teacher Portal**
- **URL**: `/teacher-dashboard.html` (after login at `/teacher-login.html`)
- **Features**: Marks upload, student performance tracking, analytics, insights
- **Demo Account**: teacher@edusense.test / teacher123

### 3. **Admin Portal**
- **URL**: `/admin-dashboard.html` (after login at `/admin-login.html`)
- **Features**: System management, user administration, reports, settings
- **Demo Account**: admin@edusense.test / admin123

---

## 🔐 Authentication System

### Role-Based Access

The system supports three user roles with separate authentication:

| Role | Login Page | Dashboard | Auth Key |
|------|-----------|-----------|----------|
| **Student** | `login.html` | `index.html` | `edusense_auth` |
| **Teacher** | `teacher-login.html` | `teacher-dashboard.html` | `edusense_teacher_auth` |
| **Admin** | `admin-login.html` | `admin-dashboard.html` | `edusense_admin_auth` |

### Demo Accounts

Use these credentials to test each portal:

```
Student:  demo@edusense.test / demo123
Teacher:  teacher@edusense.test / teacher123
Admin:    admin@edusense.test / admin123
```

### Auth Helper Functions

**In `auth.js`:**

```javascript
// Student Auth
loginUser(email, password)
registerUser(name, email, password)
currentUser()
ensureAuth(redirectTo)
logout()

// Teacher Auth
loginTeacher(email, password)
currentTeacher()
ensureTeacherAuth(redirectTo)
logoutTeacher()
getTeachers()
saveTeachers(teachers)

// Admin Auth
loginAdmin(email, password)
currentAdmin()
ensureAdminAuth(redirectTo)
logoutAdmin()
getAdmins()
saveAdmins(admins)
```

---

## 🏫 Teacher Portal (`teacher-dashboard.html`)

### Key Features

1. **Dashboard Overview**
   - Quick stats (total students, average score, at-risk count, top performers)
   - Performance distribution chart
   - Recent activity feed

2. **Marks Upload**
   - **Manual Entry**: Enter marks one by one with full details
   - **Bulk Upload**: Import CSV file with multiple marks at once
   - Validation and error handling

3. **Student Performance**
   - Individual performance cards with status badges
   - Filter by performance tier (All, At-Risk, Top Performers)
   - Search functionality

4. **Analytics**
   - Subject-wise performance averages
   - Assessment type distribution
   - Top and bottom performer comparisons

5. **AI Insights**
   - Automatic at-risk detection with suggestions
   - Class performance analysis
   - Excellence recognition

6. **Settings**
   - Profile management
   - Notification preferences
   - Data export

### Navigation Modules

- **Overview**: Dashboard with stats and charts
- **Upload Marks**: Manual or CSV bulk upload
- **Students**: Performance view and filtering
- **Analytics**: Detailed performance metrics
- **Insights**: AI-powered recommendations
- **Settings**: Profile and preferences

### Access Control

Teachers are redirected to `teacher-login.html` if not authenticated.
The portal checks for valid teacher session on every page load.

---

## 👑 Admin Portal (`admin-dashboard.html`)

### Key Features

1. **System Dashboard**
   - Total students, teachers, and schools stats
   - System health indicator
   - Quick action buttons
   - Recent activity log
   - System status (Database, Auth, API)

2. **User Management**
   - Add/edit/remove student accounts
   - View all users in a data table
   - Manage account status

3. **Teacher Management**
   - Add/edit/remove teachers
   - View teacher information
   - School assignments
   - Track teacher activity

4. **School Management**
   - Add/register schools
   - View school details
   - Track teacher and student counts
   - School status

5. **System Reports**
   - User activity reports
   - Teacher performance reports
   - System analytics
   - Performance distribution reports
   - CSV export functionality

6. **System Settings**
   - General settings (name, version, support email)
   - Security settings (2FA, session timeout, password policy)
   - Email configuration (SMTP, sender email)

### Navigation Modules

- **Dashboard**: System overview and quick actions
- **Users**: Student account management
- **Teachers**: Teacher account management
- **Schools**: School administration
- **Reports**: System reports and analytics
- **Settings**: System configuration

### Access Control

Admins are redirected to `admin-login.html` if not authenticated.
The portal enforces admin session validation on page load.

---

## 🔑 Authentication Files

### `auth.js`
Contains all authentication helper functions for students, teachers, and admins.

**Key Functions:**
```javascript
// Student functions
getUsers()
saveUsers(users)
findUserByEmail(email)
loginUser(email, password)
registerUser(name, email, password)
logout()
currentUser()
ensureAuth()

// Teacher functions
getTeachers()
saveTeachers(teachers)
loginTeacher(email, password)
logoutTeacher()
currentTeacher()
ensureTeacherAuth()

// Admin functions
getAdmins()
saveAdmins(admins)
loginAdmin(email, password)
logoutAdmin()
currentAdmin()
ensureAdminAuth()
```

### Login Pages

1. **`teacher-login.html`**
   - Teacher-specific login form
   - Demo account creation
   - Redirects to teacher dashboard on success
   - Teacher-themed branding

2. **`admin-login.html`**
   - Admin-specific login form
   - Demo account creation
   - Redirects to admin dashboard on success
   - Admin-themed branding

---

## 📊 Data Storage

All authentication and role data is stored in browser localStorage:

```javascript
// Keys for data storage
edusense_auth              // Current student session
edusense_users             // All student accounts
edusense_teacher_auth      // Current teacher session
edusense_teachers          // All teacher accounts
edusense_admin_auth        // Current admin session
edusense_admins            // All admin accounts
edusense_admin_schools     // School registry
```

---

## 🛠️ File Structure

```
Project Root/
├── landing.html                (Main landing page with portal links)
├── 
├── STUDENT PORTAL
├── login.html                  (Student login)
├── register.html               (Student registration)
├── index.html                  (Student dashboard)
│
├── TEACHER PORTAL
├── teacher-login.html          (Teacher login)
├── teacher-register.html       (Teacher registration - planned)
├── teacher-dashboard.html      (Teacher portal)
├── teacher.css                 (Teacher dashboard styles)
├── teacher.js                  (Teacher dashboard logic)
│
├── ADMIN PORTAL
├── admin-login.html            (Admin login)
├── admin-dashboard.html        (Admin portal)
├── admin.css                   (Admin dashboard styles)
├── admin.js                    (Admin dashboard logic)
│
├── SHARED RESOURCES
├── auth.js                     (Authentication for all roles)
├── auth.css                    (Auth pages styles)
├── styles.css                  (Global styles)
└── DOCUMENTATION
    ├── README.md
    ├── TEACHER_DASHBOARD_README.md
    ├── TEACHER_ADMIN_PORTALS.md (this file)
```

---

## 🚀 Quick Start

### For Students
1. Go to landing page
2. Click **"Student Login"** or **"Register"**
3. Use credentials or register a new account
4. Access student dashboard with modules

### For Teachers
1. Go to landing page
2. Click **"Teacher Login"** (in header or footer)
3. Use: `teacher@edusense.test / teacher123`
4. Access teacher dashboard
5. Upload marks and track students

### For Admins
1. Go to landing page
2. Click **"Admin Login"** (in footer)
3. Use: `admin@edusense.test / admin123`
4. Access admin portal
5. Manage users, teachers, and schools

---

## 🔒 Security Considerations

### Current Implementation (Demo)
- Passwords stored in plaintext in localStorage (for demonstration only)
- No encryption or hashing
- Sessions stored in browser localStorage

### Production Recommendations
1. **Server-Side Authentication**
   - Never store passwords on client side
   - Implement server-side session management
   - Use JWT or OAuth tokens

2. **Password Security**
   - Hash passwords with bcrypt/Argon2
   - Enforce strong password policies
   - Implement password reset functionality

3. **Data Protection**
   - Use HTTPS/TLS for all communications
   - Encrypt sensitive data in transit
   - Implement CSRF protection

4. **Access Control**
   - Server-side role validation
   - Fine-grained permission system
   - Audit logging

5. **Compliance**
   - GDPR compliance for EU users
   - FERPA compliance for education data
   - Regular security audits

---

## 📱 Responsive Design

All portals are fully responsive:

- **Desktop**: Full sidebar, multi-column layouts
- **Tablet**: Optimized navigation, card-based layouts
- **Mobile**: Bottom navigation, single-column view

---

## 🎯 User Flow Diagrams

### Student Flow
```
Landing → Student Login → Dashboard/Modules → Logout → Landing
```

### Teacher Flow
```
Landing → Teacher Login → Teacher Dashboard → Upload Marks → View Analytics → Logout → Landing
```

### Admin Flow
```
Landing → Admin Login → Admin Dashboard → Manage System → View Reports → Logout → Landing
```

---

## 🔗 Navigation Links

### Landing Page Navigation
- **Header**: Student Login, Teacher Login, Admin Login, Register
- **Hero CTAs**: Get Started, Student Login, Teacher Portal
- **Footer**: Privacy, Terms, Contact, Teacher Portal, Admin Portal

### Cross-Portal Links
- Teacher Dashboard footer → Can access admin panel link
- Admin Dashboard footer → Can access teacher panel link
- All login pages → Back to landing option

---

## 📈 Future Enhancements

1. **SSO Integration**
   - Google OAuth
   - Microsoft Teams integration
   - SAML support

2. **Mobile Apps**
   - iOS and Android apps
   - Offline functionality
   - Push notifications

3. **Advanced Analytics**
   - Predictive analytics for performance
   - Machine learning for recommendations
   - Trend analysis

4. **Integration Features**
   - Learning Management System (LMS) integration
   - Calendar synchronization
   - Gradebook sync

5. **Communication**
   - In-app messaging
   - Email notifications
   - SMS alerts

---

## 🆘 Troubleshooting

### Login Issues
**Problem**: "Account not found"
- **Solution**: Check email spelling, create account if new

**Problem**: "Incorrect password"
- **Solution**: Verify password, use demo credentials for testing

### Session Issues
**Problem**: "Redirected to login unexpectedly"
- **Solution**: Session may have expired, log in again

**Problem**: "localStorage not available"
- **Solution**: Enable cookies/storage in browser settings

---

## 📞 Support & Documentation

For complete documentation, refer to:
- `README.md` - Project overview
- `TEACHER_DASHBOARD_README.md` - Teacher portal details
- `DOCUMENTATION.md` - Core application documentation

---

**Built with ❤️ using EduSense - Smart Study Management**

Last Updated: December 6, 2025
