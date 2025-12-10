/*
 * API Adapter
 * Loads data from the Django API (via `api`) and injects it into dataManager
 * Falls back to existing `data.json` if API not reachable.
 */
(async function(){
  // Wait for DOM/dataManager to be available
  function ready() {
    return new Promise(resolve => {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', resolve);
      } else {
        resolve();
      }
    });
  }

  await ready();

  if (typeof dataManager === 'undefined') return;

  // Allow overriding base via window.EDUSENSE_API_BASE
  const base = window.EDUSENSE_API_BASE || null;

  // Use existing global `api` if present, otherwise create one
  let client;
  try {
    if (typeof api !== 'undefined') {
      client = api;
    } else {
      client = new APIClient(base || undefined);
    }
  } catch (e) {
    console.warn('API client not available', e);
    return;
  }

  // Try to fetch key datasets from API and inject into dataManager
  try {
    const [me, courses, assignments, grades, announcements] = await Promise.all([
      client.getCurrentUser().catch(() => null),
      client.getCourses().catch(() => []),
      client.getAssignments().catch(() => []),
      client.getGrades().catch(() => []),
      client.getAnnouncements().catch(() => [])
    ]);

    const payload = {
      courses: Array.isArray(courses) ? courses : (courses.results || []),
      assignments: Array.isArray(assignments) ? assignments : (assignments.results || []),
      grades: Array.isArray(grades) ? grades : (grades.results || []),
      announcements: Array.isArray(announcements) ? announcements : (announcements.results || [])
    };

    // Inject into dataManager (keeps frontend logic intact)
    if (me) {
      dataManager.setDataFromAPI(payload, me);
      console.log('✓ API Adapter: loaded data from backend and injected into dataManager');
    } else {
      // If no auth / current user, still inject courses/assignments/announcements
      dataManager.setData({
        courses: payload.courses,
        assignments: payload.assignments,
        studentGrades: payload.grades.map(g => ({
          studentEmail: g.student_email || (g.student && g.student.email) || null,
          courseId: g.course || g.course_id || null,
          assignmentId: g.assignment || g.assignment_id || null,
          score: g.score != null ? g.score : (g.points || 0),
          id: g.id || null
        })),
        students: [],
        systemStats: {},
        announcements: payload.announcements
      });
      console.log('✓ API Adapter: loaded public data from backend into dataManager');
    }
  } catch (err) {
    console.warn('API Adapter failed, continuing with local data:', err);
  }
})();
