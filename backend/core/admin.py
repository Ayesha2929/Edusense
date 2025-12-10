"""
Admin configuration for EduSense
"""

from django.contrib import admin
from .models import UserProfile, Course, Assignment, StudentGrade, Announcement, Enrollment


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'role', 'phone', 'created_at']
    list_filter = ['role', 'created_at']
    search_fields = ['user__username', 'user__email']


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'teacher', 'credits', 'students_enrolled', 'created_at']
    list_filter = ['credits', 'created_at']
    search_fields = ['id', 'name', 'teacher__username']


@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ['student', 'course', 'enrolled_at']
    list_filter = ['course', 'enrolled_at']
    search_fields = ['student__username', 'course__id']


@admin.register(Assignment)
class AssignmentAdmin(admin.ModelAdmin):
    list_display = ['id', 'title', 'course', 'due_date', 'total_points', 'created_at']
    list_filter = ['course', 'due_date', 'created_at']
    search_fields = ['id', 'title', 'course__id']


@admin.register(StudentGrade)
class StudentGradeAdmin(admin.ModelAdmin):
    list_display = ['student', 'assignment', 'score', 'status', 'graded_at']
    list_filter = ['status', 'created_at', 'graded_at']
    search_fields = ['student__username', 'assignment__title']


@admin.register(Announcement)
class AnnouncementAdmin(admin.ModelAdmin):
    list_display = ['title', 'priority', 'created_by', 'created_at']
    list_filter = ['priority', 'created_at']
    search_fields = ['title', 'message']
