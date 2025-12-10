"""
Views for EduSense API
"""

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404
from .models import UserProfile, Course, Assignment, StudentGrade, Announcement, Enrollment
from .serializers import (
    UserSerializer, UserProfileSerializer, CourseSerializer,
    AssignmentSerializer, StudentGradeSerializer, AnnouncementSerializer,
    EnrollmentSerializer
)


class UserViewSet(viewsets.ModelViewSet):
    """
    API endpoint for user management
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    @action(detail=False, methods=['get'])
    def me(self, request):
        """Get current user details"""
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)

    @action(detail=False, methods=['post'])
    def register(self, request):
        """Register a new user"""
        username = request.data.get('username')
        email = request.data.get('email')
        password = request.data.get('password')
        role = request.data.get('role', 'student')

        if User.objects.filter(username=username).exists():
            return Response({'error': 'Username already exists'}, status=status.HTTP_400_BAD_REQUEST)

        user = User.objects.create_user(
            username=username,
            email=email,
            password=password,
            first_name=request.data.get('first_name', ''),
            last_name=request.data.get('last_name', '')
        )

        UserProfile.objects.create(user=user, role=role)
        serializer = self.get_serializer(user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    @action(detail=False, methods=['post'])
    def login(self, request):
        """Login user and return token"""
        from django.contrib.auth import authenticate
        
        username = request.data.get('username')
        password = request.data.get('password')
        
        user = authenticate(username=username, password=password)
        if user is not None:
            serializer = self.get_serializer(user)
            return Response(serializer.data)
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)


class UserProfileViewSet(viewsets.ModelViewSet):
    """
    API endpoint for user profiles
    """
    queryset = UserProfile.objects.all()
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]

    @action(detail=False, methods=['get'])
    def me(self, request):
        """Get current user profile"""
        profile = get_object_or_404(UserProfile, user=request.user)
        serializer = self.get_serializer(profile)
        return Response(serializer.data)


class CourseViewSet(viewsets.ModelViewSet):
    """
    API endpoint for courses
    """
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        profile = UserProfile.objects.get(user=user)
        
        if profile.role == 'teacher':
            return Course.objects.filter(teacher=user)
        elif profile.role == 'student':
            return Course.objects.filter(enrollments__student=user).distinct()
        return Course.objects.all()

    @action(detail=True, methods=['post'])
    def enroll(self, request, pk=None):
        """Enroll student in course"""
        course = self.get_object()
        student = request.user
        
        enrollment, created = Enrollment.objects.get_or_create(
            student=student,
            course=course
        )
        
        if created:
            course.students_enrolled += 1
            course.save()
            return Response({'message': 'Enrolled successfully'}, status=status.HTTP_201_CREATED)
        return Response({'message': 'Already enrolled'}, status=status.HTTP_200_OK)


class AssignmentViewSet(viewsets.ModelViewSet):
    """
    API endpoint for assignments
    """
    queryset = Assignment.objects.all()
    serializer_class = AssignmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        profile = UserProfile.objects.get(user=user)
        
        if profile.role == 'teacher':
            return Assignment.objects.filter(course__teacher=user)
        elif profile.role == 'student':
            return Assignment.objects.filter(course__enrollments__student=user).distinct()
        return Assignment.objects.all()


class StudentGradeViewSet(viewsets.ModelViewSet):
    """
    API endpoint for student grades
    """
    queryset = StudentGrade.objects.all()
    serializer_class = StudentGradeSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        profile = UserProfile.objects.get(user=user)
        
        if profile.role == 'student':
            return StudentGrade.objects.filter(student=user)
        elif profile.role == 'teacher':
            return StudentGrade.objects.filter(assignment__course__teacher=user)
        return StudentGrade.objects.all()

    @action(detail=True, methods=['post'])
    def grade(self, request, pk=None):
        """Grade an assignment submission"""
        grade_obj = self.get_object()
        
        # Only teachers can grade
        user = request.user
        profile = UserProfile.objects.get(user=user)
        
        if profile.role != 'teacher':
            return Response({'error': 'Only teachers can grade'}, status=status.HTTP_403_FORBIDDEN)

        grade_obj.score = request.data.get('score', grade_obj.score)
        grade_obj.feedback = request.data.get('feedback', grade_obj.feedback)
        grade_obj.status = 'graded'
        grade_obj.save()

        serializer = self.get_serializer(grade_obj)
        return Response(serializer.data)


class AnnouncementViewSet(viewsets.ModelViewSet):
    """
    API endpoint for announcements
    """
    queryset = Announcement.objects.all()
    serializer_class = AnnouncementSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
