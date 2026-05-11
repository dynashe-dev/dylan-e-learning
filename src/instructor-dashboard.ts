import { authService } from "./services/AuthService.js";
import { courseService } from "./services/CourseService.js";
import { assignmentService } from "./services/AssignmentService.js";
import { Toast } from "./components/uiComponents.js";
import type { User, Course } from "./interfaces.js";

/**
 * Instructor Dashboard Module v2.0
 * Refactored with improved modularity, TypeScript types, and new features
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

interface InstructorUser extends User {
  enrollments?: number;
  revenue?: number;
}

interface DashboardStats {
  totalUsers: number;
  totalRevenue: number;
  activeCourses: number;
}

interface UserFilter {
  searchQuery: string;
  roleFilter: string;
  statusFilter: string;
}

// ============================================================================
// DOM References Manager
// ============================================================================
class DOMRefs {
  static cache: Partial<Record<string, HTMLElement>> = {};

  // Navigation & Layout
  static get navLinks(): NodeListOf<Element> {
    return document.querySelectorAll(".admin-nav-link");
  }
  static get panels(): NodeListOf<Element> {
    return document.querySelectorAll(".admin-panel");
  }
  static get darkModeToggle(): HTMLElement {
    return this._getRef("darkModeToggle");
  }
  static get profileDropdownBtn(): HTMLElement {
    return this._getRef("profileDropdownBtn");
  }
  static get profileDropdown(): HTMLElement {
    return this._getRef("profileDropdown");
  }
  static get sidebarToggle(): HTMLElement {
    return this._getRef("sidebarToggle");
  }
  static get sidebar(): HTMLElement {
    return this._getRef("sidebar");
  }
  static get logoutBtn(): HTMLElement | null {
    return document.getElementById("logoutBtn");
  }
  static get logoutBtnDropdown(): HTMLElement | null {
    return document.getElementById("logoutBtnDropdown");
  }
  static get welcomeName(): HTMLElement {
    return this._getRef("welcomeName");
  }

  // Users Panel Elements
  static get userTableBody(): HTMLElement {
    return this._getRef("userTableBody");
  }
  static get userSearchInput(): HTMLInputElement {
    return this._getRef("userSearchInput") as HTMLInputElement;
  }
  static get userRoleFilter(): HTMLSelectElement {
    return this._getRef("userRoleFilter") as HTMLSelectElement;
  }
  static get userStatusFilter(): HTMLSelectElement {
    return this._getRef("userStatusFilter") as HTMLSelectElement;
  }

  // My Courses Panel Elements
  static get myCoursesGrid(): HTMLElement {
    return this._getRef("myCoursesGrid");
  }
  static get myCourseSearch(): HTMLInputElement {
    return this._getRef("myCourseSearch") as HTMLInputElement;
  }
  static get myCourseStatusFilter(): HTMLSelectElement {
    return this._getRef("myCourseStatusFilter") as HTMLSelectElement;
  }

  // Create Course Panel Elements
  static get createCourseForm(): HTMLFormElement {
    return this._getRef("createCourseForm") as HTMLFormElement;
  }
  static get courseTitle(): HTMLInputElement {
    return this._getRef("courseTitle") as HTMLInputElement;
  }
  static get courseCategory(): HTMLSelectElement {
    return this._getRef("courseCategory") as HTMLSelectElement;
  }
  static get courseDescription(): HTMLTextAreaElement {
    return this._getRef("courseDescription") as HTMLTextAreaElement;
  }
  static get courseDuration(): HTMLInputElement {
    return this._getRef("courseDuration") as HTMLInputElement;
  }
  static get coursePrice(): HTMLInputElement {
    return this._getRef("coursePrice") as HTMLInputElement;
  }

  // Grading Modal Elements
  static get gradingModal(): HTMLElement {
    return this._getRef("gradingModal");
  }
  static get gradingOverlay(): HTMLElement {
    return this._getRef("gradingOverlay");
  }
  static get closeGradingModal(): HTMLElement {
    return this._getRef("closeGradingModal");
  }
  static get gradingAssignmentTitle(): HTMLElement {
    return this._getRef("gradingAssignmentTitle");
  }
  static get gradingStudentInfo(): HTMLElement {
    return this._getRef("gradingStudentInfo");
  }
  static get gradingSubmissionContent(): HTMLElement {
    return this._getRef("gradingSubmissionContent");
  }
  static get gradingScore(): HTMLInputElement {
    return this._getRef("gradingScore") as HTMLInputElement;
  }
  static get gradingFeedback(): HTMLTextAreaElement {
    return this._getRef("gradingFeedback") as HTMLTextAreaElement;
  }
  static get saveGradeBtn(): HTMLElement {
    return this._getRef("saveGradeBtn");
  }

  private static _getRef(id: string): HTMLElement {
    if (!this.cache[id]) {
      const el = document.getElementById(id);
      if (!el) {
        console.warn(`Element with id '${id}' not found, creating placeholder`);
        return document.createElement("div");
      }
      this.cache[id] = el;
    }
    return this.cache[id]!;
  }
}

// ============================================================================
// State Management
// ============================================================================
class InstructorDashboardState {
  users: InstructorUser[] = [];
  stats: DashboardStats = {
    totalUsers: 0,
    totalRevenue: 0,
    activeCourses: 0,
  };
  currentFilter: UserFilter = {
    searchQuery: "",
    roleFilter: "",
    statusFilter: "",
  };

  loadUsers() {
    this.users = authService.getAllUsers().map(user => ({
      ...user,
      enrollments: Math.floor(Math.random() * 12) + 1,
      revenue: Math.floor(Math.random() * 5000) + 100,
    }));
  }

  updateStats() {
    this.stats.totalUsers = this.users.length;
    this.stats.activeCourses = courseService.getCourses().length;
    this.stats.totalRevenue = this.users.reduce((sum, u) => sum + (u.revenue || 0), 0);
  }

  applyFilters(): InstructorUser[] {
    return this.users.filter(user => {
      const matchesSearch = 
        user.fullname.toLowerCase().includes(this.currentFilter.searchQuery) ||
        user.email.toLowerCase().includes(this.currentFilter.searchQuery);
      const matchesRole = !this.currentFilter.roleFilter || user.role === this.currentFilter.roleFilter;
      const matchesStatus = !this.currentFilter.statusFilter || user.role === this.currentFilter.statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }
}

const state = new InstructorDashboardState();

// ============================================================================
// Initialization
// ============================================================================
async function init() {
  const instructor = authService.requireAuth();
  if (!instructor || instructor.role !== "instructor") {
    window.location.href = "/login.html";
    return;
  }

  try {
    // Load data
    state.loadUsers();
    state.updateStats();

    // Setup UI
    setupHeader();
    setupNavigation();
    setupDarkMode();
    setupSidebar();
    setupLogout();

    // Render initial content
    renderUsersPanel();
    renderStatsCards();
    setupUserSearch();
    setupAITools();
    renderRecentActivity();
    renderCourses();
    renderAssignments();
    renderMyCourses();
    setupCreateCourse();
    setupSettings();
    setupMyCoursesSearch();
  } catch (error) {
    console.error("Dashboard initialization failed:", error);
    Toast.show("Failed to initialize dashboard", "error");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

// ============================================================================
// Header Setup
// ============================================================================
function setupHeader() {
  const user = authService.requireAuth();
  if (user && DOMRefs.welcomeName) {
    DOMRefs.welcomeName.textContent = user.fullname;
  }
}

// ============================================================================
// UI Setup Functions
// ============================================================================

/**
 * Setup navigation panel switching
 */
