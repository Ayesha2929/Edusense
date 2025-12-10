#!/usr/bin/env python
"""Create superuser and sample data for EduSense"""

import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'edusense.settings')
django.setup()

from django.contrib.auth.models import User
from core.models import UserProfile, Course, Assignment, StudentGrade, Announcement, Enrollment
from datetime import datetime, timedelta

# Create superuser
if not User.objects.filter(username='admin').exists():
    admin = User.objects.create_superuser(
        username='admin',
        email='admin@edusense.test',
        password='admin123',
        first_name='Admin',
        last_name='User'
    )
    print("✓ Admin superuser created: admin / admin123")
else:
    admin = User.objects.get(username='admin')
    print("✓ Admin user already exists")

# Create teacher
if not User.objects.filter(username='teacher@edusense.test').exists():
    teacher = User.objects.create_user(
        username='teacher@edusense.test',
        email='teacher@edusense.test',
        password='teacher123',
        first_name='John',
        last_name='Smith'
    )
    UserProfile.objects.create(user=teacher, role='teacher')
    print("✓ Teacher created: teacher@edusense.test / teacher123")
else:
    teacher = User.objects.get(username='teacher@edusense.test')
    print("✓ Teacher already exists")

# Create students
for i in range(1, 4):
    username = f'student{i}@edusense.test'
    if not User.objects.filter(username=username).exists():
        student = User.objects.create_user(
            username=username,
            email=username,
            password='student123',
            first_name=f'Student{i}',
            last_name='Demo'
        )
        UserProfile.objects.create(user=student, role='student')
        print(f"✓ Student {i} created: {username} / student123")
    else:
        print(f"✓ Student {i} already exists")

# Create courses
courses_data = [
    ('MATH101', 'Advanced Mathematics', 'Learn advanced algebra and calculus', 3),
    ('ENG102', 'English Literature', 'Study classic and modern literature', 3),
    ('CS103', 'Computer Science', 'Introduction to programming and algorithms', 4),
]

for course_id, name, desc, credits in courses_data:
    if not Course.objects.filter(id=course_id).exists():
        course = Course.objects.create(
            id=course_id,
            name=name,
            description=desc,
            teacher=teacher,
            credits=credits,
            students_enrolled=3
        )
        print(f"✓ Course created: {course_id} - {name}")
    else:
        print(f"✓ Course already exists: {course_id}")

# Enroll students in courses
students = User.objects.filter(userprofile__role='student')
for student in students:
    for course in Course.objects.all():
        enrollment, created = Enrollment.objects.get_or_create(
            student=student,
            course=course
        )
        if created:
            print(f"  ✓ Enrolled {student.username} in {course.id}")

# Create assignments
assignments_data = [
    ('ASSIGN001', 'MATH101', 'Algebra Problem Set', 'Solve 20 algebra problems', 7),
    ('ASSIGN002', 'ENG102', 'Shakespeare Analysis', 'Write an essay on Hamlet', 10),
    ('ASSIGN003', 'CS103', 'Python Calculator', 'Build a calculator using Python', 5),
]

for assign_id, course_id, title, desc, days in assignments_data:
    if not Assignment.objects.filter(id=assign_id).exists():
        course = Course.objects.get(id=course_id)
        due_date = datetime.now() + timedelta(days=days)
        assignment = Assignment.objects.create(
            id=assign_id,
            course=course,
            title=title,
            description=desc,
            due_date=due_date,
            total_points=100
        )
        print(f"✓ Assignment created: {assign_id} - {title}")
    else:
        print(f"✓ Assignment already exists: {assign_id}")

# Create some sample grades
students = list(User.objects.filter(userprofile__role='student'))
assignments = list(Assignment.objects.all())

for assignment in assignments:
    for student in students[:2]:  # First 2 students
        grade_obj, created = StudentGrade.objects.get_or_create(
            student=student,
            assignment=assignment,
            defaults={
                'score': 85,
                'status': 'graded',
                'submitted_at': datetime.now(),
                'graded_at': datetime.now(),
            }
        )
        if created:
            print(f"✓ Grade created: {student.username} - {assignment.title}: 85")

# Create announcements
if not Announcement.objects.filter(title='Welcome to EduSense').exists():
    Announcement.objects.create(
        title='Welcome to EduSense',
        message='Welcome to the EduSense platform! Start by enrolling in courses and completing assignments.',
        priority='high',
        created_by=teacher
    )
    print("✓ Announcement created: Welcome to EduSense")

if not Announcement.objects.filter(title='System Maintenance').exists():
    Announcement.objects.create(
        title='System Maintenance',
        message='Scheduled maintenance on December 25. System will be down from 2-4 AM EST.',
        priority='medium',
        created_by=teacher
    )
    print("✓ Announcement created: System Maintenance")

print("\n✅ Setup complete! Database is ready to use.")
print("\nLogin credentials:")
print("  Admin:    admin / admin123")
print("  Teacher:  teacher@edusense.test / teacher123")
print("  Student:  student1@edusense.test / student123")
print("            student2@edusense.test / student123")
print("            student3@edusense.test / student123")
