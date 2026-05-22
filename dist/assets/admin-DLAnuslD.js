import"./modern-n8TNMmYl.js";import{a as l,T as d}from"./uiComponents-D0iiPTzQ.js";import{c as k}from"./CourseService-1vOBWdtE.js";import"./AssignmentService-Btilzwry.js";const w=[{id:"navUsers",panelId:"usersPanel",active:!0,icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>',label:"Users"},{id:"navCourses",panelId:"coursesPanel",icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>',label:"Courses"},{id:"navEnrollments",panelId:"enrollmentsPanel",icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',label:"Enrollments"},{id:"navPayments",panelId:"paymentsPanel",icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',label:"Payments"},{id:"navAnalytics",panelId:"analyticsPanel",icon:'<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>',label:"Analytics"}];function L(s){const e=document.getElementById("sidebarNavList");e.innerHTML="",s.forEach(t=>{const a=document.createElement("button");a.id=t.id,a.type="button",a.className="w-full flex items-center space-x-4 px-4 py-3 rounded-2xl font-bold transition-all group admin-nav-link"+(t.active?" bg-primary text-navy font-black active":" text-gray-400 hover:bg-white/5 hover:text-white"),a.innerHTML=`${t.icon}<span class='sidebar-text'>${t.label}</span>`,a.dataset.panelId=t.panelId,e.appendChild(a)}),s.forEach(t=>{const a=document.getElementById(t.id);a&&a.addEventListener("click",()=>{document.querySelectorAll(".admin-panel").forEach(n=>{n.classList.add("hidden")}),document.querySelectorAll(".admin-nav-link").forEach(n=>{n.classList.remove("bg-primary","text-navy","font-black","active"),n.classList.add("text-gray-400","hover:bg-white/5","hover:text-white")});const o=document.getElementById(t.panelId);o&&o.classList.remove("hidden"),a.classList.add("bg-primary","text-navy","font-black","active"),a.classList.remove("text-gray-400","hover:bg-white/5","hover:text-white")})})}L(w);const g=[{id:1,name:"Sarah Anderson",email:"sarah.anderson@example.com",role:"student",status:"active",joined:"2024-01-15"},{id:2,name:"James Mitchell",email:"james.mitchell@example.com",role:"instructor",status:"active",joined:"2023-11-22"},{id:3,name:"Emma Davis",email:"emma.davis@example.com",role:"student",status:"active",joined:"2024-02-03"},{id:4,name:"Robert Wilson",email:"robert.wilson@example.com",role:"admin",status:"active",joined:"2023-08-10"},{id:5,name:"Lisa Chen",email:"lisa.chen@example.com",role:"student",status:"inactive",joined:"2024-01-20"},{id:6,name:"Michael Brown",email:"michael.brown@example.com",role:"instructor",status:"active",joined:"2023-12-05"},{id:7,name:"Jessica Garcia",email:"jessica.garcia@example.com",role:"student",status:"pending",joined:"2024-03-01"},{id:8,name:"David Martinez",email:"david.martinez@example.com",role:"student",status:"active",joined:"2024-02-14"}];function v(s){const e=document.getElementById("userTableBody");e.innerHTML="",s.forEach(t=>{const a=t.status==="active"?"bg-green-100 text-green-700":t.status==="inactive"?"bg-red-100 text-red-700":"bg-yellow-100 text-yellow-700",o=t.role==="admin"?"bg-purple-100 text-purple-700":t.role==="instructor"?"bg-blue-100 text-blue-700":"bg-gray-100 text-gray-700",n=document.createElement("tr");n.className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors",n.innerHTML=`
          <td class="px-6 py-4 font-bold text-navy dark:text-white">${t.name}</td>
          <td class="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">${t.email}</td>
          <td class="px-6 py-4">
            <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase ${o}">
              ${t.role}
            </span>
          </td>
          <td class="px-6 py-4">
            <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase ${a}">
              ${t.status}
            </span>
          </td>
          <td class="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">${new Date(t.joined).toLocaleDateString()}</td>
          <td class="px-6 py-4 text-right space-x-2">
            <button class="px-3 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors font-bold text-[10px]">Edit</button>
            <button class="px-3 py-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors font-bold text-[10px]">Delete</button>
          </td>
        `,e.appendChild(n)})}let c=[...g];v(c);const x=document.getElementById("userSearchInput"),b=document.getElementById("userRoleFilter"),y=document.getElementById("userStatusFilter");function p(){const s=x.value.toLowerCase(),e=b.value,t=y.value;c=g.filter(a=>{const o=a.name.toLowerCase().includes(s)||a.email.toLowerCase().includes(s),n=!e||a.role===e,f=!t||a.status===t;return o&&n&&f}),v(c)}x.addEventListener("input",p);b.addEventListener("change",p);y.addEventListener("change",p);const h=class h{static get navLinks(){return document.querySelectorAll(".admin-nav-link")}static get panels(){return document.querySelectorAll(".admin-panel")}static get darkModeToggle(){return this._getRef("darkModeToggle")}static get profileDropdownBtn(){return this._getRef("profileDropdownBtn")}static get profileDropdown(){return this._getRef("profileDropdown")}static get sidebarToggle(){return this._getRef("sidebarToggle")}static get sidebar(){return this._getRef("sidebar")}static get logoutBtn(){return document.getElementById("logoutBtn")}static get logoutBtnDropdown(){return document.getElementById("logoutBtnDropdown")}static get welcomeName(){return this._getRef("welcomeName")}static get userTableBody(){return this._getRef("userTableBody")}static get userSearchInput(){return this._getRef("userSearchInput")}static get userRoleFilter(){return this._getRef("userRoleFilter")}static get userStatusFilter(){return this._getRef("userStatusFilter")}static _getRef(e){if(!this.cache[e]){const t=document.getElementById(e);if(!t)return console.warn(`Element with id '${e}' not found, creating placeholder`),document.createElement("div");this.cache[e]=t}return this.cache[e]}};h.cache={};let r=h;class E{constructor(){this.users=[],this.stats={totalUsers:0,totalRevenue:0,activeCourses:0},this.currentFilter={searchQuery:"",roleFilter:"",statusFilter:""}}loadUsers(){this.users=l.getAllUsers().map(e=>({...e,enrollments:Math.floor(Math.random()*12)+1,revenue:Math.floor(Math.random()*5e3)+100}))}updateStats(){this.stats.totalUsers=this.users.length,this.stats.activeCourses=k.getCourses().length,this.stats.totalRevenue=this.users.reduce((e,t)=>e+(t.revenue||0),0)}applyFilters(){return this.users.filter(e=>{const t=e.fullname.toLowerCase().includes(this.currentFilter.searchQuery)||e.email.toLowerCase().includes(this.currentFilter.searchQuery),a=!this.currentFilter.roleFilter||e.role===this.currentFilter.roleFilter,o=!this.currentFilter.statusFilter||e.role===this.currentFilter.statusFilter;return t&&a&&o})}}const i=new E;async function m(){if(!l.requireAdmin()){window.location.href="/login.html";return}try{i.loadUsers(),i.updateStats(),S(),C(),M(),B(),F(),u(),I(),T()}catch(e){console.error("Dashboard initialization failed:",e),d.show("Failed to initialize dashboard","error")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",m):m();function S(){const s=l.requireAuth();s&&r.welcomeName&&(r.welcomeName.textContent=s.fullname)}function C(){r.navLinks.forEach(s=>{s.addEventListener("click",e=>{const t=e.currentTarget,a=t.getAttribute("data-panel-id");if(!a)return;r.navLinks.forEach(n=>{n.classList.remove("bg-primary","text-navy","font-black","active"),n.classList.add("text-gray-400","hover:bg-white/5","hover:text-white")}),t.classList.add("bg-primary","text-navy","font-black","active"),t.classList.remove("text-gray-400","hover:bg-white/5","hover:text-white"),r.panels.forEach(n=>{n.classList.add("hidden")});const o=document.getElementById(a);o&&o.classList.remove("hidden")})})}function M(){localStorage.getItem("darkMode")==="true"&&document.documentElement.classList.add("dark"),r.darkModeToggle.addEventListener("click",()=>{const e=document.documentElement.classList.toggle("dark");localStorage.setItem("darkMode",e.toString())}),r.profileDropdownBtn.addEventListener("click",e=>{e.stopPropagation(),r.profileDropdown.classList.toggle("hidden")}),document.addEventListener("click",()=>{r.profileDropdown.classList.add("hidden")}),r.profileDropdown.addEventListener("click",e=>{e.stopPropagation()})}function B(){r.sidebarToggle.addEventListener("click",()=>{r.sidebar.classList.toggle("-translate-x-full")}),document.addEventListener("click",s=>{window.innerWidth<1024&&!(r.sidebar.contains(s.target)||r.sidebarToggle.contains(s.target))&&!r.sidebar.classList.contains("-translate-x-full")&&r.sidebar.classList.add("-translate-x-full")})}function F(){const s=()=>{l.logout(),window.location.href="/login.html"};r.logoutBtn&&r.logoutBtn.addEventListener("click",s),r.logoutBtnDropdown&&r.logoutBtnDropdown.addEventListener("click",s)}function I(){const s=`
    <!-- Stats updated from state -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Users</h3>
          <div class="p-3 bg-primary/10 rounded-xl">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 6a3 3 0 11-6 0 3 3 0 016 0zM6 20h12v-2a9 9 0 00-18 0v2z"></path></svg>
          </div>
        </div>
        <p class="text-4xl font-black text-navy dark:text-white">${i.stats.totalUsers}</p>
        <p class="text-[10px] text-green-500 font-bold mt-2">+12% this month</p>
      </div>

      <div class="bg-white dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Revenue</h3>
          <div class="p-3 bg-secondary/10 rounded-xl">
            <svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
        </div>
        <p class="text-4xl font-black text-navy dark:text-white">$${(i.stats.totalRevenue/1e3).toFixed(1)}K</p>
        <p class="text-[10px] text-green-500 font-bold mt-2">+8.2% vs last month</p>
      </div>

      <div class="bg-white dark:bg-navy border border-gray-100 dark:border-white/5 rounded-[2rem] p-8 shadow-xl">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Courses</h3>
          <div class="p-3 bg-accent/10 rounded-xl">
            <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.246.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.246.477-4.5 1.253"></path></svg>
          </div>
        </div>
        <p class="text-4xl font-black text-navy dark:text-white">${i.stats.activeCourses}</p>
        <p class="text-[10px] text-blue-500 font-bold mt-2">5 starting this week</p>
      </div>
    </div>
  `,e=document.querySelector("#usersPanel .grid");e&&(e.innerHTML=s)}function u(){const s=i.applyFilters(),e=r.userTableBody;e.innerHTML=s.map(t=>D(t)).join("")}function D(s){const e=s.role==="admin"?"bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300":"bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-300";return`
    <tr class="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
      <td class="px-6 py-4 font-bold text-navy dark:text-white">${s.fullname}</td>
      <td class="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">${s.email}</td>
      <td class="px-6 py-4">
        <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase ${e}">
          ${s.role}
        </span>
      </td>
      <td class="px-6 py-4">
        <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300">
          active
        </span>
      </td>
      <td class="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
        ${new Date().toLocaleDateString()}
      </td>
      <td class="px-6 py-4 text-right space-x-2">
        <button data-user-id="${s.id}" class="edit-user-btn px-3 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors font-bold text-[10px]">Edit</button>
        <button data-user-id="${s.id}" class="delete-user-btn px-3 py-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors font-bold text-[10px]">Delete</button>
      </td>
    </tr>
  `}function T(){const s=()=>{i.currentFilter.searchQuery=r.userSearchInput.value.toLowerCase(),i.currentFilter.roleFilter=r.userRoleFilter.value,i.currentFilter.statusFilter=r.userStatusFilter.value,u()};r.userSearchInput.addEventListener("input",s),r.userRoleFilter.addEventListener("change",s),r.userStatusFilter.addEventListener("change",s),r.userTableBody.addEventListener("click",e=>{const t=e.target,a=t.dataset.userId;t.classList.contains("edit-user-btn")&&a?d.show(`Edit user: ${a}`,"success"):t.classList.contains("delete-user-btn")&&a&&confirm("Are you sure you want to delete this user?")&&(d.show("User deleted","success"),i.loadUsers(),u())})}
//# sourceMappingURL=admin-DLAnuslD.js.map