function setupNavigation() {
  DOMRefs.navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const btn = e.currentTarget as HTMLElement;
      const panelId = btn.getAttribute("data-panel-id");

      if (!panelId) return;

      // Update active states
      DOMRefs.navLinks.forEach(nav => {
        nav.classList.remove("bg-primary", "text-navy", "font-black", "active");
        nav.classList.add("text-gray-400", "hover:bg-white/5", "hover:text-white");
      });

      btn.classList.add("bg-primary", "text-navy", "font-black", "active");
      btn.classList.remove("text-gray-400", "hover:bg-white/5", "hover:text-white");

      // Show/hide panels
      DOMRefs.panels.forEach(panel => {
        panel.classList.add("hidden");
      });

      const activePanel = document.getElementById(panelId);
      if (activePanel) {
        activePanel.classList.remove("hidden");
      }
    });
  });
}

/**
 * Setup dark mode toggle
 */
function setupDarkMode() {
  const isDarkMode = localStorage.getItem("darkMode") === "true";
  if (isDarkMode) {
    document.documentElement.classList.add("dark");
  }

  DOMRefs.darkModeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("darkMode", isDark.toString());
  });

  // Setup profile dropdown
  DOMRefs.profileDropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    DOMRefs.profileDropdown.classList.toggle("hidden");
  });

  document.addEventListener("click", () => {
    DOMRefs.profileDropdown.classList.add("hidden");
  });

  DOMRefs.profileDropdown.addEventListener("click", (e) => {
    e.stopPropagation();
  });
}

