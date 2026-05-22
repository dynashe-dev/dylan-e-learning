// Removed unused import that caused an error due to missing export in routes.js
import { authService } from "./services/AuthService.js";
import { courseService } from "./services/CourseService.js";
import { studentLearningService } from "./services/StudentLearningService.js";
import { Toast } from "./components/uiComponents.js";
import type { Course, Enrollment, Module, Lesson } from "./interfaces.js";

// --- FIX: Add missing ROLE_HOME constant that was used in redirectHome ---
const ROLE_HOME = {
  student: "student.html"
};

/**
 * CourseDetailView handles DOM rendering for each logical block.
 * Keeps CourseDetailController for orchestration and event handling.
 */
class CourseDetailController {
  private content: HTMLElement;
  private course: Course | null = null;
  private enrollment: Enrollment | null = null;
  private user: { id: string } | null = null;

  constructor(private readonly contentId: string) {
    const el = document.getElementById(contentId);
    if (!el) {
      throw new Error(`Could not find element with id '${contentId}'`);
    }
    this.content = el;
    this.init = this.init.bind(this);
  }

  async init() {
    try {
      this.user = authService.requireAuth();
      if (!this.user) return;

      const courseId = this.getCourseIdFromURL();
      if (!courseId) {
        return this.redirectHome();
      }

      const courseResult = await courseService.getCourseById(courseId);
      this.course = courseResult ?? null;
      if (!this.course) {
        Toast.show("Course not found", "error");
        // setTimeout expects a function. Use arrow function.
        return setTimeout(() => this.redirectHome(), 1500);
      }

      // Parallel requests (future scalability: add Promise.all for other data, e.g. reviews, recommendations, etc)
      const [enrollmentResult] = await Promise.all([
        courseService.getEnrollment(this.user.id, courseId)
      ]);
      this.enrollment = enrollmentResult ?? null;

      this.renderPage();
      this.attachEvents();

    } catch (err) {
      Toast.show("Unexpected error loading course details.", "error");
      this.redirectHome();
    }
  }

  private getCourseIdFromURL(): string | null {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get("id");
  }

  private redirectHome = () => {
    window.location.href = ROLE_HOME.student;
  };

  private renderPage() {
    if (!this.content || !this.course) return;
    const isEnrolled = !!this.enrollment;
    this.content.innerHTML = CourseDetailView.render({
      course: this.course,
      enrollment: this.enrollment ?? undefined,
      isEnrolled
    });
  }

  // Detach then attach fresh events
  private attachEvents() {
    if (!this.course) return;

    // Enroll button
    const enrollBtn = document.getElementById("enrollBtn");
    if (enrollBtn) {
      enrollBtn.addEventListener("click", async (e) => {
        e.preventDefault();
        if (!this.user) return;
        try {
          await courseService.enrollStudent(this.user.id, this.course!.id);
          Toast.show("Successfully enrolled!", "success");
          setTimeout(() => window.location.reload(), 1000);
        } catch (err) {
          Toast.show("Failed to enroll. Try again.", "error");
        }
      });
    }

    // Lessons click
    if (this.enrollment) {
      document.querySelectorAll<HTMLElement>(".lesson-row").forEach(row => {
        row.addEventListener("click", async () => {
          const lessonId = row.getAttribute("data-lesson-id");
          if (!lessonId || !this.enrollment) return;
          try {
            const lessonTitle =
              row.querySelector("span.font-black")?.textContent?.trim() || "Lesson";
            await courseService.updateProgress(this.enrollment.id, lessonId);
            if (this.user && this.course) {
              studentLearningService.saveResumePoint(
                this.user.id,
                this.course.id,
                lessonId,
                lessonTitle
              );
              studentLearningService.recordActivity(this.user.id);
            }
            Toast.show("Lesson completed!", "success");
            setTimeout(() => window.location.reload(), 1000);
          } catch (err) {
            Toast.show("Action failed. Try again.", "error");
          }
        });
      });
    }
  }
}

/**
 * CourseDetailView is a set of static renderers.
 * In a more scalable architecture, each section would be a component class.
 */
