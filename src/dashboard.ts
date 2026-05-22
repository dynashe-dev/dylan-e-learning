import { AUTH_ROUTES } from "./config/routes.js";
import { authService } from "./services/AuthService.js";
import { courseService } from "./services/CourseService.js";
import { assignmentService } from "./services/AssignmentService.js";
import { studentLearningService } from "./services/StudentLearningService.js";
import { store } from "./state/GlobalStore.js";
import { Toast } from "./components/uiComponents.js";
import type { Assignment, Course, Enrollment, User } from "./interfaces.js";

interface ResumeTarget {
  course: Course;
  enrollment: Enrollment;
  lessonTitle: string;
}

interface DashboardNotification {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  href: string;
  unread: boolean;
}

class DOMRefs {
  static cache: Partial<Record<string, HTMLElement>> = {};

  static get welcomeName() { return this._getRef("welcomeName"); }
  static get heroGreeting() { return this._getRef("heroGreeting"); }
  static get heroSubtext() { return this._getRef("heroSubtext"); }
  static get overallProgress() { return this._getRef("overallProgress"); }
  static get overallProgressBar() { return this._getRef("overallProgressBar"); }
  static get statCourses() { return this._getRef("statCourses"); }
  static get statAssignments() { return this._getRef("statAssignments"); }
  static get streakCount() { return this._getRef("streakCount"); }
  static get streakLongest() { return this._getRef("streakLongest"); }
  static get weeklyProgress() { return this._getRef("weeklyProgress"); }
  static get resumeLearningSection() { return this._getRef("resumeLearningSection"); }
  static get assignmentsPreview() { return this._getRef("assignmentsPreview"); }
  static get notificationsList() { return this._getRef("notificationsList"); }
  static get notificationBadge() { return this._getRef("notificationBadge"); }
  static get courseSearch() { return this._getRef("courseSearch") as HTMLInputElement | undefined; }
  static get myLearningList() { return this._getRef("myLearningList"); }
  static get recommendedList() { return this._getRef("recommendedList"); }
  static get activityList() { return this._getRef("activityList"); }
  static get dropdownUserName() { return this._getRef("dropdownUserName"); }
  static get dropdownUserEmail() { return this._getRef("dropdownUserEmail"); }
  static get headerProfileAvatar() { return this._getRef("headerProfileAvatar") as HTMLImageElement | undefined; }
  static get profileDropdownBtn() { return this._getRef("profileDropdownBtn"); }
  static get profileDropdown() { return this._getRef("profileDropdown"); }
  static get logoutBtn() { return this._getRef("logoutBtn"); }
  static get logoutBtnDropdown() { return this._getRef("logoutBtnDropdown"); }
  static get aiTutorModal() { return this._getRef("aiTutorModal"); }
  static get aiTutorMessages() { return this._getRef("aiTutorMessages"); }
  static get aiTutorInput() { return this._getRef("aiTutorInput") as HTMLInputElement | undefined; }

  private static _getRef(id: string): HTMLElement | undefined {
    if (!this.cache[id]) {
      const el = document.getElementById(id);
      if (el) this.cache[id] = el;
    }
    return this.cache[id];
  }
}

let currentUser: User | null = null;

async function init() {
  const user = authService.requireAuth();
  if (!user || user.role !== "student") {
    window.location.href = AUTH_ROUTES.login;
    return;
  }

  currentUser = user;
  migrateLegacyEnrollments(user.id);
  const profile = studentLearningService.recordActivity(user.id);

  try {
    setUserHeader(user);
    renderHeroStats(user);
    renderStreakWidgets(profile);
    renderResumeLearning(user);
    renderAssignmentsPreview(user);
    renderNotifications(user);
    await renderMyLearning(user);
    await renderRecommendedCourses(user);
    await renderRecentActivity(user);

    setupSearch();
    setupDropdowns();
    setupLogout();
    setupAiTutor();
    setupAiTutorTriggers();
    exposeGlobals();
  } catch (error) {
    console.error("Dashboard initialization error:", error);
    Toast.show("Failed to load dashboard", "error");
  }
}

