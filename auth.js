// Simple client-side auth helpers using localStorage for demo purposes
const AUTH_KEY = 'edusense_auth';
const USERS_KEY = 'edusense_users';
const TEACHERS_KEY = 'edusense_teachers';
const ADMINS_KEY = 'edusense_admins';

function getUsers(){
  try{
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    console.error('Failed to parse users', e);
    return [];
  }
}

function saveUsers(users){
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function findUserByEmail(email){
  const users = getUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

function registerUser(name, email, password){
  if(!name || !email || !password) return { ok:false, msg:'All fields are required.' };
  if(password.length < 6) return { ok:false, msg:'Password must be at least 6 characters.' };
  if(findUserByEmail(email)) return { ok:false, msg:'An account with that email already exists.' };
  const users = getUsers();
  const newUser = { id: Date.now(), name, email, password };
  users.push(newUser);
  saveUsers(users);
  // auto-login after register
  localStorage.setItem(AUTH_KEY, JSON.stringify({ id: newUser.id, name: newUser.name, email: newUser.email }));
  return { ok:true, user:newUser };
}

function loginUser(email, password){
  if(!email || !password) return { ok:false, msg:'Provide email and password.' };
  const user = findUserByEmail(email);
  if(!user) return { ok:false, msg:'No account found with that email.' };
  if(user.password !== password) return { ok:false, msg:'Incorrect password.' };
  localStorage.setItem(AUTH_KEY, JSON.stringify({ id: user.id, name: user.name, email: user.email }));
  return { ok:true, user };
}

function logout(){
  localStorage.removeItem(AUTH_KEY);
  window.location.href = 'landing.html';
}

function currentUser(){
  try{
    return JSON.parse(localStorage.getItem(AUTH_KEY));
  }catch(e){
    return null;
  }
}

function ensureAuth(redirectTo='login.html'){
  if(!currentUser()){
    window.location.href = redirectTo;
    return false;
  }
  return true;
}

// ============= TEACHER AUTH HELPERS =============
const TEACHER_AUTH_KEY = 'edusense_teacher_auth';

function getTeachers(){
  try{
    const raw = localStorage.getItem(TEACHERS_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    console.error('Failed to parse teachers', e);
    return [];
  }
}

function saveTeachers(teachers){
  localStorage.setItem(TEACHERS_KEY, JSON.stringify(teachers));
}

function findTeacherByEmail(email){
  const teachers = getTeachers();
  return teachers.find(t => t.email.toLowerCase() === email.toLowerCase());
}

function registerTeacher(teacherData){
  const { name, email, password, school, department, subject, experience } = teacherData;
  if(!name || !email || !password) return { ok:false, msg:'Name, email and password are required.' };
  if(password.length < 6) return { ok:false, msg:'Password must be at least 6 characters.' };
  if(findTeacherByEmail(email)) return { ok:false, msg:'A teacher account with that email already exists.' };
  
  const teachers = getTeachers();
  const newTeacher = { id: Date.now(), name, email, password, school, department, subject, experience };
  teachers.push(newTeacher);
  saveTeachers(teachers);
  // auto-login after register
  localStorage.setItem(TEACHER_AUTH_KEY, JSON.stringify({ id: newTeacher.id, name: newTeacher.name, email: newTeacher.email, role: 'teacher' }));
  return { ok:true, teacher: newTeacher };
}

function loginTeacher(email, password){
  if(!email || !password) return { ok:false, msg:'Provide email and password.' };
  const teacher = findTeacherByEmail(email);
  if(!teacher) return { ok:false, msg:'No teacher account found with that email.' };
  if(teacher.password !== password) return { ok:false, msg:'Incorrect password.' };
  localStorage.setItem(TEACHER_AUTH_KEY, JSON.stringify({ id: teacher.id||Date.now(), name: teacher.name, email: teacher.email, role: 'teacher' }));
  return { ok:true, teacher };
}

function logoutTeacher(){
  localStorage.removeItem(TEACHER_AUTH_KEY);
  window.location.href = 'teacher-login.html';
}

function currentTeacher(){
  try{
    return JSON.parse(localStorage.getItem(TEACHER_AUTH_KEY));
  }catch(e){
    return null;
  }
}

function ensureTeacherAuth(redirectTo='teacher-login.html'){
  if(!currentTeacher()){
    window.location.href = redirectTo;
    return false;
  }
  return true;
}

// ============= ADMIN AUTH HELPERS =============
const ADMIN_AUTH_KEY = 'edusense_admin_auth';

function getAdmins(){
  try{
    const raw = localStorage.getItem(ADMINS_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    console.error('Failed to parse admins', e);
    return [];
  }
}

function saveAdmins(admins){
  localStorage.setItem(ADMINS_KEY, JSON.stringify(admins));
}

function findAdminByEmail(email){
  const admins = getAdmins();
  return admins.find(a => a.email.toLowerCase() === email.toLowerCase());
}

function registerAdmin(adminData){
  const { name, email, password, organization, organizationType, phone, country, city } = adminData;
  if(!name || !email || !password) return { ok:false, msg:'Name, email and password are required.' };
  if(password.length < 6) return { ok:false, msg:'Password must be at least 6 characters.' };
  if(findAdminByEmail(email)) return { ok:false, msg:'An admin account with that email already exists.' };
  
  const admins = getAdmins();
  const newAdmin = { id: Date.now(), name, email, password, organization, organizationType, phone, country, city };
  admins.push(newAdmin);
  saveAdmins(admins);
  // auto-login after register
  localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify({ id: newAdmin.id, name: newAdmin.name, email: newAdmin.email, role: 'admin' }));
  return { ok:true, admin: newAdmin };
}

function loginAdmin(email, password){
  if(!email || !password) return { ok:false, msg:'Provide email and password.' };
  const admin = findAdminByEmail(email);
  if(!admin) return { ok:false, msg:'No admin account found with that email.' };
  if(admin.password !== password) return { ok:false, msg:'Incorrect password.' };
  localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify({ id: admin.id||Date.now(), name: admin.name, email: admin.email, role: 'admin' }));
  return { ok:true, admin };
}

function logoutAdmin(){
  localStorage.removeItem(ADMIN_AUTH_KEY);
  window.location.href = 'admin-login.html';
}

function currentAdmin(){
  try{
    return JSON.parse(localStorage.getItem(ADMIN_AUTH_KEY));
  }catch(e){
    return null;
  }
}

function ensureAdminAuth(redirectTo='admin-login.html'){
  if(!currentAdmin()){
    window.location.href = redirectTo;
    return false;
  }
  return true;
}

// Demo user creation: create a demo user if none exist
(function ensureDemoUser(){
  const users = getUsers();
  if(users.length === 0){
    const demo = { id: 1, name: 'Demo Student', email: 'demo@edusense.test', password: 'demo123' };
    users.push(demo);
    saveUsers(users);
  }
})();