class CourseDetailView {
  static render({ course, enrollment, isEnrolled }: {
    course: Course,
    enrollment?: Enrollment,
    isEnrolled: boolean
  }) {
    return `
      ${CourseDetailView.renderHeroSection(course, isEnrolled, enrollment)}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <main class="lg:col-span-2 space-y-12">
          ${CourseDetailView.renderAboutSection(course)}
          ${CourseDetailView.renderCurriculumSection(course, isEnrolled, enrollment)}
        </main>
        <aside class="space-y-8">
          ${CourseDetailView.renderRequirementsSection(course)}
        </aside>
      </div>
    `;
  }

  static renderHeroSection(course: Course, isEnrolled: boolean, enrollment?: Enrollment) {
    const progress = enrollment?.progress ?? 0;
    return `
      <div class="relative rounded-[3rem] overflow-hidden mb-12 shadow-2xl group animate-fade-in border border-gray-100 dark:border-white/5">
        <img src="${escapeHTML(course.thumbnail ?? "")}?auto=format&fit=crop&q=80&w=1200" class="w-full h-96 object-cover" alt="${escapeHTML(course.title ?? "")}">
        <div class="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent"></div>
        <div class="absolute bottom-12 left-12 right-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div class="space-y-4 max-w-2xl">
            <span class="px-6 py-2 bg-primary text-navy text-xs font-black uppercase rounded-full shadow-lg pulse">${escapeHTML(course.category ?? "")}</span>
            <h1 class="text-4xl md:text-6xl font-black text-white leading-tight uppercase tracking-tighter">${escapeHTML(course.title ?? "")}</h1>
            <div class="flex items-center space-x-6 text-white/80 font-bold">
              <div class="flex items-center space-x-2">
                <svg class="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20"><path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"></path></svg>
                <span>${escapeHTML(course.instructor ?? "")}</span>
              </div>
              <div class="flex items-center space-x-2">
                <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"></path></svg>
                <span>${escapeHTML(course.duration ?? "")}</span>
              </div>
            </div>
          </div>
          <div id="enrollmentAction">
            ${isEnrolled
              ? CourseDetailView.renderProgressBlock(course, enrollment!)
              : `<button id="enrollBtn" class="px-12 py-5 bg-primary text-navy font-black text-lg uppercase tracking-widest rounded-[2rem] hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-primary/40">Enroll Now</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  static renderProgressBlock(course: Course, enrollment: Enrollment) {
    const totalLessons = getTotalLessonsCount(course);
    const completed = Array.isArray(enrollment.completedLessons) ? enrollment.completedLessons.length : 0;

    return `
      <div class="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[2rem] text-center space-y-4 min-w-[300px]">
        <div class="flex items-center justify-between mb-2">
          <span class="text-white text-sm font-black uppercase opacity-60">Your Progress</span>
          <span class="text-primary text-sm font-black">${enrollment.progress ?? 0}%</span>
        </div>
        <div class="w-full bg-white/20 rounded-full h-3">
          <div class="bg-primary h-3 rounded-full shadow-[0_0_15px_rgba(37,201,252,0.5)] transition-all duration-1000" style="width: ${enrollment.progress ?? 0}%"></div>
        </div>
        <p class="text-white/60 text-xs font-bold">${completed} of ${totalLessons} lessons completed</p>
      </div>
    `;
  }

  static renderAboutSection(course: Course) {
    return `
      <section class="space-y-6">
        <h2 class="text-3xl font-black text-navy dark:text-white uppercase tracking-tight">About this course</h2>
        <p class="text-gray-500 dark:text-gray-400 text-lg leading-relaxed font-medium">${escapeHTML(course.description ?? "")}</p>
      </section>
    `;
  }

  static renderCurriculumSection(course: Course, isEnrolled: boolean, enrollment?: Enrollment) {
    return `
      <section class="space-y-6">
        <h2 class="text-3xl font-black text-navy dark:text-white uppercase tracking-tight">Curriculum</h2>
        <div class="space-y-4">
          ${(course.modules ?? []).map((mod, idx) =>
            CourseDetailView.renderModule(mod, idx, isEnrolled, enrollment)).join("")}
        </div>
      </section>
    `;
  }

  static renderModule(mod: Module, idx: number, isEnrolled: boolean, enrollment?: Enrollment) {
    const lessons: Lesson[] = Array.isArray(mod.lessons) ? mod.lessons : [];
    return `
      <div class="glass dark:glass-dark border border-gray-100 dark:border-white/10 rounded-[2.5rem] overflow-hidden shadow-sm">
        <div class="p-8 flex items-center justify-between border-b border-gray-50 dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
          <div class="flex items-center space-x-4">
            <span class="text-[10px] font-black text-gray-400 dark:text-primary/60 uppercase tracking-widest bg-gray-100 dark:bg-primary/10 px-4 py-1.5 rounded-full">Module ${idx + 1}</span>
            <h4 class="text-xl font-black text-navy dark:text-white uppercase tracking-tight">${escapeHTML(mod.title ?? "")}</h4>
          </div>
        </div>
        <div class="p-4">
          ${lessons.map(lesson =>
            CourseDetailView.renderLessonRow(lesson, isEnrolled, enrollment)).join("")}
        </div>
      </div>
    `;
  }

  static renderLessonRow(lesson: Lesson, isEnrolled: boolean, enrollment?: Enrollment) {
    // FIX: Remove non-null assertion on enrollment?.completedLessons (use fallback)
    const completedLessons = Array.isArray(enrollment?.completedLessons) ? enrollment.completedLessons : [];
    const isCompleted = isEnrolled && completedLessons.includes(lesson.id);
    return `
      <div class="lesson-row flex items-center justify-between p-5 px-8 hover:bg-gray-100/50 dark:hover:bg-white/10 rounded-[1.5rem] transition-all duration-300 group ${isEnrolled ? "cursor-pointer" : "cursor-not-allowed opacity-70"}"
        data-lesson-id="${escapeHTML(String(lesson.id ?? ""))}">
        <div class="flex items-center space-x-6">
          <div class="h-10 w-10 rounded-full flex items-center justify-center ${isCompleted ? 'bg-green-500 text-white shadow-lg shadow-green-500/20' : 'bg-primary/20 text-primary'} transition-all duration-500 group-hover:scale-110">
            ${isCompleted
              ? '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg>'
              : '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"></path></svg>'
            }
          </div>
          <span class="font-black text-base uppercase tracking-tight ${isCompleted ? 'text-gray-400 line-through opacity-60' : 'text-navy dark:text-white'}">${escapeHTML(lesson.title ?? "")}</span>
        </div>
        <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 dark:bg-white/5 px-3 py-1 rounded-full">${escapeHTML(lesson.duration ?? "--")}</span>
      </div>
    `;
  }

  // Placeholder for requirements - scalable for future: data-driven
  static renderRequirementsSection(course: Course) {
    // Could get from `course.requirements` or a future endpoint
    // Demo fallback: static
    const requirements = (Array.isArray((course as any).requirements) && (course as any).requirements.length)
      ? (course as any).requirements
      : [
          "Basic understanding of computer science",
          "A working laptop and internet connection"
        ];
    return `
      <div class="glass dark:glass-dark p-8 rounded-[3rem] border border-gray-100 dark:border-white/10 shadow-xl space-y-6">
        <h3 class="text-xl font-black text-navy dark:text-white uppercase">Requirements</h3>
        <ul class="space-y-4">
          ${requirements.map((req: string) =>
            `<li class="flex items-start space-x-3 text-gray-400 font-bold text-sm">
              <svg class="w-5 h-5 text-primary mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>${escapeHTML(req)}</span>
            </li>`
          ).join("")}
        </ul>
      </div>
    `;
  }
}

// --- Utility functions (extractable if reused elsewhere) ---

function getTotalLessonsCount(course: Course): number {
  if (!Array.isArray(course.modules)) return 0;
  return course.modules.reduce((acc, mod) =>
    acc + (Array.isArray(mod.lessons) ? mod.lessons.length : 0), 0
  );
}

function escapeHTML(str: string): string {
  if (typeof str !== "string") return "";
  return str.replace(/[&<>'"]/g, (char) => {
    const chars: Record<string, string> = {
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
    };
    return chars[char] || char;
  });
}

// Entry point
document.addEventListener("DOMContentLoaded", () => {
  // For scalability, dependency injection could be used here (mocking for tests)
  const controller = new CourseDetailController("courseDetailContent");
  controller.init();
});