function migrateLegacyEnrollments(userId: string) {
  try {
    const legacy: Array<{ userId?: string; courseId: string; progress?: number }> = JSON.parse(
      localStorage.getItem("enrollments") || "[]"
    );
    for (const entry of legacy) {
      if (entry.userId && entry.userId !== userId) continue;
      const existing = courseService.getEnrollment(userId, entry.courseId);
      if (!existing) {
        const enrollment = courseService.enrollStudent(userId, entry.courseId);
        if (entry.progress && entry.progress > 0) {
          store.updateEnrollment(enrollment.id, { progress: entry.progress });
        }
      }
    }
  } catch {
    /* ignore corrupt legacy data */
  }
}

function setUserHeader(user: User) {
  const firstName = user.fullname.split(" ")[0] || user.fullname;
  if (DOMRefs.welcomeName) DOMRefs.welcomeName.textContent = user.fullname;
  if (DOMRefs.heroGreeting) DOMRefs.heroGreeting.textContent = `Welcome back, ${firstName}`;
  if (DOMRefs.dropdownUserName) DOMRefs.dropdownUserName.textContent = user.fullname;
  if (DOMRefs.dropdownUserEmail) DOMRefs.dropdownUserEmail.textContent = user.email;
  if (DOMRefs.headerProfileAvatar) {
    DOMRefs.headerProfileAvatar.src = user.avatar || `https://i.pravatar.cc/150?u=${user.id}`;
  }
}

function getEnrollments(userId: string): Enrollment[] {
  return courseService.getUserEnrollments(userId);
}

function computeDashboardStats(userId: string) {
  const enrollments = getEnrollments(userId);
  const courses = courseService.getCourses();
  const enrolledCourses = courses.filter(c =>
    enrollments.some(e => e.courseId === c.id)
  );

  const overallProgress =
    enrollments.length > 0
      ? Math.round(
          enrollments.reduce((sum, e) => sum + e.progress, 0) / enrollments.length
        )
      : 0;

  const courseIds = new Set(enrollments.map(e => e.courseId));
  const relevantAssignments = assignmentService
    .getAssignments()
    .filter(a => courseIds.has(a.courseId));
  const submissions = assignmentService.getSubmissionsForUser(userId);
  const submittedIds = new Set(submissions.map(s => s.assignmentId));
  const completedAssignments = relevantAssignments.filter(a =>
    submittedIds.has(a.id)
  ).length;

  return {
    enrollments,
    enrolledCourses,
    overallProgress,
    coursesCompleted: enrollments.filter(e => e.status === "completed" || e.progress === 100).length,
    totalEnrolled: enrollments.length,
    totalCourses: courses.length,
    completedAssignments,
    totalAssignments: relevantAssignments.length,
  };
}

function renderHeroStats(user: User) {
  const stats = computeDashboardStats(user.id);

  if (DOMRefs.heroSubtext) {
    DOMRefs.heroSubtext.textContent =
      stats.totalEnrolled > 0
        ? `You're ${stats.overallProgress}% through your active courses. Pick up where you left off.`
        : "Explore recommended courses below and start your learning journey today.";
  }
  if (DOMRefs.overallProgress) {
    DOMRefs.overallProgress.textContent = `${stats.overallProgress}%`;
  }
  if (DOMRefs.overallProgressBar) {
    DOMRefs.overallProgressBar.style.width = `${stats.overallProgress}%`;
  }
  if (DOMRefs.statCourses) {
    DOMRefs.statCourses.textContent = `${stats.totalEnrolled}/${stats.totalCourses}`;
  }
  if (DOMRefs.statAssignments) {
    const total = stats.totalAssignments || 0;
    DOMRefs.statAssignments.textContent = `${stats.completedAssignments}/${total}`;
  }
}

function renderStreakWidgets(profile: ReturnType<typeof studentLearningService.getProfile>) {
  if (DOMRefs.streakCount) {
    DOMRefs.streakCount.textContent = String(profile.currentStreak);
  }
  if (DOMRefs.streakLongest) {
    DOMRefs.streakLongest.textContent = `Best: ${profile.longestStreak} days`;
  }
  if (DOMRefs.weeklyProgress) {
    const labels = ["M", "T", "W", "T", "F", "S", "S"];
    DOMRefs.weeklyProgress.innerHTML = profile.weeklyActivity
      .map(
        (active, i) => `
        <div class="flex flex-col items-center gap-2">
          <div class="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black transition-all ${
            active
              ? "bg-gradient-to-br from-secondary to-primary text-white shadow-lg shadow-primary/30"
              : "bg-gray-100 dark:bg-white/5 text-gray-400"
          }">${labels[i]}</div>
        </div>`
      )
      .join("");
  }
}

