# 🚀 Complete Django Setup & Run Guide for EduSense

## ⚠️ IMPORTANT: Don't Use `http://0.0.0.0:8000`!

`0.0.0.0` is a server binding address, NOT a browser URL.
Use `http://localhost:8000` or `http://127.0.0.1:8000` instead.

---

## 📋 Step-by-Step Setup

### Step 1: Open Command Prompt/Terminal
```
Windows: Press Win + R, type "cmd", press Enter
Mac/Linux: Open Terminal
```

### Step 2: Navigate to Project Folder
```bash
cd c:\Users\LENOVO\Desktop\Edu
```

### Step 3: Install Python Dependencies
```bash
pip install -r requirements.txt
```

**Expected output:** Successfully installed Django, gunicorn, python-dotenv

### Step 4: Create Database
```bash
python manage.py migrate
```

**Expected output:** Running migrations...OK ✓

### Step 5: Collect Static Files
```bash
python manage.py collectstatic --noinput
```

**Expected output:** Collected static files

### Step 6: Run the Django Server
```bash
python manage.py runserver 0.0.0.0:8000
```

**Expected output:**
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CONTROL-C.
```

---

## ✅ Access the Application

Once the server is running, open your browser and visit:

### 🏠 Home Page
```
http://localhost:8000/
```

### 🎮 Demo Dashboard
```
http://localhost:8000/index/
```

### 🔑 Login Pages
```
Student:  http://localhost:8000/login/
Teacher:  http://localhost:8000/teacher-login/
Admin:    http://localhost:8000/admin-login/
```

### 📝 Register
```
http://localhost:8000/register/
```

### 🎛️ Django Admin
```
http://localhost:8000/admin/
```

### 📡 API Config
```
http://localhost:8000/api/config/
```

---

## 🔧 Troubleshooting

### ❌ Error: "ModuleNotFoundError: No module named 'django'"

**Solution:** Install dependencies
```bash
pip install -r requirements.txt
```

### ❌ Error: "Port 8000 already in use"

**Solution:** Use a different port
```bash
python manage.py runserver 0.0.0.0:9000
```
Then access: `http://localhost:9000/`

### ❌ Error: "Templates not found"

**Solution:** Ensure files are in correct location:
```
c:\Users\LENOVO\Desktop\Edu\edusense\templates\landing.html
c:\Users\LENOVO\Desktop\Edu\edusense\templates\index.html
c:\Users\LENOVO\Desktop\Edu\edusense\templates\login.html
```

### ❌ Error: "Static files not loading"

**Solution:** Collect static files again
```bash
python manage.py collectstatic --clear --noinput
```

### ❌ Still getting ERR_ADDRESS_INVALID?

**Check:**
1. ✅ Server is running (you see "Starting development server" message)
2. ✅ Using correct URL: `http://localhost:8000/` (NOT `http://0.0.0.0:8000/`)
3. ✅ Browser is not in offline mode
4. ✅ No typos in URL

---

## 📁 Project Structure

```
c:\Users\LENOVO\Desktop\Edu\
├── manage.py                          ← Django manager
├── requirements.txt                   ← Python dependencies
├── config.json                        ← Configuration
├── db.sqlite3                         ← Database (auto-created)
├── edusense_project/
│   ├── __init__.py
│   ├── settings.py                    ← Configuration settings
│   ├── urls.py                        ← URL routing
│   └── wsgi.py
├── edusense/
│   ├── __init__.py
│   ├── apps.py
│   ├── views.py                       ← View logic
│   ├── urls.py                        ← App URLs
│   ├── templates/                     ← HTML templates
│   │   ├── landing.html
│   │   ├── index.html
│   │   ├── login.html
│   │   ├── register.html
│   │   ├── teacher-login.html
│   │   └── admin-login.html
│   └── static/
│       ├── css/
│       ├── js/
│       └── images/
└── staticfiles/                       ← Collected static (auto-created)
```

---

## 🎯 Quick Start (Copy-Paste)

### Windows
```bash
cd c:\Users\LENOVO\Desktop\Edu
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --noinput
python manage.py runserver 0.0.0.0:8000
```

Then open: **http://localhost:8000/**

---

## 🌐 Access from Other Computers

### Find Your IP Address

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., `192.168.1.100`)

**Mac/Linux:**
```bash
ifconfig
```

### Access from Another Computer
```
http://YOUR_IP:8000
Example: http://192.168.1.100:8000
```

---

## ✨ What's Next?

Once the app is running:

1. ✅ Explore the home page
2. ✅ Click on student login
3. ✅ Try the demo dashboard
4. ✅ Register a new account
5. ✅ Check all features

---

## 🆘 Still Having Issues?

### Check if Django is installed:
```bash
python -m django --version
```
Should output: `4.2.7`

### Check if you're in the right folder:
```bash
dir
```
Should show: `manage.py`, `requirements.txt`, `edusense_project/`, `edusense/`

### Restart everything:
1. Close the terminal (Ctrl+C to stop server)
2. Open new terminal
3. `cd c:\Users\LENOVO\Desktop\Edu`
4. `python manage.py runserver 0.0.0.0:8000`

---

## 💡 Pro Tips

- **Keep the terminal open** while using the app
- **Check terminal for errors** when something doesn't work
- **Refresh browser** (Ctrl+F5) if changes don't appear
- **Use incognito mode** if you have caching issues

---

**That's it! Your Django EduSense app should now be running!** 🎉

Go to: **http://localhost:8000/**
