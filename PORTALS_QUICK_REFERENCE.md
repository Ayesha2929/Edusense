# EduSense - Complete Portal Guide

Quick reference for all portals and demo accounts.

## 🎯 Portal Access

| Portal | Login URL | Demo Email | Demo Password | Dashboard |
|--------|-----------|-----------|---------------|-----------|
| **Student** | `/login.html` | demo@edusense.test | demo123 | `/index.html` |
| **Teacher** | `/teacher-login.html` | teacher@edusense.test | teacher123 | `/teacher-dashboard.html` |
| **Admin** | `/admin-login.html` | admin@edusense.test | admin123 | `/admin-dashboard.html` |

## 📚 Key Features by Portal

### Student Dashboard (`/index.html`)
- 📊 Dashboard with stats
- 📅 Timetable management
- ✅ Assignment tracking
- ⭐ Grade tracking
- 📖 Subject management
- 👤 Profile settings

### Teacher Dashboard (`/teacher-dashboard.html`)
- 📈 Class overview
- ⬆️ Mark upload (manual + CSV)
- 👥 Student performance tracking
- 📊 Analytics and insights
- 🤖 AI-powered recommendations
- ⚙️ Teacher settings

### Admin Dashboard (`/admin-dashboard.html`)
- 📊 System overview
- 👥 Student management
- 🏫 Teacher management
- 🏢 School management
- 📋 System reports
- ⚙️ System configuration

## 🚀 Getting Started

### 1. Open Landing Page
```
Open: landing.html
```

### 2. Choose Your Portal

**For Students:**
- Click "Student Login" or "Register"
- Use demo account: `demo@edusense.test / demo123`

**For Teachers:**
- Click "Teacher Login" in header or footer
- Use demo account: `teacher@edusense.test / teacher123`

**For Admins:**
- Click "Admin Login" in footer
- Use demo account: `admin@edusense.test / admin123`

## 📁 File Organization

### Authentication Files
- `auth.js` - All authentication functions (shared)
- `auth.css` - Login page styles

### Student Portal
- `login.html` - Student login
- `register.html` - Student registration
- `index.html` - Student dashboard
- `styles.css` - Global styles
- `script.js` - Student dashboard logic

### Teacher Portal
- `teacher-login.html` - Teacher login
- `teacher-dashboard.html` - Teacher dashboard
- `teacher.css` - Teacher dashboard styles
- `teacher.js` - Teacher dashboard logic

### Admin Portal
- `admin-login.html` - Admin login
- `admin-dashboard.html` - Admin dashboard
- `admin.css` - Admin dashboard styles
- `admin.js` - Admin dashboard logic

### Landing Page
- `landing.html` - Main landing page with all portals
- `auth.css` - Landing page styles

## 🔑 Authentication Functions

### Student Auth (in auth.js)
```javascript
loginUser(email, password)           // Login user
registerUser(name, email, password)  // Register new user
currentUser()                        // Get current user
logout()                             // Logout current user
ensureAuth(redirectTo)               // Check auth and redirect if needed
```

### Teacher Auth (in auth.js)
```javascript
loginTeacher(email, password)        // Login teacher
currentTeacher()                     // Get current teacher
logoutTeacher()                      // Logout teacher
ensureTeacherAuth(redirectTo)        // Check teacher auth
getTeachers()                        // Get all teachers
saveTeachers(teachers)               // Save teachers
```

### Admin Auth (in auth.js)
```javascript
loginAdmin(email, password)          // Login admin
currentAdmin()                       // Get current admin
logoutAdmin()                        // Logout admin
ensureAdminAuth(redirectTo)          // Check admin auth
getAdmins()                          // Get all admins
saveAdmins(admins)                   // Save admins
```

## 💾 LocalStorage Keys

```javascript
edusense_auth              // Current student session
edusense_users             // Student accounts
edusense_teacher_auth      // Current teacher session
edusense_teachers          // Teacher accounts
edusense_admin_auth        // Current admin session
edusense_admins            // Admin accounts
edusense_admin_schools     // School registry
```

## 🎓 Teacher Portal Features

### Upload Marks
**Manual Entry:**
- Select student
- Enter subject, marks, total marks
- Choose assessment type
- Add optional remarks
- Submit

