import"./modern-n8TNMmYl.js";import{a as c,M as o,T as l}from"./uiComponents-D0iiPTzQ.js";import{a}from"./AssignmentService-Btilzwry.js";import{c as d}from"./CourseService-1vOBWdtE.js";class m{static get assignmentContainer(){const t=document.getElementById("assignmentContainer");if(!t)throw new Error("Assignment container element not found.");return t}}class i{constructor(){this.user=null,this.assignments=[],this.enrollments=[],this.courses={},this.assignmentContainerClickHandler=t=>{const s=t.target.closest(".js-submit-assignment-btn");if(s){const n=s.dataset.assignmentId,r=s.dataset.assignmentTitle;n&&r&&this.handleSubmitModal(n,r)}},this.handleSubmitModal=this.handleSubmitModal.bind(this)}async init(){this.user=c.requireAuth(),this.user&&(await this.loadStudentData(),this.renderAssignments(),this.registerGlobalHandlers())}async loadStudentData(){this.enrollments=await d.getUserEnrollments(this.user.id);const t=this.enrollments.map(e=>e.courseId);this.assignments=a.getAssignments().filter(e=>t.includes(e.courseId)),this.courses=t.reduce((e,s)=>{const n=d.getCourseById(s);return n&&(e[s]=n),e},{})}renderAssignments(){const t=m.assignmentContainer;if(this.assignments.length===0){t.innerHTML=i.renderNoAssignments();return}t.innerHTML=this.assignments.map(e=>this.renderAssignmentCard(e)).join(""),t.removeEventListener("click",this.assignmentContainerClickHandler),t.addEventListener("click",this.assignmentContainerClickHandler)}renderAssignmentCard(t){const e=this.user.id,n=a.getSubmission(e,t.id)??null;return`
      <div class="bg-white rounded-[2.5rem] p-10 shadow-xl border border-gray-50 flex flex-col space-y-6 relative overflow-hidden group">
        <!-- Decorative background element that scales on hover -->
        <div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[5rem] group-hover:scale-110 transition duration-700"></div>
        <!-- Course badge and due date -->
        <div class="flex items-center justify-between relative z-10">
          <span class="px-4 py-1.5 bg-navy/5 text-[10px] font-black text-navy/40 uppercase tracking-widest rounded-full">${this.courses[t.courseId]?.title??"Course"}</span>
          <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Due: ${t.dueDate}</span>
        </div>
        <!-- Assignment title and description -->
        <div class="space-y-4 relative z-10">
          <h3 class="text-2xl font-black text-navy uppercase tracking-tighter">${t.title}</h3>
          <p class="text-sm text-gray-400 font-bold leading-relaxed">${t.description}</p>
        </div>
        <!-- Action area: show submission status if submitted, otherwise show submit button -->
        <div class="pt-6 border-t border-gray-50 flex items-center justify-between mt-auto">
          ${n?this.renderSubmissionStatus(n):this.renderSubmissionButton(t.id,t.title)}
        </div>
      </div>
    `}renderSubmissionStatus(t){return`
      <div class="flex items-center space-x-4">
        <span class="px-4 py-2 ${t.status==="graded"?"bg-green-500 text-white":"bg-primary text-navy"} text-[10px] font-black uppercase rounded-xl">
          ${t.status==="graded"?`Graded: ${t.grade}/100`:"Pending Review"}
        </span>
        <!-- Display feedback if instructor has provided comments -->
        ${t.feedback?`<p class="text-[10px] text-gray-400 italic">"${t.feedback}"</p>`:""}
      </div>
    `}renderSubmissionButton(t,e){return`
      <button
        type="button"
        class="js-submit-assignment-btn px-8 py-4 bg-navy text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary transition-all shadow-lg hover:shadow-primary/20"
        data-assignment-id="${t}"
        data-assignment-title="${e.replace(/"/g,"&quot;")}"
      >
        Submit Work
      </button>
    `}static renderNoAssignments(){return`
      <div class="col-span-full py-20 text-center space-y-4">
        <!-- Icon placeholder -->
        <div class="h-20 w-20 bg-gray-100 rounded-3xl mx-auto flex items-center justify-center text-gray-400">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
        </div>
        <h3 class="text-xl font-black text-navy uppercase tracking-tight">No Assignments Yet</h3>
        <p class="text-gray-400 font-medium">Enroll in courses to see your assignments here.</p>
        <a href="student.html" class="inline-block px-8 py-3 bg-navy text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-primary transition-all">Explore Courses</a>
      </div>
    `}handleSubmitModal(t,e){o.show("Submit Assignment",i.getSubmissionFormHTML(e)),document.getElementById("submitForm")?.addEventListener("submit",n=>{n.preventDefault(),this.handleAssignmentSubmit(t)})}static getSubmissionFormHTML(t){return`
      <form id="submitForm" class="space-y-6">
        <!-- Display assignment title -->
        <p class="text-sm text-gray-400 font-bold uppercase tracking-widest">Task: ${t}</p>
        <!-- Submission input area -->
        <div class="space-y-2">
          <label class="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Your Submission (Text or URL)</label>
          <textarea id="submitContent" required rows="5" class="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold resize-none"></textarea>
        </div>
        <!-- Submit button -->
        <button type="submit" class="w-full py-4 bg-navy text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary transition-all shadow-xl">Confirm Submission</button>
      </form>
    `}handleAssignmentSubmit(t){const s=document.getElementById("submitContent")?.value.trim();if(!s||!this.user){l.show("Submission content is required.","error");return}a.submitAssignment(this.user.id,t,s),l.show("Assignment submitted successfully!","success"),o.hide(),setTimeout(()=>{this.loadStudentData().then(()=>this.renderAssignments())},600)}registerGlobalHandlers(){window.openSubmitModal=this.handleSubmitModal}}document.addEventListener("DOMContentLoaded",()=>{new i().init()});
//# sourceMappingURL=assignments-BMJ0q07a.js.map
