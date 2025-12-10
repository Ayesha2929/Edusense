# 🚀 Django Setup & Run Guide for EduSense

## Prerequisites
- Python 3.8+ installed
- pip installed

## Step 1: Install Dependencies

```bash
pip install -r requirements.txt
```

## Step 2: Create Database

```bash
python manage.py migrate
```

## Step 3: Create Superuser (Admin)

```bash
python manage.py createsuperuser
```
Follow the prompts to create admin account.

## Step 4: Collect Static Files

```bash
python manage.py collectstatic --noinput
```

## Step 5: Run Development Server

### Option A: Run on All Network Interfaces (Accessible from Other Machines)

```bash
python manage.py runserver 0.0.0.0:8000
```

Then access from:
- **Same computer**: http://localhost:8000 or http://127.0.0.1:8000
- **Other computers on network**: http://YOUR_IP:8000 (e.g., http://192.168.1.100:8000)

### Option B: Run on Specific IP Address

```bash
python manage.py runserver YOUR_IP:8000
```

Example: `python manage.py runserver 192.168.1.100:8000`

### Option C: Run on Custom Port

```bash
python manage.py runserver 0.0.0.0:9000
```

## Find Your IP Address

### Windows:
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

### Mac/Linux:
```bash
ifconfig
```

## Access the Application

- **Home**: http://YOUR_IP:8000/
- **Admin**: http://YOUR_IP:8000/admin/
- **API Config**: http://YOUR_IP:8000/api/config/

## Project Structure

```
c:\Users\LENOVO\Desktop\Edu\
├── manage.py                      (Django manager)
├── requirements.txt               (Dependencies)
├── edusense_project/
│   ├── __init__.py
│   ├── settings.py               (Configuration)
│   ├── urls.py                   (URL routing)
│   └── wsgi.py                   (WSGI config)
├── edusense/
│   ├── __init__.py
│   ├── apps.py                   (App config)
│   ├── views.py                  (View logic)
│   ├── urls.py                   (App URLs)
│   ├── templates/
│   │   ├── landing.html
│   │   ├── index.html
│   │   ├── login.html
│   │   └── ...
│   └── static/
│       ├── css/
│       ├── js/
│       └── images/
└── db.sqlite3                    (Database)
```

## Troubleshooting

### Port Already in Use
```bash
# Use different port
python manage.py runserver 0.0.0.0:9000
```

### Static Files Not Loading
```bash
python manage.py collectstatic --clear --noinput
```

### Database Errors
```bash
python manage.py migrate
```

### Module Not Found
```bash
pip install -r requirements.txt
```

## Production Deployment

For production (NOT development):

1. Change `DEBUG = False` in settings.py
2. Update `ALLOWED_HOSTS` with your domain
3. Use Gunicorn:
   ```bash
   gunicorn edusense_project.wsgi:application --bind 0.0.0.0:8000
   ```

## Notes

- Keep `DEBUG = True` only in development
- Change `SECRET_KEY` in production
- Use environment variables for sensitive data
- Configure proper database for production (PostgreSQL, MySQL)
