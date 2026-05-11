import { authService } from "./services/AuthService.js";
import { assignmentService } from "./services/AssignmentService.js";
import { courseService } from "./services/CourseService.js";
import { Toast, Modal } from "./components/uiComponents.js";
import type { Assignment, Submission, Course, Enrollment, User } from "./interfaces.js";

/**
 * Utility class for safe DOM element retrieval and caching.
 * Provides a centralized point for accessing common elements and throws
 * meaningful errors if required elements are not found.
 */
class DOMRefs {
  /**
   * Retrieves the assignment container element from the DOM.
   * @throws {Error} If the container element is not found in the document.
   * @returns {HTMLElement} The assignment container element.
   */
  static get assignmentContainer(): HTMLElement {
    const container = document.getElementById("assignmentContainer");
    if (!container) {
      throw new Error("Assignment container element not found.");
    }
    return container;
  }
}

/**
 * Main controller for managing student assignments and submissions.
 * Handles rendering assignments, managing submissions, and coordinating
 * between authentication, assignment, and course services.
 */
class StudentAssignmentsController {
  /** Currently authenticated user, null if not authenticated */
  private user: User | null = null;
  /** Array of assignments the student has access to */
  private assignments: Assignment[] = [];
  /** Course enrollments for the current student */
  private enrollments: Enrollment[] = [];
  /** Cache of course data indexed by course ID for quick lookups */
  private courses: Record<string, Course> = {};

  /**
   * Initializes the controller.
   * Binds event handlers to preserve 'this' context for event listeners.
   */
  constructor() {
    // Bind event handlers to preserve 'this' context when used as callbacks
    this.handleSubmitModal = this.handleSubmitModal.bind(this);
  }

  /**
   * Initializes the assignments page.
   * Verifies user authentication, loads student data, renders assignments,
   * and registers event handlers.
   * @returns {Promise<void>}
   */
  public async init(): Promise<void> {
    this.user = authService.requireAuth();
    if (!this.user) return; // Exit early if user is not authenticated
    await this.loadStudentData();
    this.renderAssignments();
    this.registerGlobalHandlers();
  }

  /**
   * Loads all relevant student data including enrollments, assignments, and course details.
   * Builds internal caches for efficient rendering.
   * @private
   * @returns {Promise<void>}
   */
  private async loadStudentData(): Promise<void> {
    // Fetch all course enrollments for the current student
    this.enrollments = await courseService.getUserEnrollments(this.user!.id);
    const courseIds = this.enrollments.map(e => e.courseId);

    // Filter assignments to only those belonging to enrolled courses
    // Note: In a production app, these would be async calls filtered server-side
    this.assignments = assignmentService.getAssignments().filter(a => courseIds.includes(a.courseId));
    
    // Build a lookup map of courses by ID for quick access during rendering
    this.courses = courseIds.reduce((map, id) => {
      const course = courseService.getCourseById(id);
      if (course) map[id] = course;
      return map;
    }, {} as Record<string, Course>);
  }

  /**
   * Renders all assignments to the DOM or displays an empty state.
   * Uses event delegation for efficient button handling.
   * @private
   * @returns {void}
   */
  private renderAssignments(): void {
    const container = DOMRefs.assignmentContainer;
    
    // Display empty state if no assignments available
    if (this.assignments.length === 0) {
      container.innerHTML = StudentAssignmentsController.renderNoAssignments();
      return;
    }
    
    // Render all assignment cards as HTML strings and join into single markup
    container.innerHTML = this.assignments.map(asn => this.renderAssignmentCard(asn)).join("");
    
    // Use event delegation: attach single click listener to container instead of individual buttons
    // This scales better with many assignments and reduces memory overhead
    container.removeEventListener("click", this.assignmentContainerClickHandler as any);
    container.addEventListener("click", this.assignmentContainerClickHandler as any);
  }

