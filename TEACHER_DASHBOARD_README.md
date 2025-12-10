# Teacher Dashboard - EduSense

A comprehensive teacher portal for managing student performance, uploading marks, and accessing AI-powered insights.

## 📋 Features

### 1. **Dashboard Overview**
- **Quick Stats**: Total students, average class score, at-risk count, top performers
- **Performance Distribution**: Visual chart showing mark distribution across ranges
- **Recent Activity**: Track all marks uploads and changes in real-time

### 2. **Marks Management**
#### Manual Entry
- Select student and enter individual assessment marks
- Support for multiple assessment types (Quiz, Midterm, Final, Assignment, Project)
- Add remarks or notes for each assessment
- Real-time validation and feedback

#### Bulk Upload (CSV)
- Drag-and-drop CSV file upload
- Preview data before confirming import
- Support for large batches of marks
- CSV Format: `Student Name, Subject, Marks, Total Marks, Assessment Type, Date, Remarks`

### 3. **Student Performance View**
- **Student Cards**: Individual performance summaries with status badges
- **Performance Status**:
  - 🟢 **Excellent**: 80%+ average
  - 🔵 **Good**: 60-80% average
  - 🟠 **Average**: 40-60% average
  - 🔴 **At-Risk**: Below 40% average
- **Filtering**: View all students, at-risk only, or top performers
- **Search**: Quickly find students by name

### 4. **Detailed Analytics**
- **Subject-wise Performance**: Average scores by subject
- **Assessment Type Distribution**: Breakdown of assessment types
- **Top & Bottom Performers**: Quick comparison of best and struggling students

### 5. **AI-Powered Insights**
- **At-Risk Alerts**: Automatic detection of struggling students with intervention suggestions
- **Class Performance Analysis**: Overall class trends and recommendations
- **Excellence Recognition**: Celebrate top performers and identify strong subject areas

### 6. **Teacher Settings**
- **Profile Management**: Update name, email, and subjects taught
- **Preferences**: Configure notifications and alert settings
- **Data Export**: Download class data for external use

## 🚀 How to Use

### Access the Teacher Portal
1. From the landing page, click **"Teacher Portal"** link in the footer
2. Log in with a teacher account (or create one via register page)
3. You'll be redirected to the main dashboard

### Upload Marks

#### Method 1: Manual Entry
1. Navigate to **Upload Marks**
2. Click the **Manual Entry** tab
3. Select a student from the dropdown
4. Fill in the assessment details
5. Click **Save Marks**

#### Method 2: Bulk Upload
1. Navigate to **Upload Marks**
2. Click the **Bulk Upload (CSV)** tab
3. Prepare a CSV file with your marks data
4. Drag and drop the file or click browse
5. Review the preview
6. Click **Confirm & Upload**

### Monitor Student Performance
1. Go to **Students** section
2. View all student performance cards
3. Use filters to focus on specific groups:
   - **All**: See entire class
   - **At-Risk**: Focus on struggling students
   - **Top Performers**: Celebrate excellence
4. Use the search box to find specific students

### Review Analytics
1. Navigate to **Analytics**
2. Analyze subject-wise performance
3. Review assessment type distribution
4. Compare top and bottom performers

### Get Insights
1. Go to **Insights** section
2. Review AI-generated recommendations:
   - Intervention suggestions for at-risk students
   - Class-level performance observations
   - Excellence recognition and suggestions
3. Use insights to inform teaching strategies

## 📊 Data Storage

All data is stored locally in browser's localStorage:
- **Marks**: Stored in `edusense_teacher_marks`
- **Student Data**: Stored in `edusense_teacher_students`

**Note**: For production use, integrate with a backend database for data persistence and security.

## 🔑 Mark Entry Fields

| Field | Description | Format |
|-------|-------------|--------|
| Student | Select from existing students or add new | Dropdown/Text |
| Subject | Subject name | Text (e.g., "Mathematics") |
| Marks Obtained | Score achieved | Number (0-100) |
| Total Marks | Maximum possible marks | Number |
| Assessment Type | Type of assessment | Quiz, Midterm, Final, Assignment, Project |
| Date | Assessment date | Date |
| Remarks | Optional notes | Text |

## 📈 Performance Status Calculation

Students are automatically categorized based on their average score across all assessments:

```
Excellent: ≥ 80%
Good: 60-79%
Average: 40-59%
At-Risk: < 40%
```

## 🔔 CSV Bulk Upload Format

```csv
Student Name,Subject,Marks,Total Marks,Assessment Type,Date,Remarks
Alice Johnson,Mathematics,85,100,Midterm,2024-12-06,Strong performance
Bob Smith,Mathematics,45,100,Midterm,2024-12-06,Needs support
```

## ⚙️ Settings & Customization

### Configure Notifications
- Go to **Settings**
- Toggle notification preferences
- Choose to receive alerts for:
  - Email notifications
  - At-risk student alerts
  - Performance reports

### Update Profile
- Enter your name and email
- List subjects you teach
- Profile name appears in header and reports

## 🎨 Dashboard Sections

### Header Navigation
- Quick search for students
- Current user profile display
- Logout button

### Sidebar Menu
- **Overview**: Dashboard summary
- **Upload Marks**: Manual entry and CSV bulk upload
- **Students**: Performance view and filtering
- **Analytics**: Detailed performance metrics
- **Insights**: AI recommendations
- **Settings**: Preferences and profile

## 📱 Responsive Design

The teacher dashboard is fully responsive:
- **Desktop**: Full sidebar navigation, multi-column layouts
- **Tablet**: Compact sidebar, optimized card layouts
- **Mobile**: Bottom navigation, single-column view

## 🔐 Security Notes

- Data is stored in browser localStorage (local to each browser)
- For production, implement:
  - Server-side authentication
  - Encrypted data transmission
  - Role-based access control
  - Regular data backups
  - GDPR/FERPA compliance

## 🛠️ Developer Notes

### File Structure
- `teacher-dashboard.html` - Main dashboard UI
- `teacher.css` - Dashboard styles and animations
- `teacher.js` - Dashboard logic and data handling
- `auth.js` - Authentication utilities (shared)

### Key JavaScript Classes
```javascript
TeacherDashboard
├── init()                  // Initialize dashboard
├── handleManualMarksSubmit() // Process manual mark entry
├── handleCSVFile()         // Process CSV uploads
├── updateStudents()        // Recalculate student stats
├── renderAnalytics()       // Generate analytics views
└── renderInsights()        // Generate insights
```

### Local Storage Keys
- `edusense_teacher_marks` - Array of all mark entries
- `edusense_teacher_students` - Object of student data and stats

## 📞 Support & Feedback

For issues, feature requests, or feedback, please refer to the main EduSense documentation or contact the development team.

---

**Built with ❤️ using EduSense - Smart Study Management**
