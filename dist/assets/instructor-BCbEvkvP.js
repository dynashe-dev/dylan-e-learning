import"./modern-n8TNMmYl.js";import{a as d,T as c}from"./uiComponents-D0iiPTzQ.js";import{c as C}from"./CourseService-1vOBWdtE.js";import"./AssignmentService-Btilzwry.js";const M=[{id:"navDashboard",panelId:"dashboardPanel",active:!0,icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>',label:"Dashboard"},{id:"navMyCourses",panelId:"myCoursesPanel",icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.246.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.246.477-4.5 1.253"></path></svg>',label:"My Courses"},{id:"navCreateCourse",panelId:"createCoursePanel",icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>',label:"Create Course"},{id:"navStudents",panelId:"studentsPanel",icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>',label:"Students"},{id:"navAssignments",panelId:"assignmentsPanel",icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>',label:"Assignments"},{id:"navAnalytics",panelId:"analyticsPanel",icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>',label:"Analytics"},{id:"navAiTools",panelId:"aiToolsPanel",icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>',label:"AI Tools"},{id:"navMessages",panelId:"messagesPanel",icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>',label:"Messages"},{id:"navSettings",panelId:"settingsPanel",icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></path></svg>',label:"Settings"}];function L(s){const e=document.getElementById("sidebarNavList");e.innerHTML="",s.forEach(t=>{const a=document.createElement("button");a.id=t.id,a.type="button",a.className="w-full flex items-center space-x-4 px-4 py-3 rounded-2xl font-bold transition-all group admin-nav-link"+(t.active?" bg-primary text-navy font-black active":" text-gray-400 hover:bg-white/5 hover:text-white"),a.innerHTML=`${t.icon}<span class='sidebar-text'>${t.label}</span>`,a.dataset.panelId=t.panelId,e.appendChild(a)}),s.forEach(t=>{const a=document.getElementById(t.id);a&&a.addEventListener("click",()=>{document.querySelectorAll(".admin-panel").forEach(o=>{o.classList.add("hidden")}),document.querySelectorAll(".admin-nav-link").forEach(o=>{o.classList.remove("bg-primary","text-navy","font-black","active"),o.classList.add("text-gray-400","hover:bg-white/5","hover:text-white")});const n=document.getElementById(t.panelId);n&&n.classList.remove("hidden"),a.classList.add("bg-primary","text-navy","font-black","active"),a.classList.remove("text-gray-400","hover:bg-white/5","hover:text-white")})})}L(M);const p=[{id:1,name:"Sarah Anderson",email:"sarah.anderson@example.com",role:"student",status:"active",joined:"2024-01-15"},{id:2,name:"James Mitchell",email:"james.mitchell@example.com",role:"instructor",status:"active",joined:"2023-11-22"},{id:3,name:"Emma Davis",email:"emma.davis@example.com",role:"student",status:"active",joined:"2024-02-03"},{id:4,name:"Robert Wilson",email:"robert.wilson@example.com",role:"admin",status:"active",joined:"2023-08-10"},{id:5,name:"Lisa Chen",email:"lisa.chen@example.com",role:"student",status:"inactive",joined:"2024-01-20"},{id:6,name:"Michael Brown",email:"michael.brown@example.com",role:"instructor",status:"active",joined:"2023-12-05"},{id:7,name:"Jessica Garcia",email:"jessica.garcia@example.com",role:"student",status:"pending",joined:"2024-03-01"},{id:8,name:"David Martinez",email:"david.martinez@example.com",role:"student",status:"active",joined:"2024-02-14"}];function x(s){const e=document.getElementById("userTableBody");e.innerHTML="",s.forEach(t=>{const a=t.status==="active"?"bg-green-100 text-green-700":t.status==="inactive"?"bg-red-100 text-red-700":"bg-yellow-100 text-yellow-700",n=t.role==="admin"?"bg-purple-100 text-purple-700":t.role==="instructor"?"bg-blue-100 text-blue-700":"bg-gray-100 text-gray-700",o=document.createElement("tr");o.className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer user-row",o.dataset.userId=t.id,o.innerHTML=`
          <td class="px-6 py-4 font-bold text-navy dark:text-white">${t.name}</td>
          <td class="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">${t.email}</td>
          <td class="px-6 py-4">
            <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase ${n}">
              ${t.role}
            </span>
          </td>
          <td class="px-6 py-4">
            <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase ${a}">
              ${t.status}
            </span>
          </td>
          <td class="px-6 py-4 text-right space-x-2">
            <button onclick="openStudentModal(${t.id})" class="px-3 py-2 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-colors font-bold text-[10px]">View Details</button>
          </td>
        `,e.appendChild(o)})}let u=[...p];x(u);const b=document.getElementById("userSearchInput"),f=document.getElementById("userRoleFilter"),y=document.getElementById("userStatusFilter");function h(){const s=b.value.toLowerCase(),e=f.value,t=y.value;u=p.filter(a=>{const n=a.name.toLowerCase().includes(s)||a.email.toLowerCase().includes(s),o=!e||a.role===e,i=!t||a.status===t;return n&&o&&i}),x(u)}b.addEventListener("input",h);f.addEventListener("change",h);y.addEventListener("change",h);window.openStudentModal=function(s){const e=p.find(a=>a.id===s);if(!e)return;document.getElementById("modalStudentName").textContent=e.name,document.getElementById("modalStudentEmail").textContent=e.email,document.getElementById("modalStudentInitials").textContent=e.name.charAt(0).toUpperCase(),document.getElementById("modalStudentCourses").textContent=Math.floor(Math.random()*5)+1,document.getElementById("modalStudentCompletion").textContent=Math.floor(Math.random()*100)+"%";const t=document.getElementById("modalStudentActivity");t.innerHTML=`
        <div class="flex items-center space-x-3 text-sm">
          <div class="w-2 h-2 rounded-full bg-green-500"></div>
          <span class="text-gray-600 dark:text-gray-400">Completed quiz "Intro to Design"</span>
          <span class="text-xs text-gray-400 ml-auto">2h ago</span>
        </div>
      `,document.getElementById("studentDetailsModal").classList.remove("hidden")};document.getElementById("studentDetailsOverlay").addEventListener("click",()=>{document.getElementById("studentDetailsModal").classList.add("hidden")});const m=class m{static get navLinks(){return document.querySelectorAll(".admin-nav-link")}static get panels(){return document.querySelectorAll(".admin-panel")}static get darkModeToggle(){return this._getRef("darkModeToggle")}static get profileDropdownBtn(){return this._getRef("profileDropdownBtn")}static get profileDropdown(){return this._getRef("profileDropdown")}static get sidebarToggle(){return this._getRef("sidebarToggle")}static get sidebar(){return this._getRef("sidebar")}static get logoutBtn(){return document.getElementById("logoutBtn")}static get logoutBtnDropdown(){return document.getElementById("logoutBtnDropdown")}static get welcomeName(){return this._getRef("welcomeName")}static get userTableBody(){return this._getRef("userTableBody")}static get userSearchInput(){return this._getRef("userSearchInput")}static get userRoleFilter(){return this._getRef("userRoleFilter")}static get userStatusFilter(){return this._getRef("userStatusFilter")}static get myCoursesGrid(){return this._getRef("myCoursesGrid")}static get myCourseSearch(){return this._getRef("myCourseSearch")}static get myCourseStatusFilter(){return this._getRef("myCourseStatusFilter")}static get createCourseForm(){return this._getRef("createCourseForm")}static get courseTitle(){return this._getRef("courseTitle")}static get courseCategory(){return this._getRef("courseCategory")}static get courseDescription(){return this._getRef("courseDescription")}static get courseDuration(){return this._getRef("courseDuration")}static get coursePrice(){return this._getRef("coursePrice")}static get gradingModal(){return this._getRef("gradingModal")}static get gradingOverlay(){return this._getRef("gradingOverlay")}static get closeGradingModal(){return this._getRef("closeGradingModal")}static get gradingAssignmentTitle(){return this._getRef("gradingAssignmentTitle")}static get gradingStudentInfo(){return this._getRef("gradingStudentInfo")}static get gradingSubmissionContent(){return this._getRef("gradingSubmissionContent")}static get gradingScore(){return this._getRef("gradingScore")}static get gradingFeedback(){return this._getRef("gradingFeedback")}static get saveGradeBtn(){return this._getRef("saveGradeBtn")}static _getRef(e){if(!this.cache[e]){const t=document.getElementById(e);if(!t)return console.warn(`Element with id '${e}' not found, creating placeholder`),document.createElement("div");this.cache[e]=t}return this.cache[e]}};m.cache={};let r=m;class S{constructor(){this.users=[],this.stats={totalUsers:0,totalRevenue:0,activeCourses:0},this.currentFilter={searchQuery:"",roleFilter:"",statusFilter:""}}loadUsers(){this.users=d.getAllUsers().map(e=>({...e,enrollments:Math.floor(Math.random()*12)+1,revenue:Math.floor(Math.random()*5e3)+100}))}updateStats(){this.stats.totalUsers=this.users.length,this.stats.activeCourses=C.getCourses().length,this.stats.totalRevenue=this.users.reduce((e,t)=>e+(t.revenue||0),0)}applyFilters(){return this.users.filter(e=>{const t=e.fullname.toLowerCase().includes(this.currentFilter.searchQuery)||e.email.toLowerCase().includes(this.currentFilter.searchQuery),a=!this.currentFilter.roleFilter||e.role===this.currentFilter.roleFilter,n=!this.currentFilter.statusFilter||e.role===this.currentFilter.statusFilter;return t&&a&&n})}}const l=new S;async function v(){const s=d.requireAuth();if(!s||s.role!=="instructor"){window.location.href="/login.html";return}try{l.loadUsers(),l.updateStats(),B(),E(),I(),T(),$(),g(),R(),D(),F(),z(),A(),H(),_(),P(),G()}catch(e){console.error("Dashboard initialization failed:",e),c.show("Failed to initialize dashboard","error")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",v):v();function B(){const s=d.requireAuth();s&&r.welcomeName&&(r.welcomeName.textContent=s.fullname)}function E(){r.navLinks.forEach(s=>{s.addEventListener("click",e=>{const t=e.currentTarget,a=t.getAttribute("data-panel-id");if(!a)return;r.navLinks.forEach(o=>{o.classList.remove("bg-primary","text-navy","font-black","active"),o.classList.add("text-gray-400","hover:bg-white/5","hover:text-white")}),t.classList.add("bg-primary","text-navy","font-black","active"),t.classList.remove("text-gray-400","hover:bg-white/5","hover:text-white"),r.panels.forEach(o=>{o.classList.add("hidden")});const n=document.getElementById(a);n&&n.classList.remove("hidden")})})}function I(){localStorage.getItem("darkMode")==="true"&&document.documentElement.classList.add("dark"),r.darkModeToggle.addEventListener("click",()=>{const e=document.documentElement.classList.toggle("dark");localStorage.setItem("darkMode",e.toString())}),r.profileDropdownBtn.addEventListener("click",e=>{e.stopPropagation(),r.profileDropdown.classList.toggle("hidden")}),document.addEventListener("click",()=>{r.profileDropdown.classList.add("hidden")}),r.profileDropdown.addEventListener("click",e=>{e.stopPropagation()})}function T(){r.sidebarToggle.addEventListener("click",()=>{r.sidebar.classList.toggle("-translate-x-full")}),document.addEventListener("click",s=>{window.innerWidth<1024&&!(r.sidebar.contains(s.target)||r.sidebarToggle.contains(s.target))&&!r.sidebar.classList.contains("-translate-x-full")&&r.sidebar.classList.add("-translate-x-full")})}function $(){const s=()=>{d.logout(),window.location.href="/login.html"};r.logoutBtn&&r.logoutBtn.addEventListener("click",s),r.logoutBtnDropdown&&r.logoutBtnDropdown.addEventListener("click",s)}function R(){const s=`
    <!-- Stats updated from state -->
      <div class="bg-white dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Students</h3>
          <div class="p-3 bg-primary/10 rounded-xl">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 6a3 3 0 11-6 0 3 3 0 016 0zM6 20h12v-2a9 9 0 00-18 0v2z"></path></svg>
          </div>
        </div>
        <p class="text-4xl font-black text-navy dark:text-white">${l.stats.totalUsers}</p>
        <p class="text-[10px] text-green-500 font-bold mt-2">+12% this month</p>
      </div>

      <div class="bg-white dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Courses</h3>
          <div class="p-3 bg-accent/10 rounded-xl">
            <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.246.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.246.477-4.5 1.253"></path></svg>
          </div>
        </div>
        <p class="text-4xl font-black text-navy dark:text-white">${l.stats.activeCourses}</p>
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
  `,e=document.getElementById("dashboardStatsContainer");e&&(e.innerHTML=s)}function F(){const s=document.querySelectorAll(".ai-tool-btn"),e=document.getElementById("aiGenerateBtn"),t=document.getElementById("aiOutput");let a="outline";s.forEach(n=>{n.addEventListener("click",()=>{s.forEach(o=>o.classList.remove("active","border-primary")),n.classList.add("active","border-primary"),a=n.dataset.tool||"outline"})}),e&&t&&e.addEventListener("click",()=>{e.innerHTML='<svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg><span>Working...</span>',e.setAttribute("disabled","true"),setTimeout(()=>{e.innerHTML='<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg><span>Generate</span>',e.removeAttribute("disabled"),t.classList.remove("hidden");let n="";switch(a){case"outline":n="<strong>Course Outline:</strong><ul class='list-disc pl-4 mt-2'><li>Module 1: Introduction</li><li>Module 2: Core Concepts</li><li>Module 3: Advanced Topics</li></ul>";break;case"quiz":n="<strong>Generated Quiz:</strong><p class='mt-2'>1. What is the fundamental building block of the web?</p><p class='text-gray-400 text-xs text-green-500'>A) HTML (Correct)</p>";break;case"simplify":n="<strong>Simplified Content:</strong><p class='mt-2'>Instead of technical jargon, think of it like building a house. HTML is the structure, CSS is the aesthetics.</p>";break;case"grade":n="<strong>Auto Grade Result:</strong><p class='mt-2 text-green-500'>Grade: 95/100</p><p class='mt-1 text-sm'>Excellent use of semantic elements. Only minor spacing issues found.</p>";break}t.innerHTML=n},1500)})}function g(){const s=l.applyFilters(),e=r.userTableBody;e.innerHTML=s.map(t=>j(t)).join("")}function j(s){const e=s.role==="admin"?"bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300":"bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-300",t="active",a="bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",n="Advanced TypeScript",o=Math.floor(Math.random()*100)+"%";return`
    <tr class="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
      <td class="px-6 py-4 font-bold text-navy dark:text-white">${s.fullname}</td>
      <td class="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">${s.email}</td>
      <td class="px-6 py-4 text-sm font-bold text-navy dark:text-white">${n}</td>
      <td class="px-6 py-4">
        <div class="flex items-center space-x-2">
          <div class="w-16 bg-gray-200 dark:bg-white/10 rounded-full h-2">
            <div class="bg-primary h-2 rounded-full" style="width: ${o}"></div>
          </div>
          <span class="text-sm font-bold text-primary">${o}</span>
        </div>
      </td>
      <td class="px-6 py-4">
        <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase ${e}">
          ${s.role}
        </span>
      </td>
      <td class="px-6 py-4">
        <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase ${a}">
          ${t}
        </span>
      </td>
      <td class="px-6 py-4 text-right space-x-2">
        <button data-user-id="${s.id}" class="edit-user-btn px-3 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors font-bold text-[10px]">Edit</button>
        <button data-user-id="${s.id}" class="delete-user-btn px-3 py-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors font-bold text-[10px]">Delete</button>
      </td>
    </tr>
  `}function D(){const s=()=>{l.currentFilter.searchQuery=r.userSearchInput.value.toLowerCase(),l.currentFilter.roleFilter=r.userRoleFilter.value,l.currentFilter.statusFilter=r.userStatusFilter.value,g()};r.userSearchInput.addEventListener("input",s),r.userRoleFilter.addEventListener("change",s),r.userStatusFilter.addEventListener("change",s),r.userTableBody.addEventListener("click",e=>{const t=e.target,a=t.dataset.userId;t.classList.contains("edit-user-btn")&&a?c.show(`Edit user: ${a}`,"success"):t.classList.contains("delete-user-btn")&&a&&confirm("Are you sure you want to delete this user?")&&(c.show("User deleted","success"),l.loadUsers(),g())})}function z(){const s=document.getElementById("recentActivityList");if(!s)return;const e=[{text:"John Doe submitted Assignment 1",time:"10 mins ago",color:"bg-primary"},{text:"New course 'Advanced TS' published",time:"1 hour ago",color:"bg-green-500"},{text:"Jane Smith enrolled in 'Intro to Web'",time:"3 hours ago",color:"bg-accent"}];s.innerHTML=e.map(t=>`
    <div class="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors border border-transparent hover:border-gray-100 dark:hover:border-white/5">
      <div class="mt-1 w-2 h-2 rounded-full ${t.color} shadow-[0_0_8px_currentColor]"></div>
      <div class="flex-grow">
        <p class="text-sm font-bold text-navy dark:text-white">${t.text}</p>
        <p class="text-xs text-gray-400 mt-1">${t.time}</p>
      </div>
    </div>
  `).join("")}function A(){const s=document.getElementById("coursesGrid");if(!s)return;const e=[{title:"Advanced TypeScript",status:"Published",students:120,rating:4.8},{title:"Intro to CSS Modules",status:"Draft",students:0,rating:0},{title:"Frontend Performance",status:"Published",students:340,rating:4.9}];s.innerHTML=e.map(t=>`
    <div class="bg-gray-50 dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-6 shadow-sm hover:shadow-xl transition-all group">
      <div class="flex justify-between items-start mb-4">
        <span class="px-3 py-1 text-[10px] uppercase font-black tracking-widest rounded-full ${t.status==="Published"?"bg-green-100/50 text-green-700 dark:text-green-400":"bg-gray-200/50 text-gray-700 dark:text-gray-400"}">${t.status}</span>
        <button class="text-gray-400 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg></button>
      </div>
      <h3 class="text-lg font-black text-navy dark:text-white mb-2">${t.title}</h3>
      <div class="flex items-center space-x-4 mt-6">
        <div class="flex items-center space-x-1 text-sm font-bold text-gray-500">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          <span>${t.students}</span>
        </div>
        <div class="flex items-center space-x-1 text-sm font-bold text-orange-400">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
          <span>${t.rating?t.rating:"N/A"}</span>
        </div>
      </div>
    </div>
  `).join("")}function H(){const s=document.getElementById("assignmentsContainer");if(!s)return;const e=[{task:"Build a React App",student:"Alice Cooper",status:"Needs Grading",submission:"I have built a React application with components, state management, and routing. The app includes a user dashboard, product catalog, and shopping cart functionality.",id:"asgn1"},{task:"Design System Implementation",student:"Bob Bobson",status:"Graded",submission:"Implemented a comprehensive design system with consistent typography, color palette, and component library.",id:"asgn2"},{task:"Component Refactor",student:"Charlie Day",status:"Needs Grading",submission:"Refactored legacy jQuery components to modern React functional components with hooks.",id:"asgn3"}];s.innerHTML=e.map(t=>`
    <div class="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5">
      <div>
        <p class="font-bold text-navy dark:text-white">${t.task}</p>
        <p class="text-xs text-gray-500 font-medium">Submitted by: <span class="text-primary">${t.student}</span></p>
      </div>
      <div class="flex items-center space-x-4">
        <span class="px-3 py-1 text-[10px] uppercase font-black rounded-full ${t.status==="Needs Grading"?"bg-orange-100 text-orange-700":"bg-green-100 text-green-700"}">${t.status}</span>
        <button onclick="openGradingModal('${t.id}', '${t.task}', '${t.student}', '${t.submission.replace(/'/g,"\\'")}')" class="px-4 py-2 bg-white dark:bg-navy border border-gray-200 dark:border-white/10 rounded-xl text-xs font-bold hover:border-primary transition-colors">Review</button>
      </div>
    </div>
  `).join("")}function _(){const s=r.myCoursesGrid;if(!s)return;const e=[{title:"Advanced TypeScript",status:"Published",students:120,rating:4.8,instructor:"Dr. Sarah Johnson"},{title:"Intro to CSS Modules",status:"Draft",students:0,rating:0,instructor:"Dr. Sarah Johnson"},{title:"Frontend Performance",status:"Published",students:340,rating:4.9,instructor:"Dr. Sarah Johnson"}];s.innerHTML=e.map(t=>`
    <div class="bg-gray-50 dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-6 shadow-sm hover:shadow-xl transition-all group">
      <div class="flex justify-between items-start mb-4">
        <span class="px-3 py-1 text-[10px] uppercase font-black tracking-widest rounded-full ${t.status==="Published"?"bg-green-100/50 text-green-700 dark:text-green-400":"bg-gray-200/50 text-gray-700 dark:text-gray-400"}">${t.status}</span>
        <button class="text-gray-400 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg></button>
      </div>
      <h3 class="text-lg font-black text-navy dark:text-white mb-2">${t.title}</h3>
      <p class="text-sm text-gray-500 mb-4">by ${t.instructor}</p>
      <div class="flex items-center space-x-4 mt-6">
        <div class="flex items-center space-x-1 text-sm font-bold text-gray-500">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          <span>${t.students}</span>
        </div>
        <div class="flex items-center space-x-1 text-sm font-bold text-orange-400">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
          <span>${t.rating?t.rating:"N/A"}</span>
        </div>
      </div>
    </div>
  `).join("")}function P(){const s=document.getElementById("settingsDarkMode");s&&s.addEventListener("change",e=>{const t=e.target.checked;t?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark"),localStorage.setItem("darkMode",t.toString())})}function G(){const s=()=>{const e=r.myCourseSearch.value.toLowerCase(),t=r.myCourseStatusFilter.value,a=r.myCoursesGrid;if(!a)return;const o=[{title:"Advanced TypeScript",status:"Published",students:120,rating:4.8,instructor:"Dr. Sarah Johnson"},{title:"Intro to CSS Modules",status:"Draft",students:0,rating:0,instructor:"Dr. Sarah Johnson"},{title:"Frontend Performance",status:"Published",students:340,rating:4.9,instructor:"Dr. Sarah Johnson"}].filter(i=>{const k=i.title.toLowerCase().includes(e),w=!t||i.status===t;return k&&w});a.innerHTML=o.length>0?o.map(i=>`
      <div class="bg-gray-50 dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-6 shadow-sm hover:shadow-xl transition-all group">
        <div class="flex justify-between items-start mb-4">
          <span class="px-3 py-1 text-[10px] uppercase font-black tracking-widest rounded-full ${i.status==="Published"?"bg-green-100/50 text-green-700 dark:text-green-400":"bg-gray-200/50 text-gray-700 dark:text-gray-400"}">${i.status}</span>
          <button class="text-gray-400 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg></button>
        </div>
        <h3 class="text-lg font-black text-navy dark:text-white mb-2">${i.title}</h3>
        <p class="text-sm text-gray-500 mb-4">by ${i.instructor}</p>
        <div class="flex items-center space-x-4 mt-6">
          <div class="flex items-center space-x-1 text-sm font-bold text-gray-500">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            <span>${i.students}</span>
          </div>
          <div class="flex items-center space-x-1 text-sm font-bold text-orange-400">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
            <span>${i.rating?i.rating:"N/A"}</span>
          </div>
        </div>
      </div>
    `).join(""):'<p class="text-gray-400 font-bold text-center col-span-full py-8">No courses found</p>'};r.myCourseSearch.addEventListener("input",s),r.myCourseStatusFilter.addEventListener("change",s)}
//# sourceMappingURL=instructor-BCbEvkvP.js.map