  /**
   * Event delegation handler for assignment container clicks.
   * Detects clicks on submit buttons and triggers the submission modal.
   * @private
   * @param {Event} event - The click event from the container
   * @returns {void}
   */
  private assignmentContainerClickHandler = (event: Event): void => {
    const target = event.target as HTMLElement;
    // Find the nearest submit button in the event target's ancestors
    const btn = target.closest<HTMLButtonElement>(".js-submit-assignment-btn");
    if (btn) {
      // Extract assignment ID and title from button data attributes
      const assignmentId = btn.dataset.assignmentId;
      const assignmentTitle = btn.dataset.assignmentTitle;
      if (assignmentId && assignmentTitle) {
        this.handleSubmitModal(assignmentId, assignmentTitle);
      }
    }
  };

  /**
   * Renders a single assignment card with styling and interactive elements.
   * Displays either a submission button or submission status depending on prior submissions.
   * @private
   * @param {Assignment} asn - The assignment to render
   * @returns {string} HTML markup for the assignment card
   */
  private renderAssignmentCard(asn: Assignment): string {
    const userId = this.user!.id;
    // Get submission if exists; coerce undefined to null for strict typing
    const foundSubmission = assignmentService.getSubmission(userId, asn.id);
    const submission: Submission | null = foundSubmission ?? null;
    // Look up course details for display
    const course = this.courses[asn.courseId];
    // Return card HTML with assignment details and conditional submission UI
    return `
      <div class="bg-white rounded-[2.5rem] p-10 shadow-xl border border-gray-50 flex flex-col space-y-6 relative overflow-hidden group">
        <!-- Decorative background element that scales on hover -->
        <div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[5rem] group-hover:scale-110 transition duration-700"></div>
        <!-- Course badge and due date -->
        <div class="flex items-center justify-between relative z-10">
          <span class="px-4 py-1.5 bg-navy/5 text-[10px] font-black text-navy/40 uppercase tracking-widest rounded-full">${course?.title ?? "Course"}</span>
          <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Due: ${asn.dueDate}</span>
        </div>
        <!-- Assignment title and description -->
        <div class="space-y-4 relative z-10">
          <h3 class="text-2xl font-black text-navy uppercase tracking-tighter">${asn.title}</h3>
          <p class="text-sm text-gray-400 font-bold leading-relaxed">${asn.description}</p>
        </div>
        <!-- Action area: show submission status if submitted, otherwise show submit button -->
        <div class="pt-6 border-t border-gray-50 flex items-center justify-between mt-auto">
          ${submission
            ? this.renderSubmissionStatus(submission)
            : this.renderSubmissionButton(asn.id, asn.title)
          }
        </div>
      </div>
    `;
  }

  /**
   * Renders the submission status display (graded or pending review).
   * Shows grade if available and any feedback from instructor.
   * @private
   * @param {Submission} sub - The submission object containing status, grade, and feedback
   * @returns {string} HTML markup for the submission status display
   */
  private renderSubmissionStatus(sub: Submission): string {
    // Determine badge styling based on submission status
    const statusColor =
      sub.status === "graded"
        ? "bg-green-500 text-white"
        : "bg-primary text-navy";
    // Return status badge with optional feedback message
    return `
      <div class="flex items-center space-x-4">
        <span class="px-4 py-2 ${statusColor} text-[10px] font-black uppercase rounded-xl">
          ${sub.status === "graded" ? `Graded: ${sub.grade}/100` : "Pending Review"}
        </span>
        <!-- Display feedback if instructor has provided comments -->
        ${sub.feedback ? `<p class="text-[10px] text-gray-400 italic">"${sub.feedback}"</p>` : ""}
      </div>
    `;
  }

  /**
   * Renders the submit button for assignments without submissions.
   * Escapes title attribute to prevent XSS vulnerabilities.
   * @private
   * @param {string} assignmentId - The ID of the assignment
   * @param {string} title - The title of the assignment
   * @returns {string} HTML markup for the submit button
   */
  private renderSubmissionButton(assignmentId: string, title: string): string {
    return `
      <button
        type="button"
        class="js-submit-assignment-btn px-8 py-4 bg-navy text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary transition-all shadow-lg hover:shadow-primary/20"
        data-assignment-id="${assignmentId}"
        data-assignment-title="${title.replace(/"/g, "&quot;")}"
      >
        Submit Work
      </button>
    `;
  }

