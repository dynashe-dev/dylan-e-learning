import { store } from "../state/GlobalStore.js";
import type { Course, Enrollment, Module, Lesson } from "../interfaces.js";

/**
 * Utils for ID generation, centralizes creation logic.
 */
function generateId(prefix: string = ""): string {
  return (prefix ? prefix + "_" : "") + Math.random().toString(36).substr(2, 9);
}

/**
 * CourseService handles all course-related operations (CRUD, enrollment, progress, etc.).
 * Scalable for future: async-ready, customizable seeding, extensible module/lesson structure.
 */
export class CourseService {
  /**
   * Optionally accept a config (for future expansion/mocking/testing).
   */
  constructor(/*config?: CourseServiceConfig*/) {
    this.seedInitialCourses();
  }

  /**
   * Seeds the course store with default courses if none exist.
   * Future: accept custom seeds, async loading, support for fetching from remote.
   */
  private seedInitialCourses(): void {
    if (store.getCourses().length > 0) return;

    const defaultCourses: Array<Omit<Course, 'id'>> = [
      {
        title: "Introduction to Software Engineering",
        description: "Master the fundamentals of software development, including design patterns and clean code.",
        instructor: "Eng. Camila",
        duration: "12 Weeks",
        thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
        category: "Software",
        modules: this.getDefaultModules(),
      },
      {
        title: "Data Science & AI Fundamentals",
        description: "Learn how to analyze complex data sets and build predictive models using machine learning.",
        instructor: "Dr. Smith",
        duration: "10 Weeks",
        thumbnail: "https://images.unsplash.com/photo-1551288049-bbda38a5f97b",
        category: "Data Science",
        modules: this.getDefaultModules(),
      }
    ];

    defaultCourses.forEach((courseSeed, idx) => {
      const course: Course = {
        ...courseSeed,
        id: idx === 0 ? "cs101" : "ds202", // For demo, but could use generateId('course')
      };
      store.addCourse(course);
    });
  }

  /**
   * Returns a template for default modules/lessons.
   * Scalable: Accept parameters later for dynamic modules, or move to config.
   */
  private getDefaultModules(): Module[] {
    return [
      {
        id: generateId("mod"),
        title: "Introduction",
        lessons: [
          { id: generateId("les"), title: "Welcome to the course", duration: "5m" },
          { id: generateId("les"), title: "Installation & Setup", duration: "15m" }
        ]
      },
      {
        id: generateId("mod"),
        title: "Core Concepts",
        lessons: [
          { id: generateId("les"), title: "Variables & Types", duration: "20m" },
          { id: generateId("les"), title: "Control Flow", duration: "25m" }
        ]
      }
    ];
  }

  /**
   * Fetch all courses (future: support pagination/filtering).
   */
  public getCourses(): Course[] {
    return store.getCourses();
  }

  /**
   * Fetch a course by its ID.
   */
  public getCourseById(id: string): Course | undefined {
    return store.getCourses().find(c => c.id === id);
  }

  /**
   * Add a new course to the store (expects complete course object).
   * Future: add validation, schema enforcement, or async logic.
   */
  public addCourse(course: Course): void {
    store.addCourse(course);
  }

  /**
   * Create a course from user input/payload, with generated ID and default modules.
   */
  public createCourse(payload: Omit<Course, "id" | "modules">, modules?: Module[]): Course {
    const newCourse: Course = {
      id: generateId("course"),
      ...payload,
      modules: modules ?? this.getDefaultModules(),
    };
    store.addCourse(newCourse);
    return newCourse;
  }

  /**
   * Update fields of a course by its ID.
   */
  public updateCourse(id: string, updates: Partial<Course>): void {
    store.updateCourse(id, updates);
  }

  /**
   * Delete a course by its ID.
   */
  public deleteCourse(id: string): void {
    store.deleteCourse(id);
    // Future: Cascade delete enrollments? Notify subscribers?
  }

  // --- Enrollment Methods ---

  /**
   * Enroll a user in a course (idempotent).
   * Returns existing or new Enrollment object.
   */
  public enrollStudent(userId: string, courseId: string): Enrollment {
    const existing = this.getEnrollment(userId, courseId);
    if (existing) return existing;

    // Future: Optionally validate user/course existence
    return store.enrollStudent(userId, courseId);
  }

  /**
   * Fetch a user's enrollment for a given course.
   */
  public getEnrollment(userId: string, courseId: string): Enrollment | undefined {
    return store.getEnrollments().find(e => e.userId === userId && e.courseId === courseId);
  }

  /**
   * List all courses a user is enrolled in.
   */
  public getUserEnrollments(userId: string): Enrollment[] {
    return store.getEnrollments().filter(e => e.userId === userId);
  }

  /**
   * Advances lesson completion for a user's enrollment.
   * Scalable: auto-calculate total lessons, update status, optionally accept completion date.
   */
  public updateProgress(enrollmentId: string, lessonId: string): void {
    const enrollment = store.getEnrollments().find(e => e.id === enrollmentId);
    if (!enrollment) return;

    if (!enrollment.completedLessons.includes(lessonId)) {
      const newCompleted = [...enrollment.completedLessons, lessonId];

      // Calculate total lessons dynamically
      const course = this.getCourseById(enrollment.courseId);
      const totalLessons = course
        ? course.modules?.reduce((sum, mod) => sum + (mod.lessons?.length || 0), 0)
        : 0;

      const progress = totalLessons > 0
        ? Math.min(100, Math.round((newCompleted.length / totalLessons) * 100))
        : 0;

      store.updateEnrollment(enrollmentId, {
        completedLessons: newCompleted,
        progress,
        status: progress === 100 ? "completed" : "active"
      });
    }
  }

  /**
   * Scalability hooks: placeholder for future methods (e.g., withdrawEnrollment, getCourseStats, import/export).
   */
  // public withdrawEnrollment(...) {...}
  // public getCourseStats(courseId: string) {...}
}

export const courseService = new CourseService();