function getResumeTarget(userId: string): ResumeTarget | null {
  const profile = studentLearningService.getProfile(userId);
  const tryCourse = (courseId: string): ResumeTarget | null => {
    const course = courseService.getCourseById(courseId);
    const enrollment = courseService.getEnrollment(userId, courseId);
    if (!course || !enrollment || enrollment.progress >= 100) return null;
    const lesson =
      profile.lastLessonId && profile.lastCourseId === courseId
        ? course.modules
            ?.flatMap(m => m.lessons)
            .find(l => l.id === profile.lastLessonId) ??
          studentLearningService.findNextLesson(course, enrollment)
        : studentLearningService.findNextLesson(course, enrollment);
    if (!lesson) return null;
    return {
      course,
      enrollment,
      lessonTitle: profile.lastLessonTitle || lesson.title,
    };
  };

  if (profile.lastCourseId) {
    const fromLast = tryCourse(profile.lastCourseId);
    if (fromLast) return fromLast;
  }

  const active = getEnrollments(userId)
    .filter(e => e.progress < 100)
    .sort((a, b) => b.progress - a.progress);

  for (const enrollment of active) {
    const result = tryCourse(enrollment.courseId);
    if (result) return result;
  }
  return null;
}

function renderResumeLearning(user: User) {
  const section = DOMRefs.resumeLearningSection;
  if (!section) return;

  const resume = getResumeTarget(user.id);
  if (!resume) {
    section.classList.add("hidden");
    return;
  }

  section.classList.remove("hidden");
  const { course, enrollment, lessonTitle } = resume;

  section.innerHTML = `
    <div class="relative rounded-[2.5rem] overflow-hidden border border-primary/20 bg-gradient-to-r from-navy via-navy-light to-accent p-8 md:p-10 text-white shadow-2xl">
      <div class="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]"></div>
      <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div class="space-y-4 max-w-xl">
          <span class="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20">
            <span class="h-2 w-2 rounded-full bg-secondary animate-pulse"></span>
            Resume Learning
          </span>
          <h3 class="text-2xl md:text-3xl font-black leading-tight">${escapeHtml(course.title)}</h3>
          <p class="text-gray-300 font-medium">Continue with <span class="text-primary font-bold">${escapeHtml(lessonTitle)}</span></p>
          <div class="flex items-center gap-4 pt-2">
            <div class="flex-grow max-w-xs">
              <div class="h-2 bg-white/10 rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all" style="width: ${enrollment.progress}%"></div>
              </div>
            </div>
            <span class="text-sm font-black text-primary">${enrollment.progress}%</span>
          </div>
        </div>
        <a href="course-detail.html?id=${course.id}" class="shrink-0 px-10 py-5 bg-primary text-navy font-black text-sm uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl shadow-primary/30 flex items-center gap-3">
          Continue
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </a>
      </div>
    </div>
  `;
}

function renderAssignmentsPreview(user: User) {
  const container = DOMRefs.assignmentsPreview;
  if (!container) return;

  const courseIds = new Set(getEnrollments(user.id).map(e => e.courseId));
  const submissions = assignmentService.getSubmissionsForUser(user.id);
  const submittedIds = new Set(submissions.map(s => s.assignmentId));

  const pending = assignmentService
    .getAssignments()
    .filter(a => courseIds.has(a.courseId) && !submittedIds.has(a.id))
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 4);

  if (pending.length === 0) {
    container.innerHTML = `
      <div class="col-span-full rounded-[2rem] border border-dashed border-gray-200 dark:border-white/10 p-10 text-center">
        <p class="text-gray-400 font-bold uppercase tracking-widest text-xs">All caught up</p>
        <p class="text-sm text-gray-500 mt-2">No pending assignments right now.</p>
        <a href="assignments.html" class="inline-block mt-4 text-primary font-bold text-sm hover:underline">View all assignments</a>
      </div>`;
    return;
  }

  container.innerHTML = pending
    .map(a => renderAssignmentPreviewCard(a, courseService.getCourseById(a.courseId)?.title))
    .join("");
}

