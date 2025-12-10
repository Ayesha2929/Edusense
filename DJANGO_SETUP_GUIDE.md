# EduSense Django Backend Setup Guide

## Project Structure

```
backend/
├── manage.py                    # Django management script
├── requirements.txt             # Python dependencies
├── db.sqlite3                   # Database (auto-created)
├── edusense/                    # Main Django project
│   ├── __init__.py
│   ├── settings.py             # Settings and configuration
│   ├── urls.py                 # URL routing
│   ├── asgi.py                 # ASGI configuration
│   └── wsgi.py                 # WSGI configuration
└── core/                        # Main app
    ├── migrations/              # Database migrations
    ├── __init__.py
    ├── admin.py                 # Django admin configuration
    ├── apps.py                  # App configuration
    ├── models.py                # Database models
    ├── serializers.py           # DRF serializers
    ├── urls.py                  # API endpoints
    └── views.py                 # API views
```

## Installation & Setup

### 1. Create Virtual Environment

```bash
# Windows PowerShell
python -m venv venv
.\venv\Scripts\Activate.ps1

# Or using conda
conda create -n edusense python=3.11
conda activate edusense
```

### 2. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 3. Run Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 4. Create Superuser (Admin Account)

```bash
python manage.py createsuperuser
# Follow prompts to create admin account
```

### 5. Load Sample Data (Optional)

```bash
python manage.py shell
```

Then in the Django shell:

```python
from django.contrib.auth.models import User
from core.models import UserProfile, Course, Assignment, StudentGrade, Announcement
from datetime import datetime, timedelta

# Create sample teacher
teacher = User.objects.create_user(
    username='teacher@edusense.test',
    email='teacher@edusense.test',
    password='teacher123',
    first_name='John',
    last_name='Smith'
)
UserProfile.objects.create(user=teacher, role='teacher')

# Create sample students
for i in range(3):
    student = User.objects.create_user(
        username=f'student{i}@edusense.test',
        email=f'student{i}@edusense.test',
        password='student123',
        first_name=f'Student{i}',
        last_name='Demo'
    )
    UserProfile.objects.create(user=student, role='student')

# Create sample course
course = Course.objects.create(
    id='MATH101',
    name='Advanced Mathematics',
    description='Learn advanced algebra and calculus',
    teacher=teacher,
    credits=3,
    students_enrolled=3
)

# Create sample assignment
due_date = datetime.now() + timedelta(days=7)
assignment = Assignment.objects.create(
    id='ASSIGN001',
    course=course,
    title='Algebra Problem Set',
    description='Solve 20 algebra problems',
    due_date=due_date,
    total_points=100
)

# Create sample announcements
Announcement.objects.create(
    title='Welcome to EduSense',
    message='Welcome to the EduSense platform. Start by enrolling in courses.',
    priority='high',
    created_by=teacher
)

print("Sample data created successfully!")
exit()
```

## Running the Server

### Development Server

```bash
python manage.py runserver
# Server runs at http://127.0.0.1:8000/
```

### Access Points

- **Admin Panel**: http://localhost:8000/admin/
- **API Root**: http://localhost:8000/api/
- **API Docs**: http://localhost:8000/api/ (browsable)

## API Endpoints

### Users
- `POST /api/users/register/` - Register new user
- `POST /api/users/login/` - Login user
- `GET /api/users/me/` - Get current user

### Courses
- `GET /api/courses/` - List courses
- `POST /api/courses/` - Create course (teachers)
- `GET /api/courses/{id}/` - Get course details
- `POST /api/courses/{id}/enroll/` - Enroll in course (students)

### Assignments
- `GET /api/assignments/` - List assignments
- `POST /api/assignments/` - Create assignment (teachers)
- `GET /api/assignments/{id}/` - Get assignment details

### Grades
- `GET /api/grades/` - List grades
- `POST /api/grades/` - Submit grade (teachers)
- `POST /api/grades/{id}/grade/` - Grade submission

### Announcements
- `GET /api/announcements/` - List announcements
- `POST /api/announcements/` - Create announcement
- `GET /api/announcements/{id}/` - Get announcement

## Database Models

### UserProfile
- Extends Django User with role (student/teacher/admin)
- Stores profile information

### Course
- Course details and enrollment count
- Links to teacher who teaches it

### Enrollment
- Maps students to courses
- Tracks enrollment date

### Assignment
- Assignment details, due dates, points
- Links to course

### StudentGrade
- Student scores for assignments
- Tracks submission and grading status

### Announcement
- System-wide announcements
- Priority levels (low/medium/high)

## Frontend Integration

Update your frontend's data-manager.js to use Django API:

```javascript
// Replace data.json fetching with API calls
const API_BASE = 'http://localhost:8000/api';

class DataManager {
    async loadData() {
        try {
            const courses = await fetch(`${API_BASE}/courses/`).then(r => r.json());
            const assignments = await fetch(`${API_BASE}/assignments/`).then(r => r.json());
            const grades = await fetch(`${API_BASE}/grades/`).then(r => r.json());
            // ... etc
        } catch (error) {
            console.error('Failed to load data:', error);
        }
    }
}
```

## Production Deployment

For production:

1. Set `DEBUG = False` in settings.py
2. Change `SECRET_KEY` to a secure random value
3. Set `ALLOWED_HOSTS` to your domain
4. Use PostgreSQL instead of SQLite
5. Use environment variables for sensitive data
6. Enable HTTPS
7. Use Gunicorn + Nginx

## Troubleshooting

### Port Already in Use
```bash
python manage.py runserver 8001
```

### Database Locked
```bash
rm db.sqlite3
python manage.py migrate
```

### Missing Migrations
```bash
python manage.py makemigrations core
python manage.py migrate
```

## Development Tips

- Use `python manage.py shell` for interactive debugging
- Access admin panel to manage data directly
- Use DRF's browsable API for testing endpoints
- Run `python manage.py test` to run test suite
