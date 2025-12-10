import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Define required files and folders
REQUIRED_FILES = [
    'manage.py',
    'requirements.txt',
    'config.json',
    'edusense_project/__init__.py',
    'edusense_project/settings.py',
    'edusense_project/urls.py',
    'edusense_project/wsgi.py',
    'edusense/__init__.py',
    'edusense/apps.py',
    'edusense/models.py',
    'edusense/admin.py',
    'edusense/views.py',
    'edusense/urls.py',
]

REQUIRED_FOLDERS = [
    'edusense/templates',
    'edusense/static',
    'edusense/static/css',
    'edusense/static/js',
]

REQUIRED_TEMPLATES = [
    'edusense/templates/landing.html',
    'edusense/templates/index.html',
    'edusense/templates/login.html',
    'edusense/templates/register.html',
    'edusense/templates/teacher-login.html',
    'edusense/templates/admin-login.html',
]

print("=" * 70)
print("🔍 EduSense Django Project Structure Verification")
print("=" * 70)

errors = 0
success = 0

# Check files
print("\n📄 Checking Required Files:")
print("-" * 70)
for file_path in REQUIRED_FILES:
    full_path = os.path.join(BASE_DIR, file_path)
    if os.path.exists(full_path):
        print(f"✅ {file_path}")
        success += 1
    else:
        print(f"❌ MISSING: {file_path}")
        errors += 1

# Check folders
print("\n📁 Checking Required Folders:")
print("-" * 70)
for folder_path in REQUIRED_FOLDERS:
    full_path = os.path.join(BASE_DIR, folder_path)
    if os.path.isdir(full_path):
        print(f"✅ {folder_path}/")
        success += 1
    else:
        print(f"❌ MISSING: {folder_path}/")
        errors += 1

# Check templates
print("\n📖 Checking Template Files:")
print("-" * 70)
for template_path in REQUIRED_TEMPLATES:
    full_path = os.path.join(BASE_DIR, template_path)
    if os.path.exists(full_path):
        print(f"✅ {template_path}")
        success += 1
    else:
        print(f"❌ MISSING: {template_path}")
        errors += 1

print("\n" + "=" * 70)
print(f"✅ Success: {success}")
print(f"❌ Errors: {errors}")
print("=" * 70)

if errors == 0:
    print("\n🎉 Perfect! Your project structure is complete!")
    print("   Run: python manage.py runserver 0.0.0.0:8000")
    sys.exit(0)
else:
    print(f"\n⚠️  Found {errors} missing files/folders.")
    print("   Please create them and try again.")
    sys.exit(1)