function renderAssignmentPreviewCard(assignment: Assignment, courseTitle?: string) {
  const due = new Date(assignment.dueDate);
  const daysLeft = Math.ceil((due.getTime() - Date.now()) / 86400000);
  const urgency =
    daysLeft <= 2
      ? "text-error bg-error/10 border-error/20"
      : daysLeft <= 7
        ? "text-warning bg-warning/10 border-warning/20"
        : "text-primary bg-primary/10 border-primary/20";

  return `
    <a href="assignments.html" class="group block bg-white/70 dark:bg-navy/30 border border-gray-100 dark:border-white/10 rounded-[2rem] p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div class="flex items-start justify-between gap-4 mb-4">
        <div class="min-w-0">
          <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest truncate">${escapeHtml(courseTitle || "Course")}</p>
          <h4 class="text-lg font-black text-navy dark:text-white mt-1 group-hover:text-primary transition-colors line-clamp-2">${escapeHtml(assignment.title)}</h4>
        </div>
        <span class="shrink-0 px-3 py-1 rounded-full text-[10px] font-black uppercase border ${urgency}">
          ${daysLeft <= 0 ? "Due" : `${daysLeft}d`}
        </span>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">${escapeHtml(assignment.description)}</p>
      <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Due ${due.toLocaleDateString()}</p>
    </a>`;
}

function buildNotifications(user: User): DashboardNotification[] {
  const items: DashboardNotification[] = [];
  const courseIds = new Set(getEnrollments(user.id).map(e => e.courseId));
  const submissions = assignmentService.getSubmissionsForUser(user.id);
  const submittedIds = new Set(submissions.map(s => s.assignmentId));

  assignmentService
    .getAssignments()
    .filter(a => courseIds.has(a.courseId) && !submittedIds.has(a.id))
    .slice(0, 3)
    .forEach(a => {
      const course = courseService.getCourseById(a.courseId);
      items.push({
        id: `asgn-${a.id}`,
        title: `New assignment: ${a.title}`,
        subtitle: course?.title || "Your course",
        time: getTimeAgo(new Date(a.dueDate)),
        href: "assignments.html",
        unread: true,
      });
    });

  submissions
    .filter(s => s.status === "graded")
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    .slice(0, 2)
    .forEach(s => {
      const asgn = assignmentService.getAssignmentById(s.assignmentId);
      items.push({
        id: `grade-${s.id}`,
        title: `Graded: ${asgn?.title || "Assignment"}`,
        subtitle: s.gradeLabel ? `Grade ${s.gradeLabel}` : "Feedback available",
        time: getTimeAgo(new Date(s.submittedAt)),
        href: "assignments.html",
        unread: false,
      });
    });

  getEnrollments(user.id)
    .filter(e => e.progress === 100)
    .slice(0, 1)
    .forEach(e => {
      const course = courseService.getCourseById(e.courseId);
      if (course) {
        items.push({
          id: `complete-${e.id}`,
          title: `Course completed: ${course.title}`,
          subtitle: "Great work — keep the momentum going!",
          time: getTimeAgo(new Date(e.enrolledAt)),
          href: `course-detail.html?id=${course.id}`,
          unread: false,
        });
      }
    });

  return items.slice(0, 5);
}

