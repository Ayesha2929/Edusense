from django.urls import path
from . import views

urlpatterns = [
    path('', views.landing, name='landing'),
    
    # Student
    path('index/', views.index, name='index'),
    path('login/', views.login_view, name='login'),
    path('register/', views.register_view, name='register'),
    
    # Teacher
    path('teacher-login/', views.teacher_login, name='teacher_login'),
    path('teacher-register/', views.teacher_register, name='teacher_register'),
    path('teacher-dashboard/', views.teacher_dashboard, name='teacher_dashboard'),
    
    # Admin
    path('admin-login/', views.admin_login, name='admin_login'),
    path('admin-register/', views.admin_register, name='admin_register'),
    path('admin-dashboard/', views.admin_dashboard, name='admin_dashboard'),
    
    # Logout & API
    path('logout/', views.logout_view, name='logout'),
    path('api/config/', views.config_json, name='config'),
]
