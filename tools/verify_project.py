import os
import sys
import json
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent

REQUIRED_PATHS = {
    "manage.py": BASE / "manage.py",
    "project_settings": BASE / "edusense_project" / "settings.py",
    "app_init": BASE / "edusense" / "__init__.py",
    "app_views": BASE / "edusense" / "views.py",
    "app_urls": BASE / "edusense" / "urls.py",
    "templates_dir": BASE / "edusense" / "templates",
    "static_css": BASE / "edusense" / "static" / "css",
    "static_js": BASE / "edusense" / "static" / "js",
    "models": BASE / "edusense" / "models.py",
}

PLACEHOLDER_FILES = [
    (BASE / "edusense" / "static" / "css" / "styles.css", "/* placeholder styles */\n"),
    (BASE / "edusense" / "static" / "css" / "auth.css", "/* placeholder auth styles */\n"),
    (BASE / "edusense" / "static" / "js" / "script.js", "// placeholder script\n"),
]

TEMPLATES_EXPECTED = [
    BASE / "edusense" / "templates" / "landing.html",
    BASE / "edusense" / "templates" / "index.html",
    BASE / "edusense" / "templates" / "login.html",
    BASE / "edusense" / "templates" / "register.html",
    BASE / "edusense" / "templates" / "teacher-login.html",
    BASE / "edusense" / "templates" / "admin-login.html",
]

def exists(p): return p.exists()

def ensure_dirs():
    for name, p in REQUIRED_PATHS.items():
        parent = p if p.suffix else p
        if not parent.exists():
            try:
                parent.mkdir(parents=True, exist_ok=True)
                print(f"Created missing folder: {parent}")
            except Exception as e:
                pass

def create_placeholders():
    for p, content in PLACEHOLDER_FILES:
        if not p.exists():
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(content)
            print(f"Created placeholder file: {p.relative_to(BASE)}")

def check_settings_for_app():
    settings = REQUIRED_PATHS["project_settings"]
    if not settings.exists():
        return False, "settings.py not found"
    text = settings.read_text()
    ok_apps = "'edusense'" in text or '"edusense"' in text
    ok_templates = "edusense/templates" in text or "edusense" in text
    ok_static = "STATICFILES_DIRS" in text or "edusense/static" in text
    issues = []
    if not ok_apps: issues.append("INSTALLED_APPS may not include 'edusense'")
    if not ok_templates: issues.append("TEMPLATES DIRS may not include edusense/templates")
    if not ok_static: issues.append("STATICFILES_DIRS may not include edusense/static")
    return len(issues)==0, issues

def report():
    print("="*60)
    print("EduSense project verification")
    print(f"Project root: {BASE}")
    print("="*60)
    missing = []
    for k,p in REQUIRED_PATHS.items():
        if not p.exists():
            missing.append(str(p.relative_to(BASE)))
    if missing:
        print("Missing important paths/files:")
        for m in missing: print(" -", m)
    else:
        print("All core paths exist.")
    ok, issues = check_settings_for_app()
    if ok:
        print("settings.py appears to include required edusense settings.")
    else:
        print("settings.py issues:", issues)
    # check templates
    print("\nTemplates:")
    for t in TEMPLATES_EXPECTED:
        status = "OK" if t.exists() else "MISSING"
        print(f" - {t.relative_to(BASE)}: {status}")
    # static placeholders
    print("\nStatic files:")
    for p,c in PLACEHOLDER_FILES:
        print(f" - {p.relative_to(BASE)}: {'OK' if p.exists() else 'MISSING'}")
    print("\nAttempting to create missing placeholders and directories...")
    ensure_dirs()
    create_placeholders()
    print("\nRe-run the server after fixing any other missing assets.")
    print("Run commands:")
    print("  pip install -r requirements.txt")
    print("  python manage.py migrate")
    print("  python manage.py collectstatic --noinput")
    print("  python manage.py runserver 0.0.0.0:8000")
    return 0

if __name__ == '__main__':
    sys.exit(report())
