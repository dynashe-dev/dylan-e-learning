import { authService } from "./services/AuthService.js";
import { courseService } from "./services/CourseService.js";
import { assignmentService } from "./services/AssignmentService.js";
import { Toast } from "./components/uiComponents.js";
import type { User, Course } from "./interfaces.js";

/**
 * Admin Dashboard Module v2.0
 * Refactored with improved modularity, TypeScript types, and new features
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

interface AdminUser extends User {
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
class AdminDashboardState {
  users: AdminUser[] = [];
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

  applyFilters(): AdminUser[] {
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

const state = new AdminDashboardState();

// ============================================================================
// Initialization
// ============================================================================
async function init() {
  const admin = authService.requireAdmin();
  if (!admin) {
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
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Users</h3>
          <div class="p-3 bg-primary/10 rounded-xl">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 6a3 3 0 11-6 0 3 3 0 016 0zM6 20h12v-2a9 9 0 00-18 0v2z"></path></svg>
          </div>
        </div>
        <p class="text-4xl font-black text-navy dark:text-white">${state.stats.totalUsers}</p>
        <p class="text-[10px] text-green-500 font-bold mt-2">+12% this month</p>
      </div>

      <div class="bg-white dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Revenue</h3>
          <div class="p-3 bg-secondary/10 rounded-xl">
            <svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
        </div>
        <p class="text-4xl font-black text-navy dark:text-white">$${(state.stats.totalRevenue / 1000).toFixed(1)}K</p>
        <p class="text-[10px] text-green-500 font-bold mt-2">+8.2% vs last month</p>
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
    </div>
  `;

  const statsContainer = document.querySelector("#usersPanel .grid");
  if (statsContainer) {
    statsContainer.innerHTML = statsHtml;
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
function renderUserRow(user: AdminUser) {
  const roleColor = user.role === "admin" 
    ? "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300"
    : "bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-300";

  const userStatus = "active"; // Mock status
  const userStatusColor = userStatus === "active" 
    ? "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300"
    : "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300";

  return `
    <tr class="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
      <td class="px-6 py-4 font-bold text-navy dark:text-white">${user.fullname}</td>
      <td class="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">${user.email}</td>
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
      <td class="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
        ${new Date().toLocaleDateString()}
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
