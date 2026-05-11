import { AUTH_ROUTES } from "./config/routes.js";
import { authService } from "./services/AuthService.js";
import { courseService } from "./services/CourseService.js";
import { assignmentService } from "./services/AssignmentService.js";
import { Toast } from "./components/uiComponents.js";
import type { Course, User } from "./interfaces.js";

/**
 * Student Dashboard Module
 * Handles course rendering, search, filtering, and activity tracking
 */

// --- UI References ---
class DOMRefs {
  static cache: Partial<Record<string, HTMLElement>> = {};

  static get welcomeName(): HTMLElement | undefined {
    return this._getRef("welcomeName");
  }
  static get courseSearch(): HTMLInputElement | undefined {
    return this._getRef("courseSearch") as HTMLInputElement | undefined;
  }
  static get myLearningList(): HTMLElement | undefined {
    return this._getRef("myLearningList");
  }
  static get recommendedList(): HTMLElement | undefined {
    return this._getRef("recommendedList");
  }
  static get activityList(): HTMLElement | undefined {
    return this._getRef("activityList");
  }
  static get dropdownUserName(): HTMLElement | undefined {
    return this._getRef("dropdownUserName");
  }
  static get dropdownUserEmail(): HTMLElement | undefined {
    return this._getRef("dropdownUserEmail");
  }
  static get headerProfileAvatar(): HTMLImageElement | undefined {
    return this._getRef("headerProfileAvatar") as HTMLImageElement | undefined;
  }
  static get darkModeToggle(): HTMLElement | undefined {
    return this._getRef("darkModeToggle");
  }
  static get profileDropdownBtn(): HTMLElement | undefined {
    return this._getRef("profileDropdownBtn");
  }
  static get profileDropdown(): HTMLElement | undefined {
    return this._getRef("profileDropdown");
  }
  static get logoutBtn(): HTMLElement | undefined {
    return this._getRef("logoutBtn");
  }
  static get logoutBtnDropdown(): HTMLElement | undefined {
    return this._getRef("logoutBtnDropdown");
  }

  private static _getRef(id: string): HTMLElement | undefined {
    if (!this.cache[id]) {
      const el = document.getElementById(id);
      if (el) this.cache[id] = el;
    }
    return this.cache[id];
  }
}

// --- Main Initialization ---
async function init() {
  const user = authService.requireAuth();
  if (!user || user.role !== "student") {
    window.location.href = AUTH_ROUTES.login;
    return;
  }

  try {
    // Set user attributes
    if (DOMRefs.welcomeName) {
      DOMRefs.welcomeName.textContent = user.fullname;
    }
    if (DOMRefs.dropdownUserName) {
      DOMRefs.dropdownUserName.textContent = user.fullname;
    }
    if (DOMRefs.dropdownUserEmail) {
      DOMRefs.dropdownUserEmail.textContent = user.email;
    }
    if (DOMRefs.headerProfileAvatar) {
      DOMRefs.headerProfileAvatar.src = user.avatar || `https://i.pravatar.cc/150?u=${user.id}`;
    }

    // Initialize data rendering
    await renderMyLearning();
    await renderRecommendedCourses();
    await renderRecentActivity();

    // Initialize interactions
    setupSearch();
    setupDropdowns();
    setupLogout();
  } catch (error) {
    console.error("Dashboard initialization error:", error);
    Toast.show("Failed to load dashboard", "error");
  }
}