function renderNotifications(user: User) {
  const list = DOMRefs.notificationsList;
  const badge = DOMRefs.notificationBadge;
  if (!list) return;

  const notifications = buildNotifications(user);
  const unreadCount = notifications.filter(n => n.unread).length;

  if (badge) {
    if (unreadCount > 0) {
      badge.textContent = String(unreadCount);
      badge.classList.remove("hidden");
    } else {
      badge.classList.add("hidden");
    }
  }

  if (notifications.length === 0) {
    list.innerHTML = `<p class="px-4 py-6 text-sm text-gray-400 font-medium text-center">You're all caught up!</p>`;
    return;
  }

  list.innerHTML = notifications
    .map(
      n => `
    <a href="${n.href}" class="flex items-start space-x-3 px-4 py-3 rounded-xl hover:bg-primary/10 transition-colors ${n.unread ? "" : "opacity-70"}">
      <div class="h-2 w-2 rounded-full ${n.unread ? "bg-primary" : "bg-gray-400"} mt-2 shrink-0"></div>
      <div class="flex-grow min-w-0">
        <p class="text-sm font-bold text-navy dark:text-white">${escapeHtml(n.title)}</p>
        <p class="text-xs text-gray-400">${escapeHtml(n.subtitle)} · ${escapeHtml(n.time)}</p>
      </div>
    </a>`
    )
    .join("");
}

async function renderMyLearning(user: User) {
  const container = DOMRefs.myLearningList;
  if (!container) return;

  const enrollments = getEnrollments(user.id);
  const courses = courseService.getCourses().filter(c =>
    enrollments.some(e => e.courseId === c.id)
  );

  if (courses.length === 0) {
    container.innerHTML = `
      <div class="col-span-full bg-white dark:bg-navy/40 border border-gray-100 dark:border-white/5 rounded-[2rem] p-12 text-center">
        <svg class="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18s-3.246.477-4.5 1.253"></path>
        </svg>
        <p class="text-gray-400 font-bold uppercase tracking-widest">No enrolled courses yet</p>
        <p class="text-sm text-gray-500 mt-2">Explore recommendations below to get started.</p>
      </div>`;
    return;
  }

  container.innerHTML = courses
    .map(course => {
      const enrollment = enrollments.find(e => e.courseId === course.id)!;
      return renderCourseCardWithProgress(course, enrollment);
    })
    .join("");
}

function renderCourseCardWithProgress(course: Course, enrollment: Enrollment) {
  const progress = enrollment.progress ?? 0;
  const statusLabel =
    progress === 100 ? "Completed" : progress > 0 ? "In Progress" : "Just Started";
  const statusColor =
    progress === 100
      ? "from-success/20 to-success/5 text-success border-success/20"
      : "from-primary/20 to-accent/10 text-primary border-primary/20";

  return `
    <div id="learning-${course.id}" class="group bg-white/60 dark:bg-navy/30 border border-gray-100 dark:border-white/10 rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/20 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 flex flex-col relative">
      <div class="relative h-48 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
        <img src="${course.thumbnail}?auto=format&fit=crop&q=80&w=800" alt="${escapeHtml(course.title)}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700"/>
        <div class="absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/20 to-transparent"></div>
        <div class="absolute top-4 left-4 px-3 py-1.5 rounded-full text-[10px] font-black uppercase border backdrop-blur-md bg-white/20 text-white border-white/30">${progress}%</div>
        <div class="absolute top-4 right-4 px-3 py-1.5 rounded-full text-[10px] font-black uppercase border bg-gradient-to-r ${statusColor}">${statusLabel}</div>
      </div>
      <div class="p-6 flex-grow flex flex-col space-y-4">
        <div>
          <h3 class="text-xl font-black text-navy dark:text-white line-clamp-2 group-hover:text-primary transition-colors">${escapeHtml(course.title)}</h3>
          <p class="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-widest">${escapeHtml(course.instructor)}</p>
        </div>
        <div class="space-y-2">
          <div class="flex justify-between text-xs">
            <span class="font-bold text-gray-500 uppercase tracking-wider">Progress</span>
            <span class="font-black text-primary">${progress}%</span>
          </div>
          <div class="h-2.5 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-primary via-accent to-secondary rounded-full transition-all duration-700" style="width: ${progress}%"></div>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4 py-4 border-t border-gray-100 dark:border-white/5 mt-auto">
          <div class="bg-primary/5 rounded-xl p-3 border border-primary/10">
            <p class="text-[9px] font-black text-primary uppercase tracking-widest">Duration</p>
            <p class="font-black text-navy dark:text-white text-sm mt-0.5">${escapeHtml(course.duration)}</p>
          </div>
          <div class="bg-secondary/5 rounded-xl p-3 border border-secondary/10">
            <p class="text-[9px] font-black text-secondary uppercase tracking-widest">Category</p>
            <p class="font-black text-navy dark:text-white text-sm mt-0.5 truncate">${escapeHtml(course.category)}</p>
          </div>
        </div>
        <a href="course-detail.html?id=${course.id}" class="w-full py-4 bg-gradient-to-r from-navy to-navy-light dark:from-primary dark:to-accent text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
          Continue Learning
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </a>
      </div>
    </div>`;
}

