import"./modern-n8TNMmYl.js";import{a as p,T as l}from"./uiComponents-D0iiPTzQ.js";import{c}from"./CourseService-1vOBWdtE.js";import{s as d}from"./StudentLearningService-Cp1TK6zU.js";const h={student:"student.html"};class g{constructor(e){this.contentId=e,this.course=null,this.enrollment=null,this.user=null,this.redirectHome=()=>{window.location.href=h.student};const t=document.getElementById(e);if(!t)throw new Error(`Could not find element with id '${e}'`);this.content=t,this.init=this.init.bind(this)}async init(){try{if(this.user=p.requireAuth(),!this.user)return;const e=this.getCourseIdFromURL();if(!e)return this.redirectHome();const t=await c.getCourseById(e);if(this.course=t??null,!this.course)return l.show("Course not found","error"),setTimeout(()=>this.redirectHome(),1500);const[r]=await Promise.all([c.getEnrollment(this.user.id,e)]);this.enrollment=r??null,this.renderPage(),this.attachEvents()}catch{l.show("Unexpected error loading course details.","error"),this.redirectHome()}}getCourseIdFromURL(){return new URLSearchParams(window.location.search).get("id")}renderPage(){if(!this.content||!this.course)return;const e=!!this.enrollment;this.content.innerHTML=n.render({course:this.course,enrollment:this.enrollment??void 0,isEnrolled:e})}attachEvents(){if(!this.course)return;const e=document.getElementById("enrollBtn");e&&e.addEventListener("click",async t=>{if(t.preventDefault(),!!this.user)try{await c.enrollStudent(this.user.id,this.course.id),l.show("Successfully enrolled!","success"),setTimeout(()=>window.location.reload(),1e3)}catch{l.show("Failed to enroll. Try again.","error")}}),this.enrollment&&document.querySelectorAll(".lesson-row").forEach(t=>{t.addEventListener("click",async()=>{const r=t.getAttribute("data-lesson-id");if(!(!r||!this.enrollment))try{const a=t.querySelector("span.font-black")?.textContent?.trim()||"Lesson";await c.updateProgress(this.enrollment.id,r),this.user&&this.course&&(d.saveResumePoint(this.user.id,this.course.id,r,a),d.recordActivity(this.user.id)),l.show("Lesson completed!","success"),setTimeout(()=>window.location.reload(),1e3)}catch{l.show("Action failed. Try again.","error")}})})}}class n{static render({course:e,enrollment:t,isEnrolled:r}){return`
      ${n.renderHeroSection(e,r,t)}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <main class="lg:col-span-2 space-y-12">
          ${n.renderAboutSection(e)}
          ${n.renderCurriculumSection(e,r,t)}
        </main>
        <aside class="space-y-8">
          ${n.renderRequirementsSection(e)}
        </aside>
      </div>
    `}static renderHeroSection(e,t,r){return r?.progress,`
      <div class="relative rounded-[3rem] overflow-hidden mb-12 shadow-2xl group animate-fade-in border border-gray-100 dark:border-white/5">
        <img src="${s(e.thumbnail??"")}?auto=format&fit=crop&q=80&w=1200" class="w-full h-96 object-cover" alt="${s(e.title??"")}">
        <div class="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent"></div>
        <div class="absolute bottom-12 left-12 right-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div class="space-y-4 max-w-2xl">
            <span class="px-6 py-2 bg-primary text-navy text-xs font-black uppercase rounded-full shadow-lg pulse">${s(e.category??"")}</span>
            <h1 class="text-4xl md:text-6xl font-black text-white leading-tight uppercase tracking-tighter">${s(e.title??"")}</h1>
            <div class="flex items-center space-x-6 text-white/80 font-bold">
              <div class="flex items-center space-x-2">
                <svg class="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20"><path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"></path></svg>
                <span>${s(e.instructor??"")}</span>
              </div>
              <div class="flex items-center space-x-2">
                <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"></path></svg>
                <span>${s(e.duration??"")}</span>
              </div>
            </div>
          </div>
          <div id="enrollmentAction">
            ${t?n.renderProgressBlock(e,r):'<button id="enrollBtn" class="px-12 py-5 bg-primary text-navy font-black text-lg uppercase tracking-widest rounded-[2rem] hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-primary/40">Enroll Now</button>'}
          </div>
        </div>
      </div>
    `}static renderProgressBlock(e,t){const r=m(e),a=Array.isArray(t.completedLessons)?t.completedLessons.length:0;return`
      <div class="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[2rem] text-center space-y-4 min-w-[300px]">
        <div class="flex items-center justify-between mb-2">
          <span class="text-white text-sm font-black uppercase opacity-60">Your Progress</span>
          <span class="text-primary text-sm font-black">${t.progress??0}%</span>
        </div>
        <div class="w-full bg-white/20 rounded-full h-3">
          <div class="bg-primary h-3 rounded-full shadow-[0_0_15px_rgba(37,201,252,0.5)] transition-all duration-1000" style="width: ${t.progress??0}%"></div>
        </div>
        <p class="text-white/60 text-xs font-bold">${a} of ${r} lessons completed</p>
      </div>
    `}static renderAboutSection(e){return`
      <section class="space-y-6">
        <h2 class="text-3xl font-black text-navy dark:text-white uppercase tracking-tight">About this course</h2>
        <p class="text-gray-500 dark:text-gray-400 text-lg leading-relaxed font-medium">${s(e.description??"")}</p>
      </section>
    `}static renderCurriculumSection(e,t,r){return`
      <section class="space-y-6">
        <h2 class="text-3xl font-black text-navy dark:text-white uppercase tracking-tight">Curriculum</h2>
        <div class="space-y-4">
          ${(e.modules??[]).map((a,o)=>n.renderModule(a,o,t,r)).join("")}
        </div>
      </section>
    `}static renderModule(e,t,r,a){const o=Array.isArray(e.lessons)?e.lessons:[];return`
      <div class="glass dark:glass-dark border border-gray-100 dark:border-white/10 rounded-[2.5rem] overflow-hidden shadow-sm">
        <div class="p-8 flex items-center justify-between border-b border-gray-50 dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
          <div class="flex items-center space-x-4">
            <span class="text-[10px] font-black text-gray-400 dark:text-primary/60 uppercase tracking-widest bg-gray-100 dark:bg-primary/10 px-4 py-1.5 rounded-full">Module ${t+1}</span>
            <h4 class="text-xl font-black text-navy dark:text-white uppercase tracking-tight">${s(e.title??"")}</h4>
          </div>
        </div>
        <div class="p-4">
          ${o.map(u=>n.renderLessonRow(u,r,a)).join("")}
        </div>
      </div>
    `}static renderLessonRow(e,t,r){const a=Array.isArray(r?.completedLessons)?r.completedLessons:[],o=t&&a.includes(e.id);return`
      <div class="lesson-row flex items-center justify-between p-5 px-8 hover:bg-gray-100/50 dark:hover:bg-white/10 rounded-[1.5rem] transition-all duration-300 group ${t?"cursor-pointer":"cursor-not-allowed opacity-70"}"
        data-lesson-id="${s(String(e.id??""))}">
        <div class="flex items-center space-x-6">
          <div class="h-10 w-10 rounded-full flex items-center justify-center ${o?"bg-green-500 text-white shadow-lg shadow-green-500/20":"bg-primary/20 text-primary"} transition-all duration-500 group-hover:scale-110">
            ${o?'<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg>':'<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"></path></svg>'}
          </div>
          <span class="font-black text-base uppercase tracking-tight ${o?"text-gray-400 line-through opacity-60":"text-navy dark:text-white"}">${s(e.title??"")}</span>
        </div>
        <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 dark:bg-white/5 px-3 py-1 rounded-full">${s(e.duration??"--")}</span>
      </div>
    `}static renderRequirementsSection(e){return`
      <div class="glass dark:glass-dark p-8 rounded-[3rem] border border-gray-100 dark:border-white/10 shadow-xl space-y-6">
        <h3 class="text-xl font-black text-navy dark:text-white uppercase">Requirements</h3>
        <ul class="space-y-4">
          ${(Array.isArray(e.requirements)&&e.requirements.length?e.requirements:["Basic understanding of computer science","A working laptop and internet connection"]).map(r=>`<li class="flex items-start space-x-3 text-gray-400 font-bold text-sm">
              <svg class="w-5 h-5 text-primary mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>${s(r)}</span>
            </li>`).join("")}
        </ul>
      </div>
    `}}function m(i){return Array.isArray(i.modules)?i.modules.reduce((e,t)=>e+(Array.isArray(t.lessons)?t.lessons.length:0),0):0}function s(i){return typeof i!="string"?"":i.replace(/[&<>'"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[e]||e)}document.addEventListener("DOMContentLoaded",()=>{new g("courseDetailContent").init()});
//# sourceMappingURL=courseDetail-B7op6dTi.js.map