// --- My Learning Courses (Enrolled courses with progress) ---
async function renderMyLearning() {
  const container = DOMRefs.myLearningList;
  if (!container) return;

  try {
    const enrollments: any[] = JSON.parse(
      localStorage.getItem("enrollments") || "[]"
    );
    const courses = courseService.getCourses();

    // Filter enrolled courses
    const enrolledCourses = courses.filter(c =>
      enrollments.find(e => e.courseId === c.id)
    );

    if (enrolledCourses.length === 0) {
      container.innerHTML = `
        <div class="col-span-full bg-white dark:bg-navy/40 border border-gray-100 dark:border-white/5 rounded-[2rem] p-12 text-center">
          <svg class="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18s-3.246.477-4.5 1.253"></path>
          </svg>
          <p class="text-gray-400 font-bold uppercase tracking-widest">No enrolled courses yet</p>
          <p class="text-sm text-gray-500 mt-2">Explore the recommended courses to get started!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = enrolledCourses
      .map(course => renderCourseCardWithProgress(course, enrollments))
      .join("");
  } catch (error) {
    console.error("Error rendering my learning:", error);
    container.textContent = "Error loading courses";
  }
}

function renderCourseCardWithProgress(course: Course, enrollments: any[]) {
  const enrollment = enrollments.find(e => e.courseId === course.id);
  const progress = enrollment?.progress || 45; // Default 45% if not set

  return `
    <div id="learning-${course.id}" class="group bg-white/60 dark:bg-navy/30 border border-gray-100 dark:border-white/10 rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/20 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 flex flex-col relative">
      <div class="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div class="relative h-48 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
        <img src="${course.thumbnail}?auto=format&fit=crop&q=80&w=800" alt="${course.title}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700"/>
        <div class="absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/20 to-transparent"></div>
        <div class="absolute top-4 right-4 px-3 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-xs font-black text-white uppercase border border-white/30 shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-filter">
          ${progress}%
        </div>
      </div>
      <div class="p-6 flex-grow flex flex-col space-y-4 relative z-10">
        <div>
          <h3 class="text-xl font-black text-navy dark:text-white line-clamp-2 group-hover:text-primary transition-colors">${course.title}</h3>
          <p class="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-widest flex items-center gap-1">
             <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
             ${course.instructor}
          </p>
        </div>
        
        <!-- Progress Bar -->
        <div class="space-y-2">
          <div class="flex justify-between items-center text-xs">
            <span class="font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Progress</span>
            <span class="font-black text-primary drop-shadow-md">${progress}%</span>
          </div>
          <div class="h-2.5 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden border border-white/10 p-[1px] relative">
            <div class="absolute inset-0 bg-white/20 rounded-full"></div>
            <div class="h-full bg-gradient-to-r from-primary via-accent to-secondary rounded-full shadow-[0_0_15px_rgba(139,92,246,0.6)] transition-all duration-1000 relative" style="width: ${progress}%">
               <div class="absolute inset-0 bg-white/30 w-1/2 -skew-x-12 translate-x-[-150%] animate-[shimmer_2s_infinite]"></div>
            </div>
          </div>
        </div>

        <!-- Meta Info -->
        <div class="grid grid-cols-2 gap-4 py-4 border-t border-gray-100 dark:border-white/5 mt-auto">
          <div class="bg-primary/5 rounded-xl p-3 border border-primary/10">
            <p class="text-[9px] font-black text-primary uppercase tracking-widest whitespace-nowrap">Duration</p>
            <p class="font-black text-navy dark:text-white text-sm mt-0.5">${course.duration}</p>
          </div>
          <div class="bg-secondary/5 rounded-xl p-3 border border-secondary/10">
            <p class="text-[9px] font-black text-secondary uppercase tracking-widest whitespace-nowrap">Category</p>
            <p class="font-black text-navy dark:text-white text-sm mt-0.5 truncate">${course.category}</p>
          </div>
        </div>

        <a href="course-detail.html?id=${course.id}" class="w-full py-4 bg-gradient-to-r from-navy to-navy-light dark:from-primary dark:to-accent text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-2xl hover:scale-[1.02] hover:shadow-[0_10px_20px_rgba(59,130,246,0.3)] transition-all flex items-center justify-center gap-2 group/btn">
          Continue Learning
          <svg class="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </a>
      </div>
    </div>
  `;
}

// --- Recommended Courses ---
async function renderRecommendedCourses() {
  const container = DOMRefs.recommendedList;
  if (!container) return;

  try {
    const courses = courseService.getCourses();
    const enrollments: any[] = JSON.parse(
      localStorage.getItem("enrollments") || "[]"
    );

    // Show courses not yet enrolled
    const recommended = courses
      .filter(c => !enrollments.find(e => e.courseId === c.id))
      .slice(0, 3);

    if (recommended.length === 0) {
      container.innerHTML = `
        <div class="col-span-full text-center py-12">
          <p class="text-gray-400 font-bold">All courses are added to your learning!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = recommended
      .map(course => renderRecommendedCard(course))
      .join("");
  } catch (error) {
    console.error("Error rendering recommended courses:", error);
  }
}

function renderRecommendedCard(course: Course) {
  return `
    <div id="recommended-${course.id}" class="group bg-white/60 dark:bg-navy/30 border border-gray-100 dark:border-white/10 rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-secondary/20 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 flex flex-col relative">
      <div class="relative h-48 overflow-hidden">
        <img src="${course.thumbnail}?auto=format&fit=crop&q=80&w=800" alt="${course.title}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700"/>
        <div class="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent"></div>
        <div class="absolute top-4 left-4 flex items-center space-x-2">
          <span class="px-3 py-1.5 bg-gradient-to-r from-primary to-accent text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg border border-white/20 backdrop-blur-md">Recommended</span>
        </div>
      </div>
      <div class="p-6 flex-grow flex flex-col relative z-10">
        <h3 class="text-xl font-black text-navy dark:text-white line-clamp-2 mb-2 group-hover:text-primary transition-colors">${course.title}</h3>
        <p class="text-gray-500 dark:text-gray-400 text-sm font-medium line-clamp-2 mb-6 flex-grow leading-relaxed">${course.description}</p>
        
        <div class="border-t border-gray-100 dark:border-white/10 pt-4 space-y-4">
          <div class="flex justify-between items-center text-xs">
            <span class="font-bold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/5 py-1 px-3 rounded-lg">${course.category}</span>
            <span class="font-black text-primary flex items-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              ${course.duration}
            </span>
          </div>
          <button onclick="enrollCourse('${course.id}')" class="w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-2xl hover:scale-[1.02] hover:shadow-[0_10px_20px_rgba(139,92,246,0.3)] transition-all flex items-center justify-center gap-2 group/btn">
            Enroll Now
            <svg class="w-4 h-4 group-hover/btn:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

// --- Recent Activity Timeline ---
async function renderRecentActivity() {
  const container = DOMRefs.activityList;
  if (!container) return;

  try {
    const activities = getRecentActivity();

    if (activities.length === 0) {
      container.innerHTML = `
        <div class="text-center py-12">
          <p class="text-gray-400 font-bold">No activity yet. Start learning!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = activities
      .map((activity, idx) => renderActivityItem(activity, idx === 0))
      .join("");
  } catch (error) {
    console.error("Error rendering activity:", error);
  }
}