async function renderRecommendedCourses(user: User) {
  const container = DOMRefs.recommendedList;
  if (!container) return;

  const enrolledIds = new Set(getEnrollments(user.id).map(e => e.courseId));
  const enrolledCourses = courseService
    .getCourses()
    .filter(c => enrolledIds.has(c.id));
  const categories = new Set(enrolledCourses.map(c => c.category));

  const candidates = courseService.getCourses().filter(c => !enrolledIds.has(c.id));
  const sameCategory = candidates.filter(c => categories.has(c.category));
  const others = candidates.filter(c => !categories.has(c.category));
  const recommended = [...sameCategory, ...others].slice(0, 3);

  if (recommended.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-12">
        <p class="text-gray-400 font-bold">You're enrolled in all available courses!</p>
      </div>`;
    return;
  }

  container.innerHTML = recommended
    .map(course => renderRecommendedCard(course, categories.has(course.category)))
    .join("");
}

function renderRecommendedCard(course: Course, matchesInterest: boolean) {
  const reason = matchesInterest
    ? `Matches your interest in ${course.category}`
    : "Popular with learners like you";

  return `
    <div id="recommended-${course.id}" class="group bg-white/60 dark:bg-navy/30 border border-gray-100 dark:border-white/10 rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col">
      <div class="relative h-48 overflow-hidden">
        <img src="${course.thumbnail}?auto=format&fit=crop&q=80&w=800" alt="${escapeHtml(course.title)}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700"/>
        <div class="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent"></div>
        <span class="absolute top-4 left-4 px-3 py-1.5 bg-gradient-to-r from-primary to-accent text-white text-[10px] font-black uppercase rounded-full">Recommended</span>
      </div>
      <div class="p-6 flex-grow flex flex-col">
        <h3 class="text-xl font-black text-navy dark:text-white line-clamp-2 mb-2">${escapeHtml(course.title)}</h3>
        <p class="text-xs font-bold text-primary/80 uppercase tracking-widest mb-3">${escapeHtml(reason)}</p>
        <p class="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 mb-6 flex-grow">${escapeHtml(course.description)}</p>
        <div class="border-t border-gray-100 dark:border-white/10 pt-4 space-y-4">
          <div class="flex justify-between text-xs">
            <span class="font-bold text-gray-500 bg-gray-100 dark:bg-white/5 py-1 px-3 rounded-lg">${escapeHtml(course.category)}</span>
            <span class="font-black text-primary">${escapeHtml(course.duration)}</span>
          </div>
          <button type="button" onclick="enrollCourse('${course.id}')" class="w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-2xl hover:scale-[1.02] transition-all">
            Enroll Now
          </button>
        </div>
      </div>
    </div>`;
}

async function renderRecentActivity(user: User) {
  const container = DOMRefs.activityList;
  if (!container) return;

  const activities = getRecentActivity(user.id);

  if (activities.length === 0) {
    container.innerHTML = `<div class="text-center py-12"><p class="text-gray-400 font-bold">No activity yet. Start a lesson to build your streak!</p></div>`;
    return;
  }

  container.innerHTML = activities
    .map((activity, idx) => renderActivityItem(activity, idx === 0))
    .join("");
}

function getRecentActivity(userId: string) {
  const activities: Array<{
    type: string;
    date: string;
    icon: string;
    courseId?: string;
    assignmentId?: string;
    title?: string;
  }> = [];

  getEnrollments(userId)
    .slice()
    .sort((a, b) => new Date(b.enrolledAt).getTime() - new Date(a.enrolledAt).getTime())
    .slice(0, 3)
    .forEach(e => {
      activities.push({
        type: "enrollment",
        courseId: e.courseId,
        date: e.enrolledAt,
        icon: "📚",
      });
    });

  assignmentService
    .getSubmissionsForUser(userId)
    .slice()
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    .slice(0, 4)
    .forEach(s => {
      const asgn = assignmentService.getAssignmentById(s.assignmentId);
      activities.push({
        type: s.status === "graded" ? "graded" : "submission",
        assignmentId: s.assignmentId,
        date: s.submittedAt,
        icon: s.status === "graded" ? "⭐" : "✅",
        title: asgn?.title,
      });
    });

  activities.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return activities.slice(0, 6);
}

function renderActivityItem(
  activity: ReturnType<typeof getRecentActivity>[0],
  isLatest: boolean
) {
  const timeAgo = getTimeAgo(new Date(activity.date));

  if (activity.type === "enrollment") {
    const course = courseService.getCourses().find(c => c.id === activity.courseId);
    return activityTimelineCard(
      activity.icon,
      `Enrolled in <span class="text-primary">${escapeHtml(course?.title || "Course")}</span>`,
      timeAgo,
      isLatest,
      "primary"
    );
  }

  if (activity.type === "graded") {
    return activityTimelineCard(
      activity.icon,
      `Received grade for <span class="text-success">${escapeHtml(activity.title || "assignment")}</span>`,
      timeAgo,
      isLatest,
      "success"
    );
  }

  return activityTimelineCard(
    activity.icon,
    `Submitted <span class="text-primary">${escapeHtml(activity.title || "assignment")}</span>`,
    timeAgo,
    isLatest,
    "primary"
  );
}

function activityTimelineCard(
  icon: string,
  html: string,
  timeAgo: string,
  isLatest: boolean,
  accent: "primary" | "success"
) {
  const borderColor = accent === "success" ? "border-success/30" : "border-primary/30";
  const glow = accent === "success" ? "from-success/20" : "from-primary/20";

  return `
    <div class="flex gap-6 pb-8 relative group">
      <div class="flex flex-col items-center">
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-br ${glow} flex items-center justify-center text-xl font-black border ${borderColor} relative z-10">${icon}</div>
        ${isLatest ? '<div class="w-0.5 h-full bg-gradient-to-b from-primary/50 to-transparent mt-2 absolute top-12 left-6"></div>' : ""}
      </div>
      <div class="flex-grow pt-1">
        <div class="bg-white/80 dark:bg-navy/30 border border-gray-100 dark:border-white/10 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all">
          <p class="font-black text-navy dark:text-white">${html}</p>
          <p class="text-[11px] font-bold text-gray-400 mt-2 uppercase tracking-widest">${timeAgo}</p>
        </div>
      </div>
    </div>`;
}

function getTimeAgo(date: Date): string {
  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

function escapeHtml(str: string): string {
  return str.replace(/[&<>'"]/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[c] || c
  );
}

function setupSearch() {
  const searchInput = DOMRefs.courseSearch;
  if (!searchInput) return;
  searchInput.addEventListener("input", e => {
    const query = (e.target as HTMLInputElement).value.toLowerCase();
    document.querySelectorAll('[id^="learning-"], [id^="recommended-"]').forEach(card => {
      const text = card.textContent?.toLowerCase() || "";
      (card as HTMLElement).style.display =
        text.includes(query) || query === "" ? "flex" : "none";
    });
  });
}

function setupDropdowns() {
  const profileBtn = DOMRefs.profileDropdownBtn;
  const profileDropdown = DOMRefs.profileDropdown;
  if (!profileBtn || !profileDropdown) return;

  profileBtn.addEventListener("click", e => {
    e.stopPropagation();
    profileDropdown.classList.toggle("hidden");
  });
  document.addEventListener("click", () => profileDropdown.classList.add("hidden"));
  profileDropdown.addEventListener("click", e => e.stopPropagation());
}

function setupLogout() {
  const handleLogout = () => {
    authService.logout();
    window.location.href = AUTH_ROUTES.login;
  };
  DOMRefs.logoutBtn?.addEventListener("click", handleLogout);
  DOMRefs.logoutBtnDropdown?.addEventListener("click", handleLogout);
}

function setupAiTutorTriggers() {
  ["aiTutorNav", "aiTutorQuickBtn"].forEach(id => {
    document.getElementById(id)?.addEventListener("click", e => {
      e.preventDefault();
      openAiTutor();
    });
  });

  document.getElementById("settingsNav")?.addEventListener("click", e => {
    e.preventDefault();
    Toast.show("Settings will be available soon!", "info");
  });
}

function setupAiTutor() {
  const modal = DOMRefs.aiTutorModal;
  const input = DOMRefs.aiTutorInput;
  const messages = DOMRefs.aiTutorMessages;
  if (!modal || !input || !messages) return;

  const send = () => {
    const text = input.value.trim();
    if (!text) return;
    appendAiMessage("user", text);
    input.value = "";
    setTimeout(() => appendAiMessage("tutor", getAiResponse(text)), 400);
  };

  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      send();
    }
  });

  document.getElementById("aiTutorSend")?.addEventListener("click", send);
  document.getElementById("aiTutorClose")?.addEventListener("click", () => closeAiTutor());
  modal.addEventListener("click", e => {
    if (e.target === modal) closeAiTutor();
  });
}

function appendAiMessage(role: "user" | "tutor", text: string) {
  const messages = DOMRefs.aiTutorMessages;
  if (!messages) return;
  const isUser = role === "user";
  const bubble = document.createElement("div");
  bubble.className = `flex ${isUser ? "justify-end" : "justify-start"}`;
  bubble.innerHTML = `
    <div class="max-w-[85%] px-4 py-3 rounded-2xl text-sm font-medium ${
      isUser
        ? "bg-primary text-navy rounded-br-sm"
        : "bg-gray-100 dark:bg-white/10 text-navy dark:text-white rounded-bl-sm"
    }">${escapeHtml(text)}</div>`;
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}