/**
 * Setup sidebar toggle for mobile
 */
function setupSidebar() {
  DOMRefs.sidebarToggle.addEventListener("click", () => {
    DOMRefs.sidebar.classList.toggle("-translate-x-full");
  });

  // Close sidebar when clicking outside
  document.addEventListener("click", (e) => {
    if (window.innerWidth < 1024) {
      const isClickInside = DOMRefs.sidebar.contains(e.target as Node) || 
                           DOMRefs.sidebarToggle.contains(e.target as Node);
      if (!isClickInside && !DOMRefs.sidebar.classList.contains("-translate-x-full")) {
        DOMRefs.sidebar.classList.add("-translate-x-full");
      }
    }
  });
}

/**
 * Setup logout functionality
 */
function setupLogout() {
  const handleLogout = () => {
    authService.logout();
    window.location.href = "/login.html";
  };

  if (DOMRefs.logoutBtn) {
    DOMRefs.logoutBtn.addEventListener("click", handleLogout);
  }

  if (DOMRefs.logoutBtnDropdown) {
    DOMRefs.logoutBtnDropdown.addEventListener("click", handleLogout);
  }
}

// ============================================================================
// Stats Panel
// ============================================================================

/**
 * Render statistics cards
 */
function renderStatsCards() {
  const statsHtml = `
    <!-- Stats updated from state -->
      <div class="bg-white dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Students</h3>
          <div class="p-3 bg-primary/10 rounded-xl">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 6a3 3 0 11-6 0 3 3 0 016 0zM6 20h12v-2a9 9 0 00-18 0v2z"></path></svg>
          </div>
        </div>
        <p class="text-4xl font-black text-navy dark:text-white">${state.stats.totalUsers}</p>
        <p class="text-[10px] text-green-500 font-bold mt-2">+12% this month</p>
      </div>

      <div class="bg-white dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Courses</h3>
          <div class="p-3 bg-accent/10 rounded-xl">
            <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.246.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.246.477-4.5 1.253"></path></svg>
          </div>
        </div>
        <p class="text-4xl font-black text-navy dark:text-white">${state.stats.activeCourses}</p>
        <p class="text-[10px] text-blue-500 font-bold mt-2">5 starting this week</p>
      </div>

      <div class="bg-white dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Avg Completion</h3>
          <div class="p-3 bg-secondary/10 rounded-xl">
            <svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
        </div>
        <p class="text-4xl font-black text-navy dark:text-white">78%</p>
        <p class="text-[10px] text-green-500 font-bold mt-2">+5% vs last month</p>
      </div>
  `;

  const statsContainer = document.getElementById("dashboardStatsContainer");
  if (statsContainer) {
    statsContainer.innerHTML = statsHtml;
  }
}

// ============================================================================
// AI Tools Interactions
// ============================================================================