function getRecentActivity() {
  const enrollments: any[] = JSON.parse(
    localStorage.getItem("enrollments") || "[]"
  );
  const submissions: any[] = JSON.parse(
    localStorage.getItem("submissions") || "[]"
  );

  const activities: any[] = [];

  // Add enrollment activities
  enrollments.slice(0, 5).forEach(e => {
    activities.push({
      type: "enrollment",
      courseId: e.courseId,
      date: e.enrolledAt || new Date().toISOString(),
      icon: "📚"
    });
  });

  // Add submission activities
  submissions.slice(0, 3).forEach(s => {
    activities.push({
      type: "submission",
      assignmentId: s.assignmentId,
      date: s.submittedAt || new Date().toISOString(),
      icon: "✅"
    });
  });

  // Sort by date (newest first)
  activities.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return activities.slice(0, 5);
}

function renderActivityItem(activity: any, isLatest: boolean) {
  const date = new Date(activity.date);
  const timeAgo = getTimeAgo(date);

  if (activity.type === "enrollment") {
    const course = courseService.getCourses().find(c => c.id === activity.courseId);
    return `
      <div class="flex gap-6 pb-8 relative group">
        <div class="flex flex-col items-center">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-xl font-black border border-primary/30 shadow-[0_0_15px_rgba(59,130,246,0.2)] group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300 relative z-10 backdrop-blur-md">
            ${activity.icon}
          </div>
          ${isLatest ? '<div class="w-0.5 h-full bg-gradient-to-b from-primary via-primary/50 to-transparent mt-2 absolute top-12 left-6"></div>' : '<div class="w-0.5 h-full bg-gray-200 dark:bg-white/10 mt-2 absolute top-12 left-6"></div>'}
        </div>
        <div class="flex-grow pt-1">
          <div class="bg-white/80 dark:bg-navy/30 border border-gray-100 dark:border-white/10 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 backdrop-blur-sm group-hover:-translate-y-1 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors"></div>
            <p class="font-black text-navy dark:text-white text-base relative z-10">Enrolled in <span class="text-primary bg-primary/10 px-2 py-0.5 rounded-lg inline-block mt-1 sm:mt-0">${course?.title || "Course"}</span></p>
            <p class="text-[11px] font-bold text-gray-400 mt-2 flex items-center gap-1.5 uppercase tracking-widest relative z-10">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              ${timeAgo}
            </p>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="flex gap-6 pb-8 group relative">
        <div class="flex flex-col items-center">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-success/20 to-success/5 flex items-center justify-center text-xl font-black border border-success/30 shadow-[0_0_15px_rgba(16,185,129,0.2)] group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all duration-300 relative z-10 backdrop-blur-md">
            ${activity.icon}
          </div>
        </div>
        <div class="flex-grow pt-1">
          <div class="bg-white/80 dark:bg-navy/30 border border-gray-100 dark:border-white/10 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 backdrop-blur-sm group-hover:-translate-y-1 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-32 h-32 bg-success/5 rounded-full blur-2xl group-hover:bg-success/20 transition-colors"></div>
            <p class="font-black text-navy dark:text-white text-base relative z-10">Assignment <span class="text-success">submitted</span> successfully</p>
            <p class="text-[11px] font-bold text-gray-400 mt-2 flex items-center gap-1.5 uppercase tracking-widest relative z-10">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              ${timeAgo}
            </p>
          </div>
        </div>
      </div>
  `;
}

function getTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

// --- Course Search & Filtering ---
function setupSearch() {
  const searchInput = DOMRefs.courseSearch;
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const query = (e.target as HTMLInputElement).value.toLowerCase();
    filterCourseCards(query);
  });
}

