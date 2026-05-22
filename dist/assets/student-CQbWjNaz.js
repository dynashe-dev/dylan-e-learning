import"./modern-n8TNMmYl.js";import{a as L,A as T,T as v,s as P}from"./uiComponents-D0iiPTzQ.js";import{c}from"./CourseService-1vOBWdtE.js";import{a as p}from"./AssignmentService-Btilzwry.js";import{s as x}from"./StudentLearningService-Cp1TK6zU.js";const $=class ${static get welcomeName(){return this._getRef("welcomeName")}static get heroGreeting(){return this._getRef("heroGreeting")}static get heroSubtext(){return this._getRef("heroSubtext")}static get overallProgress(){return this._getRef("overallProgress")}static get overallProgressBar(){return this._getRef("overallProgressBar")}static get statCourses(){return this._getRef("statCourses")}static get statAssignments(){return this._getRef("statAssignments")}static get streakCount(){return this._getRef("streakCount")}static get streakLongest(){return this._getRef("streakLongest")}static get weeklyProgress(){return this._getRef("weeklyProgress")}static get resumeLearningSection(){return this._getRef("resumeLearningSection")}static get assignmentsPreview(){return this._getRef("assignmentsPreview")}static get notificationsList(){return this._getRef("notificationsList")}static get notificationBadge(){return this._getRef("notificationBadge")}static get courseSearch(){return this._getRef("courseSearch")}static get myLearningList(){return this._getRef("myLearningList")}static get recommendedList(){return this._getRef("recommendedList")}static get activityList(){return this._getRef("activityList")}static get dropdownUserName(){return this._getRef("dropdownUserName")}static get dropdownUserEmail(){return this._getRef("dropdownUserEmail")}static get headerProfileAvatar(){return this._getRef("headerProfileAvatar")}static get profileDropdownBtn(){return this._getRef("profileDropdownBtn")}static get profileDropdown(){return this._getRef("profileDropdown")}static get logoutBtn(){return this._getRef("logoutBtn")}static get logoutBtnDropdown(){return this._getRef("logoutBtnDropdown")}static get aiTutorModal(){return this._getRef("aiTutorModal")}static get aiTutorMessages(){return this._getRef("aiTutorMessages")}static get aiTutorInput(){return this._getRef("aiTutorInput")}static _getRef(t){if(!this.cache[t]){const r=document.getElementById(t);r&&(this.cache[t]=r)}return this.cache[t]}};$.cache={};let i=$,g=null;async function _(){const e=L.requireAuth();if(!e||e.role!=="student"){window.location.href=T.login;return}g=e,j(e.id);const t=x.recordActivity(e.id);try{H(e),A(e),U(t),I(e),S(e),E(e),await D(e),await R(e),await M(e),O(),Q(),V(),X(),K(),ee()}catch(r){console.error("Dashboard initialization error:",r),v.show("Failed to load dashboard","error")}}function j(e){try{const t=JSON.parse(localStorage.getItem("enrollments")||"[]");for(const r of t){if(r.userId&&r.userId!==e)continue;if(!c.getEnrollment(e,r.courseId)){const s=c.enrollStudent(e,r.courseId);r.progress&&r.progress>0&&P.updateEnrollment(s.id,{progress:r.progress})}}}catch{}}function H(e){const t=e.fullname.split(" ")[0]||e.fullname;i.welcomeName&&(i.welcomeName.textContent=e.fullname),i.heroGreeting&&(i.heroGreeting.textContent=`Welcome back, ${t}`),i.dropdownUserName&&(i.dropdownUserName.textContent=e.fullname),i.dropdownUserEmail&&(i.dropdownUserEmail.textContent=e.email),i.headerProfileAvatar&&(i.headerProfileAvatar.src=e.avatar||`https://i.pravatar.cc/150?u=${e.id}`)}function h(e){return c.getUserEnrollments(e)}function N(e){const t=h(e),r=c.getCourses(),o=r.filter(u=>t.some(b=>b.courseId===u.id)),s=t.length>0?Math.round(t.reduce((u,b)=>u+b.progress,0)/t.length):0,n=new Set(t.map(u=>u.courseId)),a=p.getAssignments().filter(u=>n.has(u.courseId)),m=p.getSubmissionsForUser(e),f=new Set(m.map(u=>u.assignmentId)),d=a.filter(u=>f.has(u.id)).length;return{enrollments:t,enrolledCourses:o,overallProgress:s,coursesCompleted:t.filter(u=>u.status==="completed"||u.progress===100).length,totalEnrolled:t.length,totalCourses:r.length,completedAssignments:d,totalAssignments:a.length}}function A(e){const t=N(e.id);if(i.heroSubtext&&(i.heroSubtext.textContent=t.totalEnrolled>0?`You're ${t.overallProgress}% through your active courses. Pick up where you left off.`:"Explore recommended courses below and start your learning journey today."),i.overallProgress&&(i.overallProgress.textContent=`${t.overallProgress}%`),i.overallProgressBar&&(i.overallProgressBar.style.width=`${t.overallProgress}%`),i.statCourses&&(i.statCourses.textContent=`${t.totalEnrolled}/${t.totalCourses}`),i.statAssignments){const r=t.totalAssignments||0;i.statAssignments.textContent=`${t.completedAssignments}/${r}`}}function U(e){if(i.streakCount&&(i.streakCount.textContent=String(e.currentStreak)),i.streakLongest&&(i.streakLongest.textContent=`Best: ${e.longestStreak} days`),i.weeklyProgress){const t=["M","T","W","T","F","S","S"];i.weeklyProgress.innerHTML=e.weeklyActivity.map((r,o)=>`
        <div class="flex flex-col items-center gap-2">
          <div class="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black transition-all ${r?"bg-gradient-to-br from-secondary to-primary text-white shadow-lg shadow-primary/30":"bg-gray-100 dark:bg-white/5 text-gray-400"}">${t[o]}</div>
        </div>`).join("")}}function q(e){const t=x.getProfile(e),r=s=>{const n=c.getCourseById(s),a=c.getEnrollment(e,s);if(!n||!a||a.progress>=100)return null;const m=t.lastLessonId&&t.lastCourseId===s?n.modules?.flatMap(f=>f.lessons).find(f=>f.id===t.lastLessonId)??x.findNextLesson(n,a):x.findNextLesson(n,a);return m?{course:n,enrollment:a,lessonTitle:t.lastLessonTitle||m.title}:null};if(t.lastCourseId){const s=r(t.lastCourseId);if(s)return s}const o=h(e).filter(s=>s.progress<100).sort((s,n)=>n.progress-s.progress);for(const s of o){const n=r(s.courseId);if(n)return n}return null}function I(e){const t=i.resumeLearningSection;if(!t)return;const r=q(e.id);if(!r){t.classList.add("hidden");return}t.classList.remove("hidden");const{course:o,enrollment:s,lessonTitle:n}=r;t.innerHTML=`
    <div class="relative rounded-[2.5rem] overflow-hidden border border-primary/20 bg-gradient-to-r from-navy via-navy-light to-accent p-8 md:p-10 text-white shadow-2xl">
      <div class="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]"></div>
      <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div class="space-y-4 max-w-xl">
          <span class="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20">
            <span class="h-2 w-2 rounded-full bg-secondary animate-pulse"></span>
            Resume Learning
          </span>
          <h3 class="text-2xl md:text-3xl font-black leading-tight">${l(o.title)}</h3>
          <p class="text-gray-300 font-medium">Continue with <span class="text-primary font-bold">${l(n)}</span></p>
          <div class="flex items-center gap-4 pt-2">
            <div class="flex-grow max-w-xs">
              <div class="h-2 bg-white/10 rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all" style="width: ${s.progress}%"></div>
              </div>
            </div>
            <span class="text-sm font-black text-primary">${s.progress}%</span>
          </div>
        </div>
        <a href="course-detail.html?id=${o.id}" class="shrink-0 px-10 py-5 bg-primary text-navy font-black text-sm uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl shadow-primary/30 flex items-center gap-3">
          Continue
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </a>
      </div>
    </div>
  `}function S(e){const t=i.assignmentsPreview;if(!t)return;const r=new Set(h(e.id).map(a=>a.courseId)),o=p.getSubmissionsForUser(e.id),s=new Set(o.map(a=>a.assignmentId)),n=p.getAssignments().filter(a=>r.has(a.courseId)&&!s.has(a.id)).sort((a,m)=>new Date(a.dueDate).getTime()-new Date(m.dueDate).getTime()).slice(0,4);if(n.length===0){t.innerHTML=`
      <div class="col-span-full rounded-[2rem] border border-dashed border-gray-200 dark:border-white/10 p-10 text-center">
        <p class="text-gray-400 font-bold uppercase tracking-widest text-xs">All caught up</p>
        <p class="text-sm text-gray-500 mt-2">No pending assignments right now.</p>
        <a href="assignments.html" class="inline-block mt-4 text-primary font-bold text-sm hover:underline">View all assignments</a>
      </div>`;return}t.innerHTML=n.map(a=>F(a,c.getCourseById(a.courseId)?.title)).join("")}function F(e,t){const r=new Date(e.dueDate),o=Math.ceil((r.getTime()-Date.now())/864e5),s=o<=2?"text-error bg-error/10 border-error/20":o<=7?"text-warning bg-warning/10 border-warning/20":"text-primary bg-primary/10 border-primary/20";return`
    <a href="assignments.html" class="group block bg-white/70 dark:bg-navy/30 border border-gray-100 dark:border-white/10 rounded-[2rem] p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div class="flex items-start justify-between gap-4 mb-4">
        <div class="min-w-0">
          <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest truncate">${l(t||"Course")}</p>
          <h4 class="text-lg font-black text-navy dark:text-white mt-1 group-hover:text-primary transition-colors line-clamp-2">${l(e.title)}</h4>
        </div>
        <span class="shrink-0 px-3 py-1 rounded-full text-[10px] font-black uppercase border ${s}">
          ${o<=0?"Due":`${o}d`}
        </span>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">${l(e.description)}</p>
      <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Due ${r.toLocaleDateString()}</p>
    </a>`}function G(e){const t=[],r=new Set(h(e.id).map(n=>n.courseId)),o=p.getSubmissionsForUser(e.id),s=new Set(o.map(n=>n.assignmentId));return p.getAssignments().filter(n=>r.has(n.courseId)&&!s.has(n.id)).slice(0,3).forEach(n=>{const a=c.getCourseById(n.courseId);t.push({id:`asgn-${n.id}`,title:`New assignment: ${n.title}`,subtitle:a?.title||"Your course",time:y(new Date(n.dueDate)),href:"assignments.html",unread:!0})}),o.filter(n=>n.status==="graded").sort((n,a)=>new Date(a.submittedAt).getTime()-new Date(n.submittedAt).getTime()).slice(0,2).forEach(n=>{const a=p.getAssignmentById(n.assignmentId);t.push({id:`grade-${n.id}`,title:`Graded: ${a?.title||"Assignment"}`,subtitle:n.gradeLabel?`Grade ${n.gradeLabel}`:"Feedback available",time:y(new Date(n.submittedAt)),href:"assignments.html",unread:!1})}),h(e.id).filter(n=>n.progress===100).slice(0,1).forEach(n=>{const a=c.getCourseById(n.courseId);a&&t.push({id:`complete-${n.id}`,title:`Course completed: ${a.title}`,subtitle:"Great work — keep the momentum going!",time:y(new Date(n.enrolledAt)),href:`course-detail.html?id=${a.id}`,unread:!1})}),t.slice(0,5)}function E(e){const t=i.notificationsList,r=i.notificationBadge;if(!t)return;const o=G(e),s=o.filter(n=>n.unread).length;if(r&&(s>0?(r.textContent=String(s),r.classList.remove("hidden")):r.classList.add("hidden")),o.length===0){t.innerHTML=`<p class="px-4 py-6 text-sm text-gray-400 font-medium text-center">You're all caught up!</p>`;return}t.innerHTML=o.map(n=>`
    <a href="${n.href}" class="flex items-start space-x-3 px-4 py-3 rounded-xl hover:bg-primary/10 transition-colors ${n.unread?"":"opacity-70"}">
      <div class="h-2 w-2 rounded-full ${n.unread?"bg-primary":"bg-gray-400"} mt-2 shrink-0"></div>
      <div class="flex-grow min-w-0">
        <p class="text-sm font-bold text-navy dark:text-white">${l(n.title)}</p>
        <p class="text-xs text-gray-400">${l(n.subtitle)} · ${l(n.time)}</p>
      </div>
    </a>`).join("")}async function D(e){const t=i.myLearningList;if(!t)return;const r=h(e.id),o=c.getCourses().filter(s=>r.some(n=>n.courseId===s.id));if(o.length===0){t.innerHTML=`
      <div class="col-span-full bg-white dark:bg-navy/40 border border-gray-100 dark:border-white/5 rounded-[2rem] p-12 text-center">
        <svg class="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18s-3.246.477-4.5 1.253"></path>
        </svg>
        <p class="text-gray-400 font-bold uppercase tracking-widest">No enrolled courses yet</p>
        <p class="text-sm text-gray-500 mt-2">Explore recommendations below to get started.</p>
      </div>`;return}t.innerHTML=o.map(s=>{const n=r.find(a=>a.courseId===s.id);return W(s,n)}).join("")}function W(e,t){const r=t.progress??0,o=r===100?"Completed":r>0?"In Progress":"Just Started",s=r===100?"from-success/20 to-success/5 text-success border-success/20":"from-primary/20 to-accent/10 text-primary border-primary/20";return`
    <div id="learning-${e.id}" class="group bg-white/60 dark:bg-navy/30 border border-gray-100 dark:border-white/10 rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/20 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 flex flex-col relative">
      <div class="relative h-48 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
        <img src="${e.thumbnail}?auto=format&fit=crop&q=80&w=800" alt="${l(e.title)}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700"/>
        <div class="absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/20 to-transparent"></div>
        <div class="absolute top-4 left-4 px-3 py-1.5 rounded-full text-[10px] font-black uppercase border backdrop-blur-md bg-white/20 text-white border-white/30">${r}%</div>
        <div class="absolute top-4 right-4 px-3 py-1.5 rounded-full text-[10px] font-black uppercase border bg-gradient-to-r ${s}">${o}</div>
      </div>
      <div class="p-6 flex-grow flex flex-col space-y-4">
        <div>
          <h3 class="text-xl font-black text-navy dark:text-white line-clamp-2 group-hover:text-primary transition-colors">${l(e.title)}</h3>
          <p class="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-widest">${l(e.instructor)}</p>
        </div>
        <div class="space-y-2">
          <div class="flex justify-between text-xs">
            <span class="font-bold text-gray-500 uppercase tracking-wider">Progress</span>
            <span class="font-black text-primary">${r}%</span>
          </div>
          <div class="h-2.5 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-primary via-accent to-secondary rounded-full transition-all duration-700" style="width: ${r}%"></div>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4 py-4 border-t border-gray-100 dark:border-white/5 mt-auto">
          <div class="bg-primary/5 rounded-xl p-3 border border-primary/10">
            <p class="text-[9px] font-black text-primary uppercase tracking-widest">Duration</p>
            <p class="font-black text-navy dark:text-white text-sm mt-0.5">${l(e.duration)}</p>
          </div>
          <div class="bg-secondary/5 rounded-xl p-3 border border-secondary/10">
            <p class="text-[9px] font-black text-secondary uppercase tracking-widest">Category</p>
            <p class="font-black text-navy dark:text-white text-sm mt-0.5 truncate">${l(e.category)}</p>
          </div>
        </div>
        <a href="course-detail.html?id=${e.id}" class="w-full py-4 bg-gradient-to-r from-navy to-navy-light dark:from-primary dark:to-accent text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
          Continue Learning
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </a>
      </div>
    </div>`}async function R(e){const t=i.recommendedList;if(!t)return;const r=new Set(h(e.id).map(d=>d.courseId)),o=c.getCourses().filter(d=>r.has(d.id)),s=new Set(o.map(d=>d.category)),n=c.getCourses().filter(d=>!r.has(d.id)),a=n.filter(d=>s.has(d.category)),m=n.filter(d=>!s.has(d.category)),f=[...a,...m].slice(0,3);if(f.length===0){t.innerHTML=`
      <div class="col-span-full text-center py-12">
        <p class="text-gray-400 font-bold">You're enrolled in all available courses!</p>
      </div>`;return}t.innerHTML=f.map(d=>Y(d,s.has(d.category))).join("")}function Y(e,t){const r=t?`Matches your interest in ${e.category}`:"Popular with learners like you";return`
    <div id="recommended-${e.id}" class="group bg-white/60 dark:bg-navy/30 border border-gray-100 dark:border-white/10 rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col">
      <div class="relative h-48 overflow-hidden">
        <img src="${e.thumbnail}?auto=format&fit=crop&q=80&w=800" alt="${l(e.title)}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700"/>
        <div class="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent"></div>
        <span class="absolute top-4 left-4 px-3 py-1.5 bg-gradient-to-r from-primary to-accent text-white text-[10px] font-black uppercase rounded-full">Recommended</span>
      </div>
      <div class="p-6 flex-grow flex flex-col">
        <h3 class="text-xl font-black text-navy dark:text-white line-clamp-2 mb-2">${l(e.title)}</h3>
        <p class="text-xs font-bold text-primary/80 uppercase tracking-widest mb-3">${l(r)}</p>
        <p class="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 mb-6 flex-grow">${l(e.description)}</p>
        <div class="border-t border-gray-100 dark:border-white/10 pt-4 space-y-4">
          <div class="flex justify-between text-xs">
            <span class="font-bold text-gray-500 bg-gray-100 dark:bg-white/5 py-1 px-3 rounded-lg">${l(e.category)}</span>
            <span class="font-black text-primary">${l(e.duration)}</span>
          </div>
          <button type="button" onclick="enrollCourse('${e.id}')" class="w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-2xl hover:scale-[1.02] transition-all">
            Enroll Now
          </button>
        </div>
      </div>
    </div>`}async function M(e){const t=i.activityList;if(!t)return;const r=z(e.id);if(r.length===0){t.innerHTML='<div class="text-center py-12"><p class="text-gray-400 font-bold">No activity yet. Start a lesson to build your streak!</p></div>';return}t.innerHTML=r.map((o,s)=>J(o,s===0)).join("")}function z(e){const t=[];return h(e).slice().sort((r,o)=>new Date(o.enrolledAt).getTime()-new Date(r.enrolledAt).getTime()).slice(0,3).forEach(r=>{t.push({type:"enrollment",courseId:r.courseId,date:r.enrolledAt,icon:"📚"})}),p.getSubmissionsForUser(e).slice().sort((r,o)=>new Date(o.submittedAt).getTime()-new Date(r.submittedAt).getTime()).slice(0,4).forEach(r=>{const o=p.getAssignmentById(r.assignmentId);t.push({type:r.status==="graded"?"graded":"submission",assignmentId:r.assignmentId,date:r.submittedAt,icon:r.status==="graded"?"⭐":"✅",title:o?.title})}),t.sort((r,o)=>new Date(o.date).getTime()-new Date(r.date).getTime()),t.slice(0,6)}function J(e,t){const r=y(new Date(e.date));if(e.type==="enrollment"){const o=c.getCourses().find(s=>s.id===e.courseId);return w(e.icon,`Enrolled in <span class="text-primary">${l(o?.title||"Course")}</span>`,r,t,"primary")}return e.type==="graded"?w(e.icon,`Received grade for <span class="text-success">${l(e.title||"assignment")}</span>`,r,t,"success"):w(e.icon,`Submitted <span class="text-primary">${l(e.title||"assignment")}</span>`,r,t,"primary")}function w(e,t,r,o,s){return`
    <div class="flex gap-6 pb-8 relative group">
      <div class="flex flex-col items-center">
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-br ${s==="success"?"from-success/20":"from-primary/20"} flex items-center justify-center text-xl font-black border ${s==="success"?"border-success/30":"border-primary/30"} relative z-10">${e}</div>
        ${o?'<div class="w-0.5 h-full bg-gradient-to-b from-primary/50 to-transparent mt-2 absolute top-12 left-6"></div>':""}
      </div>
      <div class="flex-grow pt-1">
        <div class="bg-white/80 dark:bg-navy/30 border border-gray-100 dark:border-white/10 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all">
          <p class="font-black text-navy dark:text-white">${t}</p>
          <p class="text-[11px] font-bold text-gray-400 mt-2 uppercase tracking-widest">${r}</p>
        </div>
      </div>
    </div>`}function y(e){const t=Date.now()-e.getTime(),r=Math.floor(t/6e4),o=Math.floor(t/36e5),s=Math.floor(t/864e5);return r<1?"Just now":r<60?`${r}m ago`:o<24?`${o}h ago`:s<7?`${s}d ago`:e.toLocaleDateString()}function l(e){return e.replace(/[&<>'"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[t]||t)}function O(){const e=i.courseSearch;e&&e.addEventListener("input",t=>{const r=t.target.value.toLowerCase();document.querySelectorAll('[id^="learning-"], [id^="recommended-"]').forEach(o=>{const s=o.textContent?.toLowerCase()||"";o.style.display=s.includes(r)||r===""?"flex":"none"})})}function Q(){const e=i.profileDropdownBtn,t=i.profileDropdown;!e||!t||(e.addEventListener("click",r=>{r.stopPropagation(),t.classList.toggle("hidden")}),document.addEventListener("click",()=>t.classList.add("hidden")),t.addEventListener("click",r=>r.stopPropagation()))}function V(){const e=()=>{L.logout(),window.location.href=T.login};i.logoutBtn?.addEventListener("click",e),i.logoutBtnDropdown?.addEventListener("click",e)}function K(){["aiTutorNav","aiTutorQuickBtn"].forEach(e=>{document.getElementById(e)?.addEventListener("click",t=>{t.preventDefault(),B()})}),document.getElementById("settingsNav")?.addEventListener("click",e=>{e.preventDefault(),v.show("Settings will be available soon!","info")})}function X(){const e=i.aiTutorModal,t=i.aiTutorInput,r=i.aiTutorMessages;if(!e||!t||!r)return;const o=()=>{const s=t.value.trim();s&&(k("user",s),t.value="",setTimeout(()=>k("tutor",Z(s)),400))};t.addEventListener("keydown",s=>{s.key==="Enter"&&(s.preventDefault(),o())}),document.getElementById("aiTutorSend")?.addEventListener("click",o),document.getElementById("aiTutorClose")?.addEventListener("click",()=>C()),e.addEventListener("click",s=>{s.target===e&&C()})}function k(e,t){const r=i.aiTutorMessages;if(!r)return;const o=e==="user",s=document.createElement("div");s.className=`flex ${o?"justify-end":"justify-start"}`,s.innerHTML=`
    <div class="max-w-[85%] px-4 py-3 rounded-2xl text-sm font-medium ${o?"bg-primary text-navy rounded-br-sm":"bg-gray-100 dark:bg-white/10 text-navy dark:text-white rounded-bl-sm"}">${l(t)}</div>`,r.appendChild(s),r.scrollTop=r.scrollHeight}function Z(e){const t=e.toLowerCase();return t.includes("assignment")||t.includes("submit")?"Check the Assignments page for due dates. Submit early so instructors have time to review your work.":t.includes("streak")||t.includes("progress")?"Your streak grows when you learn each day. Complete lessons on your course pages and visit the dashboard to track weekly activity.":t.includes("course")||t.includes("enroll")?"Browse Recommended courses on your dashboard, or open My Learning to continue courses you've already joined.":t.includes("help")||t.includes("hello")||t.includes("hi")?"Hello! I'm your AI study companion. Ask about assignments, courses, streaks, or how to stay on track.":"That's a great question. Try breaking it into smaller steps, review your course curriculum, and use Resume Learning to jump back in quickly."}function B(){const e=i.aiTutorModal,t=i.aiTutorMessages;e&&(e.classList.remove("hidden"),e.classList.add("flex"),t&&t.childElementCount===0&&k("tutor",`Hi ${g?.fullname.split(" ")[0]||"there"}! I'm here to help with courses, assignments, and study tips. What would you like to work on?`),i.aiTutorInput?.focus())}function C(){const e=i.aiTutorModal;e&&(e.classList.add("hidden"),e.classList.remove("flex"))}function ee(){window.enrollCourse=te,window.openAiTutor=B,window.Toast=v}function te(e){const t=L.requireAuth();if(!t)return;if(c.getEnrollment(t.id,e)){v.show("Already enrolled in this course","error");return}try{c.enrollStudent(t.id,e),x.recordActivity(t.id),v.show("Successfully enrolled in course!","success"),g&&(A(g),I(g),S(g),E(g),D(g),R(g),M(g))}catch(o){console.error("Enrollment error:",o),v.show("Failed to enroll","error")}}document.addEventListener("DOMContentLoaded",_);
//# sourceMappingURL=student-CQbWjNaz.js.map
