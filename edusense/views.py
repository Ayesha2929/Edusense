from django.shortcuts import render, redirect
from django.http import JsonResponse
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from .models import Student, Teacher

def landing(request):
    return render(request, 'landing.html')

def index(request):
    """Student Dashboard"""
    if not request.user.is_authenticated:
        return redirect('login')
    context = {
        'is_authenticated': request.user.is_authenticated,
        'username': request.user.username,
    }
    return render(request, 'index.html', context)

def login_view(request):
    """Student login"""
    if request.method == 'POST':
        email = request.POST.get('email')
        password = request.POST.get('password')
        try:
            user_obj = User.objects.get(email=email)
            user = authenticate(request, username=user_obj.username, password=password)
        except User.DoesNotExist:
            user = authenticate(request, username=email, password=password)
        
        if user is not None:
            login(request, user)
            return redirect('index')
        else:
            context = {'error': 'Invalid email or password'}
            return render(request, 'login.html', context)
    
    return render(request, 'login.html')

def register_view(request):
    """Student registration"""
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirm_password')
        
        if password != confirm_password:
            context = {'error': 'Passwords do not match'}
            return render(request, 'register.html', context)
        
        if User.objects.filter(email=email).exists():
            context = {'error': 'Email already registered'}
            return render(request, 'register.html', context)
        
        user = User.objects.create_user(username=email, email=email, password=password, first_name=name)
        
        try:
            student = Student.objects.create(
                name=name,
                email=email,
                student_id=f'STU-{user.id}'
            )
        except:
            pass
        
        login(request, user)
        return redirect('index')
    
    return render(request, 'register.html')

def teacher_login(request):
    """Teacher login"""
    if request.method == 'POST':
        email = request.POST.get('email')
        password = request.POST.get('password')
        
        try:
            user_obj = User.objects.get(email=email)
            user = authenticate(request, username=user_obj.username, password=password)
        except User.DoesNotExist:
            user = authenticate(request, username=email, password=password)
        
        if user is not None:
            login(request, user)
            return redirect('teacher_dashboard')
        else:
            context = {'error': 'Invalid email or password'}
            return render(request, 'teacher-login.html', context)
    
    return render(request, 'teacher-login.html')

def teacher_register(request):
    """Teacher registration"""
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        subject = request.POST.get('subject')
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirm_password')
        
        if password != confirm_password:
            context = {'error': 'Passwords do not match'}
            return render(request, 'teacher-register.html', context)
        
        if User.objects.filter(email=email).exists():
            context = {'error': 'Email already registered'}
            return render(request, 'teacher-register.html', context)
        
        user = User.objects.create_user(username=email, email=email, password=password, first_name=name)
        
        try:
            teacher = Teacher.objects.create(
                name=name,
                email=email,
                subject=subject
            )
        except:
            pass
        
        login(request, user)
        return redirect('teacher_dashboard')
    
    return render(request, 'teacher-register.html')

def teacher_dashboard(request):
    """Teacher Dashboard"""
    if not request.user.is_authenticated:
        return redirect('teacher_login')
    context = {
        'is_authenticated': request.user.is_authenticated,
        'username': request.user.username,
    }
    return render(request, 'teacher-dashboard.html', context)

def admin_login(request):
    """Admin login"""
    if request.method == 'POST':
        email = request.POST.get('email')
        password = request.POST.get('password')
        
        try:
            user_obj = User.objects.get(email=email)
            user = authenticate(request, username=user_obj.username, password=password)
        except User.DoesNotExist:
            user = authenticate(request, username=email, password=password)
        
        if user is not None and user.is_staff:
            login(request, user)
            return redirect('admin_dashboard')
        else:
            context = {'error': 'Invalid credentials or not an admin'}
            return render(request, 'admin-login.html', context)
    
    return render(request, 'admin-login.html')

def admin_register(request):
    """Admin registration"""
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        organization = request.POST.get('organization')
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirm_password')
        
        if password != confirm_password:
            context = {'error': 'Passwords do not match'}
            return render(request, 'admin-register.html', context)
        
        if User.objects.filter(email=email).exists():
            context = {'error': 'Email already registered'}
            return render(request, 'admin-register.html', context)
        
        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=name,
            is_staff=True
        )
        
        login(request, user)
        return redirect('admin_dashboard')
    
    return render(request, 'admin-register.html')

def admin_dashboard(request):
    """Admin Dashboard"""
    if not request.user.is_authenticated or not request.user.is_staff:
        return redirect('admin_login')
    context = {
        'is_authenticated': request.user.is_authenticated,
        'username': request.user.username,
    }
    return render(request, 'admin-dashboard.html', context)

def logout_view(request):
    """Logout user"""
    logout(request)
    return redirect('landing')

def config_json(request):
    """API endpoint for config"""
    cfg = {
        "appName": "EduSense",
        "version": "1.0.0",
        "apiBase": "/api",
        "theme": "dark",
        "defaultUser": {"name": "John Doe", "role": "student"},
        "features": {"timetable": True, "assignments": True, "grades": True}
    }
    return JsonResponse(cfg)