**Bulk Upload:**
- Prepare CSV file
- Format: `Student Name, Subject, Marks, Total Marks, Assessment Type, Date, Remarks`
- Drag and drop or browse
- Review and confirm

### Monitor Performance
- View all students with performance badges
- Filter by status (All, At-Risk, Top)
- Search by student name
- See average scores and assessment count

### View Analytics
- Subject-wise performance averages
- Assessment type breakdown
- Top performers and at-risk students
- Class performance trends

### Get Insights
- Automatic alerts for at-risk students
- Class performance analysis
- Excellence recognition
- Personalized recommendations

## 👑 Admin Portal Features

### Manage Users
- View all student accounts
- Add/edit/remove students
- Track user status
- Filter and search

### Manage Teachers
- View all teacher accounts
- Add/edit/remove teachers
- School assignments
- Track teacher activity

### Manage Schools
- Add school information
- View school details
- Track teacher count
- Track student count

### System Reports
- User activity reports
- Teacher performance reports
- System analytics
- Performance distribution
- CSV export

### System Settings
- General configuration
- Security settings
- Email configuration
- Session management
- Password policies

## 🔗 Navigation Between Portals

### From Landing Page
- **Header**: Student Login, Teacher Login, Admin Login, Register
- **Hero CTA**: Get Started (Register), Student Login, Teacher Portal
- **Footer**: Teacher Portal, Admin Portal links

### From Student Portal
- Dashboard has logout button
- Returns to landing page

### From Teacher Portal
- Header has logout button
- Returns to teacher login page
- Footer has admin login link

### From Admin Portal
- Header has logout button
- Returns to admin login page
- Footer has teacher login link

## 📊 Demo Data

### Demo Accounts
```
Student:
- Email: demo@edusense.test
- Password: demo123
- Name: Demo Student

Teacher:
- Email: teacher@edusense.test
- Password: teacher123
- Name: Demo Teacher

Admin:
- Email: admin@edusense.test
- Password: admin123
- Name: System Admin
```

### Demo Student Dashboard Data
- Modules: Dashboard, Timetable, Assignments, Grades, Subjects, Profile
- Sample classes: Mathematics, Physics, Chemistry, English, History, Biology
- Sample grades and assignments included

## 🎯 Common Tasks

### As a Student
1. View dashboard stats
2. Check timetable
3. See assignments
4. Track grades
5. Manage profile

### As a Teacher
1. Upload student marks (manual)
2. Import marks (CSV)
3. Monitor student performance
4. View analytics
5. Review insights
6. Update settings

### As an Admin
1. View system overview
2. Manage student accounts
3. Manage teacher accounts
4. Register schools
5. Generate reports
6. Configure system

## 🔐 Security Notes

**For Demo/Development:**
- Passwords stored in localStorage (plaintext)
- No encryption
- Sessions browser-local

**For Production:**
- Use server-side authentication
- Hash passwords
- Implement proper session management
- Use HTTPS/TLS
- Add CSRF protection
- Ensure GDPR/FERPA compliance

## ❓ Troubleshooting

### Can't Login?
- Check email spelling
- Verify password (case-sensitive)
- Try demo account first
- Check browser console for errors

### Can't See Dashboard After Login?
- Clear browser cache
- Check localStorage is enabled
- Verify JavaScript is enabled
- Try different browser

### Missing Data in Forms?
- Refresh page
- Check localStorage isn't full
- Clear old data if needed

### Responsive Layout Issues?
- Try different screen size
- Clear CSS cache
- Check browser zoom level

## 📞 Support

For detailed documentation:
- See `README.md` for project overview
- See `TEACHER_DASHBOARD_README.md` for teacher features
- See `TEACHER_ADMIN_PORTALS.md` for complete guide
- See `DOCUMENTATION.md` for core features

---

**Quick Access Links:**
- Landing: `landing.html`
- Student Login: `login.html`
- Teacher Login: `teacher-login.html`
- Admin Login: `admin-login.html`
- Student Dashboard: `index.html` (after login)
- Teacher Dashboard: `teacher-dashboard.html` (after login)
- Admin Dashboard: `admin-dashboard.html` (after login)

**Last Updated**: December 6, 2025
