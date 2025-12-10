/**
 * DataManager - Handles all dynamic data loading and management
 * Fetches from data.json and provides utilities for filtering, searching, etc.
 */

class DataManager {
  constructor() {
    this.data = null;
    this.isLoaded = false;
  }

  /**
   * Load all data from data.json
   */
  async loadData() {
    try {
      const response = await fetch('data.json');
      if (!response.ok) throw new Error('Failed to load data.json');
      this.data = await response.json();
      this.isLoaded = true;
      console.log('✓ Data loaded successfully:', this.data);
      return this.data;
    } catch (error) {
      console.error('✗ Error loading data:', error);
      // Return empty structure if file not found (for fallback)
      this.data = {
        courses: [],
        assignments: [],
        studentGrades: [],
        students: [],
        systemStats: {},
        announcements: []
      };
      return this.data;
    }
  }

  /**
   * Get all courses
   */
  getCourses() {
    return this.data?.courses || [];
  }

  /**
   * Get a single course by ID
   */
  getCourseById(courseId) {
    return this.getCourses().find(c => c.id === courseId);
  }

  /**
   * Get courses taught by a specific teacher
   */
  getCoursesByTeacher(teacherEmail) {
    return this.getCourses().filter(c => c.teacher === teacherEmail);
  }

  /**
   * Get all assignments
   */
  getAssignments() {
    return this.data?.assignments || [];
  }

  /**
   * Get assignments for a specific course
   */
  getAssignmentsByCourse(courseId) {
    return this.getAssignments().filter(a => a.course === courseId);
  }

  /**
   * Get all student grades
   */
  getStudentGrades() {
    return this.data?.studentGrades || [];
  }

  /**
   * Get grades for a specific student
   */
  getGradesByStudent(studentEmail) {
    return this.getStudentGrades().filter(g => g.studentEmail === studentEmail);
  }

  /**
   * Get grades for a specific course
   */
  getGradesByCourse(courseId) {
    return this.getStudentGrades().filter(g => g.courseId === courseId);
  }

  /**
   * Get a student by email
   */
  getStudentByEmail(email) {
    return this.data?.students?.find(s => s.email === email);
  }

  /**
   * Get all students
   */
  getStudents() {
    return this.data?.students || [];
  }

  /**
   * Get students enrolled in a specific course
   */
  getStudentsByCourse(courseId) {
    return this.getStudents().filter(s => s.enrolledCourses?.includes(courseId));
  }

  /**
   * Calculate average grade for a student
   */
  calculateStudentAverage(studentEmail) {
    const grades = this.getGradesByStudent(studentEmail);
    if (grades.length === 0) return 0;
    const total = grades.reduce((sum, g) => sum + g.score, 0);
    return (total / grades.length).toFixed(2);
  }

  /**
   * Calculate average grade for a course
   */
  calculateCourseAverage(courseId) {
    const grades = this.getGradesByCourse(courseId);
    if (grades.length === 0) return 0;
    const total = grades.reduce((sum, g) => sum + g.score, 0);
    return (total / grades.length).toFixed(2);
  }

  /**
   * Get system statistics
   */
  getSystemStats() {
    return this.data?.systemStats || {};
  }

  /**
   * Get all announcements
   */
  getAnnouncements() {
    return this.data?.announcements || [];
  }

  /**
   * Get high-priority announcements
   */
  getHighPriorityAnnouncements() {
    return this.getAnnouncements().filter(a => a.priority === 'high');
  }

  /**
   * Add a new grade (update data in memory)
   */
  addGrade(gradeData) {
    if (!this.data.studentGrades) this.data.studentGrades = [];
    this.data.studentGrades.push(gradeData);
    // In a real app, this would POST to a server
    console.log('✓ Grade added:', gradeData);
    return gradeData;
  }

  /**
   * Add a new assignment (update data in memory)
   */
  addAssignment(assignmentData) {
    if (!this.data.assignments) this.data.assignments = [];
    this.data.assignments.push(assignmentData);
    console.log('✓ Assignment added:', assignmentData);
    return assignmentData;
  }

  /**
   * Search courses by name
   */
  searchCourses(query) {
    const lowerQuery = query.toLowerCase();
    return this.getCourses().filter(c => 
      c.name.toLowerCase().includes(lowerQuery) || 
      c.id.toLowerCase().includes(lowerQuery)
    );
  }

  /**
   * Search students by name or email
   */
  searchStudents(query) {
    const lowerQuery = query.toLowerCase();
    return this.getStudents().filter(s => 
      s.name.toLowerCase().includes(lowerQuery) || 
      s.email.toLowerCase().includes(lowerQuery)
    );
  }

  /**
   * Get assignment status for a student in a course
   */
  getAssignmentStatus(studentEmail, courseId) {
    const assignments = this.getAssignmentsByCourse(courseId);
    return assignments.map(assignment => {
      const grade = this.getStudentGrades().find(
        g => g.studentEmail === studentEmail && g.assignmentId === assignment.id
      );
      return {
        ...assignment,
        submitted: !!grade,
        score: grade?.score,
        status: grade?.status || 'pending'
      };
    });
  }
}

// Create a singleton instance
const dataManager = new DataManager();

// Auto-load data on script init
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => dataManager.loadData());
} else {
  dataManager.loadData();
}

// Allow injecting data programmatically (e.g., from backend API)
DataManager.prototype.setData = function(newData) {
  this.data = newData || {
    courses: [],
    assignments: [],
    studentGrades: [],
    students: [],
    systemStats: {},
    announcements: []
  };
  this.isLoaded = true;
  console.log('✓ DataManager: data set programmatically', this.data);
};

/**
 * Helper to map basic API payloads into the internal shape.
 * Expecting objects: { courses, assignments, grades, announcements, users }
 */
DataManager.prototype.setDataFromAPI = function(apiPayload, currentUser) {
  if (!apiPayload) return;

  const courses = apiPayload.courses || [];
  const assignments = apiPayload.assignments || [];

  // Map grades to a simple structure expected by the frontend
  const studentGrades = (apiPayload.grades || []).map(g => ({
    studentEmail: g.student_email || (g.student && g.student.email) || g.student || null,
    courseId: g.course || g.course_id || g.courseId || null,
    assignmentId: g.assignment || g.assignment_id || g.assignmentId || null,
    score: g.score != null ? g.score : (g.points || 0),
    id: g.id || null
  }));

  // Build a minimal students list: include currentUser if present
  const students = [];
  if (currentUser) {
    students.push({
      id: currentUser.id || currentUser.email,
      name: currentUser.name || currentUser.username || currentUser.email,
      email: currentUser.email || currentUser.username,
      enrolledCourses: Array.from(new Set(assignments.map(a => a.course || a.course_id || a.courseId).filter(Boolean))),
      gpa: currentUser.gpa || 0,
      registrationDate: currentUser.date_joined || currentUser.registrationDate || new Date().toISOString()
    });
  }

  const announcements = apiPayload.announcements || [];

  this.setData({ courses, assignments, studentGrades, students, systemStats: {}, announcements });
};