  /**
   * Renders the empty state message when no assignments are available.
   * Provides guidance to enroll in courses.
   * @private
   * @static
   * @returns {string} HTML markup for the empty state
   */
  private static renderNoAssignments(): string {
    return `
      <div class="col-span-full py-20 text-center space-y-4">
        <!-- Icon placeholder -->
        <div class="h-20 w-20 bg-gray-100 rounded-3xl mx-auto flex items-center justify-center text-gray-400">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
        </div>
        <h3 class="text-xl font-black text-navy uppercase tracking-tight">No Assignments Yet</h3>
        <p class="text-gray-400 font-medium">Enroll in courses to see your assignments here.</p>
        <a href="student.html" class="inline-block px-8 py-3 bg-navy text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-primary transition-all">Explore Courses</a>
      </div>
    `;
  }

  /**
   * Displays a modal with the assignment submission form.
   * Attaches submit event listener to process the submission.
   * @private
   * @param {string} assignmentId - The ID of the assignment being submitted
   * @param {string} title - The title of the assignment (for display)
   * @returns {void}
   */
  private handleSubmitModal(assignmentId: string, title: string): void {
    // Display modal with submission form
    Modal.show(
      "Submit Assignment",
      StudentAssignmentsController.getSubmissionFormHTML(title)
    );

    // Attach form submit listener to handle assignment submission
    const submitForm = document.getElementById("submitForm") as HTMLFormElement | null;
    submitForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleAssignmentSubmit(assignmentId);
    });
  }

  /**
   * Generates HTML markup for the assignment submission form.
   * Includes textarea for student submission input.
   * @private
   * @static
   * @param {string} title - The assignment title to display in the form
   * @returns {string} HTML markup for the submission form
   */
  private static getSubmissionFormHTML(title: string): string {
    return `
      <form id="submitForm" class="space-y-6">
        <!-- Display assignment title -->
        <p class="text-sm text-gray-400 font-bold uppercase tracking-widest">Task: ${title}</p>
        <!-- Submission input area -->
        <div class="space-y-2">
          <label class="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Your Submission (Text or URL)</label>
          <textarea id="submitContent" required rows="5" class="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold resize-none"></textarea>
        </div>
        <!-- Submit button -->
        <button type="submit" class="w-full py-4 bg-navy text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary transition-all shadow-xl">Confirm Submission</button>
      </form>
    `;
  }

  /**
   * Processes assignment submission after form submission.
   * Validates content, submits to service, shows feedback, and refreshes the UI.
   * @private
   * @param {string} assignmentId - The ID of the assignment being submitted
   * @returns {void}
   */
  private handleAssignmentSubmit(assignmentId: string): void {
    // Extract and trim submission content from form
    const contentInput = document.getElementById("submitContent") as HTMLTextAreaElement | null;
    const content = contentInput?.value.trim();
    
    // Validate submission content and user authentication
    if (!content || !this.user) {
      Toast.show("Submission content is required.", "error");
      return;
    }
    
    // Submit assignment to service
    assignmentService.submitAssignment(this.user.id, assignmentId, content);
    Toast.show("Assignment submitted successfully!", "success");
    Modal.hide();
    
    // Refresh assignments data after brief delay to allow UI update
    // (instead of full page reload for better scalability)
    setTimeout(() => {
      this.loadStudentData().then(() => this.renderAssignments());
    }, 600);
  }

  /**
   * Registers global event handlers accessible from other modules.
   * Exposes the submit modal handler on the window object for external module coordination.
   * @private
   * @returns {void}
   */
  private registerGlobalHandlers(): void {
    // Expose modal handler globally for other modules to trigger submissions programmatically
    (window as any).openSubmitModal = this.handleSubmitModal;
  }
}

// ============================================================================
// Initialization: Set up the assignments page when DOM is ready
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  const controller = new StudentAssignmentsController();
  controller.init();
});
