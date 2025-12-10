# ✅ EduSense Django Backend - Setup Complete!

## 🎯 Server Status

✅ **Django Server is RUNNING** at `http://127.0.0.1:8000/`

## 📍 Access Points

### 1. **Admin Panel** (Manage all data)
- URL: http://127.0.0.1:8000/admin/
- Username: `admin`
- Password: `admin123`

### 2. **API Root** (Browse API endpoints)
- URL: http://127.0.0.1:8000/api/

### 3. **API Endpoints** (All REST endpoints)
- Users: `http://127.0.0.1:8000/api/users/`
- Courses: `http://127.0.0.1:8000/api/courses/`
- Assignments: `http://127.0.0.1:8000/api/assignments/`
- Grades: `http://127.0.0.1:8000/api/grades/`
- Announcements: `http://127.0.0.1:8000/api/announcements/`

## 👥 Test Accounts

All passwords are: `admin123`, `teacher123`, or `student123` respectively

### Admin Account
```
Username: admin
Password: admin123
```

### Teacher Account
```
Email: teacher@edusense.test
Password: teacher123
```

### Student Accounts (3 available)
```
Email: student1@edusense.test
Password: student123

Email: student2@edusense.test
Password: student123

Email: student3@edusense.test
Password: student123
```

## 📊 Sample Data Created

✅ **3 Courses:**
- MATH101 - Advanced Mathematics (3 credits)
- ENG102 - English Literature (3 credits)
- CS103 - Computer Science (4 credits)

✅ **3 Assignments:**
- Algebra Problem Set (MATH101)
- Shakespeare Analysis (ENG102)
- Python Calculator (CS103)

✅ **Student Enrollments:**
- All 3 students enrolled in all 3 courses

✅ **Sample Grades:**
- First 2 students have grades of 85 for each assignment

✅ **Announcements:**
- Welcome to EduSense (High Priority)
- System Maintenance Notice (Medium Priority)

## 🚀 Quick Testing

### Test API with cURL (Windows PowerShell)

```powershell
# Get list of courses
curl http://127.0.0.1:8000/api/courses/

# Get list of assignments
curl http://127.0.0.1:8000/api/assignments/

# Get student grades
curl http://127.0.0.1:8000/api/grades/

# Get announcements
curl http://127.0.0.1:8000/api/announcements/
```

### Test with Python

```python
import requests

# List all courses
response = requests.get('http://127.0.0.1:8000/api/courses/')
print(response.json())

# List all assignments
response = requests.get('http://127.0.0.1:8000/api/assignments/')
print(response.json())
```

### Test in Browser

Simply visit:
- http://127.0.0.1:8000/api/courses/
- http://127.0.0.1:8000/api/assignments/
- http://127.0.0.1:8000/api/grades/

## 🔧 Managing the Server

### Stop the Server
```
Press Ctrl + Break (Ctrl + Pause on some keyboards)
```

### Restart the Server
```
python manage.py runserver
```

### Run Server on Different Port
```
python manage.py runserver 8001
```

## 📝 Common Commands

### Create Database Backup
```
# SQLite database is at: c:\Users\LENOVO\Desktop\Edu\backend\db.sqlite3
# Simply copy this file to backup it
```

### Reset Database (Warning: Deletes all data)
```
rm db.sqlite3
python manage.py migrate
python setup_data.py
```

### Access Django Shell (Interactive Python)
```
python manage.py shell
```

### View Database Migrations
```
python manage.py showmigrations
```

## 🔗 Frontend Integration

The frontend is ready to use the API client:

1. Include `api-client.js` in your HTML files:
```html
<script src="api-client.js"></script>
```

2. Use the API client in your JavaScript:
```javascript
// Configure API base URL (already set to localhost:8000)
const api = new APIClient('http://localhost:8000/api');

// Get courses
const courses = await api.getCourses();

// Get assignments
const assignments = await api.getAssignments();

// Get grades
const grades = await api.getGrades();
```

## ⚠️ Important Notes

### Static Files Warning
You may see a warning about missing static files directory. This is normal for development and doesn't affect API functionality.

### Timezone Warning
You may see warnings about naive datetime fields. These are development warnings and don't affect functionality.

### Port Already in Use
If port 8000 is already in use, run:
```
python manage.py runserver 8001
```

## 📚 Database Structure

### Models Created:
- **UserProfile** - User roles and profile data
- **Course** - Course information
- **Enrollment** - Student course enrollments
- **Assignment** - Assignment details
- **StudentGrade** - Student grades/scores
- **Announcement** - System announcements

### Database File
Location: `c:\Users\LENOVO\Desktop\Edu\backend\db.sqlite3`

## 🔐 Security Notes

⚠️ **Development Only Configuration:**
- DEBUG = True (shows detailed errors)
- SECRET_KEY exposed (change for production)
- ALLOWED_HOSTS = * (accept from any domain)

For production, update:
1. `settings.py` - Change SECRET_KEY, set DEBUG=False
2. Use environment variables for sensitive data
3. Configure ALLOWED_HOSTS for your domain
4. Use PostgreSQL instead of SQLite
5. Enable HTTPS

## ✅ Next Steps

1. Open http://127.0.0.1:8000/admin/ to manage data
2. Test API endpoints at http://127.0.0.1:8000/api/
3. Update frontend to use api-client.js
4. Integrate frontend dashboards with API

## 💬 Troubleshooting

### Server won't start
```
# Check if Django is installed
python -m django --version

# Check migrations
python manage.py showmigrations
```

### Port 8000 in use
```
python manage.py runserver 8001
```

### Database locked
```
rm db.sqlite3
python manage.py migrate
python setup_data.py
```

### Import errors
```
# Reinstall requirements
pip install -r requirements.txt
```

## 📞 Support

For full documentation, see: `DJANGO_SETUP_GUIDE.md`

---

**Setup completed successfully!** 🎉
Your EduSense backend is ready for development.