function getAiResponse(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("assignment") || q.includes("submit")) {
    return "Check the Assignments page for due dates. Submit early so instructors have time to review your work.";
  }
  if (q.includes("streak") || q.includes("progress")) {
    return "Your streak grows when you learn each day. Complete lessons on your course pages and visit the dashboard to track weekly activity.";
  }
  if (q.includes("course") || q.includes("enroll")) {
    return "Browse Recommended courses on your dashboard, or open My Learning to continue courses you've already joined.";
  }
  if (q.includes("help") || q.includes("hello") || q.includes("hi")) {
    return "Hello! I'm your AI study companion. Ask about assignments, courses, streaks, or how to stay on track.";
  }
  return "That's a great question. Try breaking it into smaller steps, review your course curriculum, and use Resume Learning to jump back in quickly.";
}

function openAiTutor() {
  const modal = DOMRefs.aiTutorModal;
  const messages = DOMRefs.aiTutorMessages;
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  if (messages && messages.childElementCount === 0) {
    appendAiMessage(
      "tutor",
      `Hi ${currentUser?.fullname.split(" ")[0] || "there"}! I'm here to help with courses, assignments, and study tips. What would you like to work on?`
    );
  }
  DOMRefs.aiTutorInput?.focus();
}

function closeAiTutor() {
  const modal = DOMRefs.aiTutorModal;
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function exposeGlobals() {
  window.enrollCourse = enrollCourse;
  window.openAiTutor = openAiTutor;
  window.Toast = Toast;
}

function enrollCourse(courseId: string) {
  const user = authService.requireAuth();
  if (!user) return;

  const existing = courseService.getEnrollment(user.id, courseId);
  if (existing) {
    Toast.show("Already enrolled in this course", "error");
    return;
  }

  try {
    courseService.enrollStudent(user.id, courseId);
    studentLearningService.recordActivity(user.id);
    Toast.show("Successfully enrolled in course!", "success");
    if (currentUser) {
      renderHeroStats(currentUser);
      renderResumeLearning(currentUser);
      renderAssignmentsPreview(currentUser);
      renderNotifications(currentUser);
      renderMyLearning(currentUser);
      renderRecommendedCourses(currentUser);
      renderRecentActivity(currentUser);
    }
  } catch (error) {
    console.error("Enrollment error:", error);
    Toast.show("Failed to enroll", "error");
  }
}

document.addEventListener("DOMContentLoaded", init);