function setupAITools() {
  const toolBtns = document.querySelectorAll(".ai-tool-btn");
  const aiGenerateBtn = document.getElementById("aiGenerateBtn");
  const aiOutput = document.getElementById("aiOutput");
  let activeTool = "outline";

  toolBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      toolBtns.forEach(b => b.classList.remove("active", "border-primary"));
      btn.classList.add("active", "border-primary");
      activeTool = (btn as HTMLElement).dataset.tool || "outline";
    });
  });

  if (aiGenerateBtn && aiOutput) {
    aiGenerateBtn.addEventListener("click", () => {
      // Simulate loading state
      aiGenerateBtn.innerHTML = `<svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg><span>Working...</span>`;
      aiGenerateBtn.setAttribute("disabled", "true");
      
      setTimeout(() => {
        aiGenerateBtn.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg><span>Generate</span>`;
        aiGenerateBtn.removeAttribute("disabled");
        aiOutput.classList.remove("hidden");
        
        let responseHTML = "";
        switch(activeTool) {
          case "outline":
            responseHTML = "<strong>Course Outline:</strong><ul class='list-disc pl-4 mt-2'><li>Module 1: Introduction</li><li>Module 2: Core Concepts</li><li>Module 3: Advanced Topics</li></ul>";
            break;
          case "quiz":
            responseHTML = "<strong>Generated Quiz:</strong><p class='mt-2'>1. What is the fundamental building block of the web?</p><p class='text-gray-400 text-xs text-green-500'>A) HTML (Correct)</p>";
            break;
          case "simplify":
            responseHTML = "<strong>Simplified Content:</strong><p class='mt-2'>Instead of technical jargon, think of it like building a house. HTML is the structure, CSS is the aesthetics.</p>";
            break;
          case "grade":
            responseHTML = "<strong>Auto Grade Result:</strong><p class='mt-2 text-green-500'>Grade: 95/100</p><p class='mt-1 text-sm'>Excellent use of semantic elements. Only minor spacing issues found.</p>";
            break;
        }
        aiOutput.innerHTML = responseHTML;
      }, 1500);
    });
  }
}

// ============================================================================
// Users Panel
// ============================================================================

/**
 * Render users list with table
 */
function renderUsersPanel() {
  const filteredUsers = state.applyFilters();
  const tbody = DOMRefs.userTableBody;

  tbody.innerHTML = filteredUsers.map(user => renderUserRow(user)).join("");
}

/**
 * Render single user table row
 */
function renderUserRow(user: InstructorUser) {
  const roleColor = user.role === "admin" 
    ? "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300"
    : "bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-300";

  const userStatus = "active"; // Mock status
  const userStatusColor = userStatus === "active" 
    ? "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300"
    : "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300";

  const enrolledCourse = "Advanced TypeScript"; // Mock course
  const progress = Math.floor(Math.random() * 100) + "%";

  return `
    <tr class="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
      <td class="px-6 py-4 font-bold text-navy dark:text-white">${user.fullname}</td>
      <td class="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">${user.email}</td>
      <td class="px-6 py-4 text-sm font-bold text-navy dark:text-white">${enrolledCourse}</td>
      <td class="px-6 py-4">
        <div class="flex items-center space-x-2">
          <div class="w-16 bg-gray-200 dark:bg-white/10 rounded-full h-2">
            <div class="bg-primary h-2 rounded-full" style="width: ${progress}"></div>
          </div>
          <span class="text-sm font-bold text-primary">${progress}</span>
        </div>
      </td>
      <td class="px-6 py-4">
        <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase ${roleColor}">
          ${user.role}
        </span>
      </td>
      <td class="px-6 py-4">
        <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase ${userStatusColor}">
          ${userStatus}
        </span>
      </td>
      <td class="px-6 py-4 text-right space-x-2">
        <button data-user-id="${user.id}" class="edit-user-btn px-3 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors font-bold text-[10px]">Edit</button>
        <button data-user-id="${user.id}" class="delete-user-btn px-3 py-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors font-bold text-[10px]">Delete</button>
      </td>
    </tr>
  `;
}

/**
 * Setup user search and filters
 */
function setupUserSearch() {
  const updateUsersList = () => {
    state.currentFilter.searchQuery = DOMRefs.userSearchInput.value.toLowerCase();
    state.currentFilter.roleFilter = DOMRefs.userRoleFilter.value;
    state.currentFilter.statusFilter = DOMRefs.userStatusFilter.value;
    renderUsersPanel();
  };

  DOMRefs.userSearchInput.addEventListener("input", updateUsersList);
  DOMRefs.userRoleFilter.addEventListener("change", updateUsersList);
  DOMRefs.userStatusFilter.addEventListener("change", updateUsersList);

  // Setup user action buttons
  DOMRefs.userTableBody.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    const userId = target.dataset.userId;

    if (target.classList.contains("edit-user-btn") && userId) {
      Toast.show(`Edit user: ${userId}`, "success");
    } else if (target.classList.contains("delete-user-btn") && userId) {
      if (confirm("Are you sure you want to delete this user?")) {
        Toast.show("User deleted", "success");
        state.loadUsers();
        renderUsersPanel();
      }
    }
  });
}

// ============================================================================
// Extended UI Mock Renders
// ============================================================================

function renderRecentActivity() {
  const container = document.getElementById("recentActivityList");
  if (!container) return;
  const activities = [
    { text: "John Doe submitted Assignment 1", time: "10 mins ago", color: "bg-primary" },
    { text: "New course 'Advanced TS' published", time: "1 hour ago", color: "bg-green-500" },
    { text: "Jane Smith enrolled in 'Intro to Web'", time: "3 hours ago", color: "bg-accent" },
  ];
  container.innerHTML = activities.map(act => `
    <div class="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors border border-transparent hover:border-gray-100 dark:hover:border-white/5">
      <div class="mt-1 w-2 h-2 rounded-full ${act.color} shadow-[0_0_8px_currentColor]"></div>
      <div class="flex-grow">
        <p class="text-sm font-bold text-navy dark:text-white">${act.text}</p>
        <p class="text-xs text-gray-400 mt-1">${act.time}</p>
      </div>
    </div>
  `).join("");
}

function renderCourses() {
  const container = document.getElementById("coursesGrid");
  if (!container) return;
  const courses = [
    { title: "Advanced TypeScript", status: "Published", students: 120, rating: 4.8 },
    { title: "Intro to CSS Modules", status: "Draft", students: 0, rating: 0 },
    { title: "Frontend Performance", status: "Published", students: 340, rating: 4.9 }
  ];
  container.innerHTML = courses.map(course => `
    <div class="bg-gray-50 dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-6 shadow-sm hover:shadow-xl transition-all group">
      <div class="flex justify-between items-start mb-4">
        <span class="px-3 py-1 text-[10px] uppercase font-black tracking-widest rounded-full ${course.status === 'Published' ? 'bg-green-100/50 text-green-700 dark:text-green-400' : 'bg-gray-200/50 text-gray-700 dark:text-gray-400'}">${course.status}</span>
        <button class="text-gray-400 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg></button>
      </div>
      <h3 class="text-lg font-black text-navy dark:text-white mb-2">${course.title}</h3>
      <div class="flex items-center space-x-4 mt-6">
        <div class="flex items-center space-x-1 text-sm font-bold text-gray-500">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          <span>${course.students}</span>
        </div>
        <div class="flex items-center space-x-1 text-sm font-bold text-orange-400">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
          <span>${course.rating ? course.rating : 'N/A'}</span>
        </div>
      </div>
    </div>
  `).join("");
}

function renderAssignments() {
  const container = document.getElementById("assignmentsContainer");
  if (!container) return;
  const assig = [
    { task: "Build a React App", student: "Alice Cooper", status: "Needs Grading", submission: "I have built a React application with components, state management, and routing. The app includes a user dashboard, product catalog, and shopping cart functionality.", id: "asgn1" },
    { task: "Design System Implementation", student: "Bob Bobson", status: "Graded", submission: "Implemented a comprehensive design system with consistent typography, color palette, and component library.", id: "asgn2" },
    { task: "Component Refactor", student: "Charlie Day", status: "Needs Grading", submission: "Refactored legacy jQuery components to modern React functional components with hooks.", id: "asgn3" }
  ];
  container.innerHTML = assig.map(a => `
    <div class="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5">
      <div>
        <p class="font-bold text-navy dark:text-white">${a.task}</p>
        <p class="text-xs text-gray-500 font-medium">Submitted by: <span class="text-primary">${a.student}</span></p>
      </div>
      <div class="flex items-center space-x-4">
        <span class="px-3 py-1 text-[10px] uppercase font-black rounded-full ${a.status === 'Needs Grading' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}">${a.status}</span>
        <button onclick="openGradingModal('${a.id}', '${a.task}', '${a.student}', '${a.submission.replace(/'/g, "\\'")}')" class="px-4 py-2 bg-white dark:bg-navy border border-gray-200 dark:border-white/10 rounded-xl text-xs font-bold hover:border-primary transition-colors">Review</button>
      </div>
    </div>
  `).join("");
}

// ============================================================================
// My Courses Panel
// ============================================================================

function renderMyCourses() {
  const container = DOMRefs.myCoursesGrid;
  if (!container) return;
  const courses = [
    { title: "Advanced TypeScript", status: "Published", students: 120, rating: 4.8, instructor: "Dr. Sarah Johnson" },
    { title: "Intro to CSS Modules", status: "Draft", students: 0, rating: 0, instructor: "Dr. Sarah Johnson" },
    { title: "Frontend Performance", status: "Published", students: 340, rating: 4.9, instructor: "Dr. Sarah Johnson" }
  ];
  container.innerHTML = courses.map(course => `
    <div class="bg-gray-50 dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-6 shadow-sm hover:shadow-xl transition-all group">
      <div class="flex justify-between items-start mb-4">
        <span class="px-3 py-1 text-[10px] uppercase font-black tracking-widest rounded-full ${course.status === 'Published' ? 'bg-green-100/50 text-green-700 dark:text-green-400' : 'bg-gray-200/50 text-gray-700 dark:text-gray-400'}">${course.status}</span>
        <button class="text-gray-400 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg></button>
      </div>
      <h3 class="text-lg font-black text-navy dark:text-white mb-2">${course.title}</h3>
      <p class="text-sm text-gray-500 mb-4">by ${course.instructor}</p>
      <div class="flex items-center space-x-4 mt-6">
        <div class="flex items-center space-x-1 text-sm font-bold text-gray-500">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          <span>${course.students}</span>
        </div>
        <div class="flex items-center space-x-1 text-sm font-bold text-orange-400">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
          <span>${course.rating ? course.rating : 'N/A'}</span>
        </div>
      </div>
    </div>
  `).join("");
}

// ============================================================================
// Create Course Functions
// ============================================================================

function setupCreateCourse() {
  // Moved to HTML script
}

// ============================================================================
// Settings Functions
// ============================================================================

function setupSettings() {
  const darkModeToggle = document.getElementById("settingsDarkMode");
  if (darkModeToggle) {
    darkModeToggle.addEventListener("change", (e) => {
      const isDark = (e.target as HTMLInputElement).checked;
      if (isDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      localStorage.setItem("darkMode", isDark.toString());
    });
  }
}

// ============================================================================
// My Courses Search & Filter
// ============================================================================

function setupMyCoursesSearch() {
  const updateMyCoursesList = () => {
    const searchQuery = DOMRefs.myCourseSearch.value.toLowerCase();
    const statusFilter = DOMRefs.myCourseStatusFilter.value;
    
    const container = DOMRefs.myCoursesGrid;
    if (!container) return;
    
    const allCourses = [
      { title: "Advanced TypeScript", status: "Published", students: 120, rating: 4.8, instructor: "Dr. Sarah Johnson" },
      { title: "Intro to CSS Modules", status: "Draft", students: 0, rating: 0, instructor: "Dr. Sarah Johnson" },
      { title: "Frontend Performance", status: "Published", students: 340, rating: 4.9, instructor: "Dr. Sarah Johnson" }
    ];
    
    const filteredCourses = allCourses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchQuery);
      const matchesStatus = !statusFilter || course.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
    
    container.innerHTML = filteredCourses.length > 0 ? filteredCourses.map(course => `
      <div class="bg-gray-50 dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-6 shadow-sm hover:shadow-xl transition-all group">
        <div class="flex justify-between items-start mb-4">
          <span class="px-3 py-1 text-[10px] uppercase font-black tracking-widest rounded-full ${course.status === 'Published' ? 'bg-green-100/50 text-green-700 dark:text-green-400' : 'bg-gray-200/50 text-gray-700 dark:text-gray-400'}">${course.status}</span>
          <button class="text-gray-400 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg></button>
        </div>
        <h3 class="text-lg font-black text-navy dark:text-white mb-2">${course.title}</h3>
        <p class="text-sm text-gray-500 mb-4">by ${course.instructor}</p>
        <div class="flex items-center space-x-4 mt-6">
          <div class="flex items-center space-x-1 text-sm font-bold text-gray-500">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            <span>${course.students}</span>
          </div>
          <div class="flex items-center space-x-1 text-sm font-bold text-orange-400">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
            <span>${course.rating ? course.rating : 'N/A'}</span>
          </div>
        </div>
      </div>
    `).join("") : '<p class="text-gray-400 font-bold text-center col-span-full py-8">No courses found</p>';
  };

  DOMRefs.myCourseSearch.addEventListener("input", updateMyCoursesList);
  DOMRefs.myCourseStatusFilter.addEventListener("change", updateMyCoursesList);
}
