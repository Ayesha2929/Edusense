# ✅ CORRECT URLs to Access EduSense Django App

## 🚨 Important: `0.0.0.0` is NOT a browser address!

`0.0.0.0` is a server binding address, NOT a URL you can visit in your browser.

---

## ✅ Correct URLs to Use in Your Browser

### On Your Local Computer
```
http://localhost:8000
http://127.0.0.1:8000
```

### From Another Computer on Your Network
```
http://YOUR_IP:8000
```

**Replace `YOUR_IP` with your actual IP. Example:**
```
http://192.168.1.100:8000
http://192.168.0.50:8000
```

---

## 🔍 How to Find Your IP Address

### Windows
```bash
ipconfig
```
Look for **IPv4 Address** (e.g., `192.168.1.100`)

### Mac/Linux
```bash
ifconfig
```
Look for **inet** under your network interface

---

## ▶️ How to Run the Server

### Step 1: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 2: Migrate Database
```bash
python manage.py migrate
```

### Step 3: Run Server (Accessible from Any IP)
```bash
python manage.py runserver 0.0.0.0:8000
```

### Step 4: Open in Browser
- **Local**: http://localhost:8000
- **Network**: http://YOUR_IP:8000

---

## 📱 Access Points

| Device | URL |
|--------|-----|
| Same computer | http://localhost:8000 |
| Same computer | http://127.0.0.1:8000 |
| Other computer on network | http://192.168.1.100:8000 *(replace IP)* |
| Phone on same WiFi | http://192.168.1.100:8000 *(replace IP)* |

---

## 🎯 Navigation

Once the app loads:

| Page | URL |
|------|-----|
| Home (Landing) | http://localhost:8000/ |
| Student Demo | http://localhost:8000/index/ |
| Student Login | http://localhost:8000/login/ |
| Register | http://localhost:8000/register/ |
| Teacher Login | http://localhost:8000/teacher-login/ |
| Admin Login | http://localhost:8000/admin-login/ |
| API Config | http://localhost:8000/api/config/ |
| Django Admin | http://localhost:8000/admin/ |

---

## 🐛 If You Still Get ERR_ADDRESS_INVALID

### Problem: Server not running
**Solution:**
```bash
python manage.py runserver 0.0.0.0:8000
```

### Problem: Using wrong URL
**Solution:** Use `localhost:8000` or `127.0.0.1:8000` or `YOUR_IP:8000` (NOT `0.0.0.0:8000`)

### Problem: Port already in use
**Solution:** Use different port
```bash
python manage.py runserver 0.0.0.0:9000
```
Then access: `http://localhost:9000`

### Problem: Static files not loading
**Solution:** Collect static files
```bash
python manage.py collectstatic --noinput
```

### Problem: Templates not found
**Solution:** Ensure files are in correct location:
```
c:\Users\LENOVO\Desktop\Edu\edusense\templates\landing.html
c:\Users\LENOVO\Desktop\Edu\edusense\templates\index.html
```

---

## ✨ Summary

**WRONG:** `http://0.0.0.0:8000` ❌

**RIGHT:** `http://localhost:8000` ✅

**RIGHT:** `http://127.0.0.1:8000` ✅

**RIGHT:** `http://192.168.1.100:8000` ✅ (if IP is 192.168.1.100)

---

That's it! Now your Django app is accessible! 🚀