function filterCourseCards(query: string) {
  const cards = document.querySelectorAll('[id^="learning-"], [id^="recommended-"]');
  cards.forEach(card => {
    const text = card.textContent?.toLowerCase() || "";
    const isVisible = text.includes(query) || query === "";
    (card as HTMLElement).style.display = isVisible ? "flex" : "none";
  });
}

// --- User Interactions ---
function setupDropdowns() {
  const profileBtn = DOMRefs.profileDropdownBtn;
  const profileDropdown = DOMRefs.profileDropdown;

  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      profileDropdown.classList.toggle("hidden");
    });

    document.addEventListener("click", () => {
      profileDropdown.classList.add("hidden");
    });
  }
}

function setupLogout() {
  const logoutBtn = DOMRefs.logoutBtn;
  const logoutBtnDropdown = DOMRefs.logoutBtnDropdown;

  const handleLogout = () => {
    authService.logout();
    window.location.href = AUTH_ROUTES.login;
  };

  if (logoutBtn) logoutBtn.addEventListener("click", handleLogout);
  if (logoutBtnDropdown) logoutBtnDropdown.addEventListener("click", handleLogout);
}

// --- Global function for enrollment ---
(window as any).enrollCourse = function(courseId: string) {
  try {
    const enrollments = JSON.parse(localStorage.getItem("enrollments") || "[]");
    const user = authService.requireAuth();

    if (!enrollments.find((e: any) => e.courseId === courseId && e.userId === user?.id)) {
      enrollments.push({
        userId: user?.id,
        courseId,
        enrolledAt: new Date().toISOString(),
        progress: 0
      });
      localStorage.setItem("enrollments", JSON.stringify(enrollments));
      Toast.show("Successfully enrolled in course!", "success");
      renderMyLearning();
      renderRecommendedCourses();
    } else {
      Toast.show("Already enrolled in this course", "error");
    }
  } catch (error) {
    console.error("Enrollment error:", error);
    Toast.show("Failed to enroll", "error");
  }
};

// --- Initialize on DOM Ready ---
document.addEventListener("DOMContentLoaded", init);
