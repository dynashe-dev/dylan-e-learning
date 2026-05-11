import type { Course } from "../interfaces/Course.js";

/**
 * Key under which courses are stored in localStorage.
 * Placed in config for easier changes in the future.
 */
const STORAGE_KEYS = {
  COURSES: "courses",
};

/**
 * Utility methods for validating and migrating course data.
 */
class CourseRepositoryUtils {
  /**
   * Type guard to validate shape of Course object.
   */
  static isValidCourse(obj: unknown): obj is Course {
    return (
      typeof obj === "object" &&
      obj !== null &&
      typeof (obj as Course).id === "string" &&
      typeof (obj as Course).title === "string" &&
      typeof (obj as Course).description === "string" &&
      typeof (obj as Course).instructor === "string" &&
      typeof (obj as Course).duration === "string"
    );
  }

  /**
   * Sanitize an unknown array to valid Course[].
   */
  static sanitizeCourses(data: unknown): Course[] {
    if (!Array.isArray(data)) return [];
    return data.filter(this.isValidCourse);
  }
}

/**
 * Repository for all course CRUD storage logic.
 * Designed to scale for new features (search, batch ops, migrations).
 */
export class CourseRepository {
  /**
   * Fetch all courses. Returns [] if corrupt or missing.
   */
  static getAll(): Course[] {
    const raw = localStorage.getItem(STORAGE_KEYS.COURSES);
    if (!raw) return [];
    try {
      return CourseRepositoryUtils.sanitizeCourses(JSON.parse(raw));
    } catch {
      return [];
    }
  }

  /**
   * Get a single course by its id, or undefined.
   */
  static getById(courseId: string): Course | undefined {
    return this.getAll().find(course => course.id === courseId);
  }

  /**
   * Add a new course. Returns the updated courses array.
   */
  static addCourse(newCourse: Course): Course[] {
    const courses = this.getAll();
    courses.push(newCourse);
    this.saveAll(courses);
    return courses;
  }

  /**
   * Update an existing course by id. Returns the updated course or undefined.
   */
  static updateCourse(courseId: string, updates: Partial<Course>): Course | undefined {
    const courses = this.getAll();
    const idx = courses.findIndex(c => c.id === courseId);
    if (idx === -1) return undefined;
    courses[idx] = { ...courses[idx], ...updates };
    this.saveAll(courses);
    return courses[idx];
  }

  /**
   * Remove a course by its id. Returns true if removed.
   */
  static removeCourse(courseId: string): boolean {
    const courses = this.getAll();
    const next = courses.filter(course => course.id !== courseId);
    if (next.length === courses.length) return false;
    this.saveAll(next);
    return true;
  }

  /**
   * Store the given courses array in persistent storage.
   */
  static saveAll(courses: Course[]): void {
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
  }

  /**
   * Replace all courses. For batch/admin tools.
   * Alias for saveAll for semantic clarity.
   */
  static overwriteAll(courses: Course[]): void {
    this.saveAll(courses);
  }
}
