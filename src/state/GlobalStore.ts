import type { AppState, User, Course, Enrollment, Assignment, Submission } from "../interfaces.js";

const STORAGE_KEY = "dynashe_state";

export class GlobalStore {
  private static instance: GlobalStore;
  private state: AppState;

  private constructor() {
    this.state = this.loadState();
  }

  public static getInstance(): GlobalStore {
    if (!GlobalStore.instance) {
      GlobalStore.instance = new GlobalStore();
    }
    return GlobalStore.instance;
  }

  private loadState(): AppState {
    const data = localStorage.getItem(STORAGE_KEY);
    const defaultState: AppState = {
      users: [],
      courses: [],
      enrollments: [],
      assignments: [],
      submissions: [],
      currentUser: null,
    };

    if (!data) {
      // Migrate legacy data if exists
      this.migrateLegacyData(defaultState);
      return defaultState;
    }

    try {
      return { ...defaultState, ...JSON.parse(data) };
    } catch {
      return defaultState;
    }
  }

  private migrateLegacyData(state: AppState) {
    const usersJson = localStorage.getItem("users");
    const coursesJson = localStorage.getItem("courses");
    const currentUserJson = localStorage.getItem("currentUser");

    if (usersJson) state.users = JSON.parse(usersJson);
    if (coursesJson) state.courses = JSON.parse(coursesJson);
    if (currentUserJson) state.currentUser = JSON.parse(currentUserJson);
  }

  public save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
  }

  // --- User Methods ---
  public getUsers(): User[] { return this.state.users; }
  public addUser(user: User): void {
    this.state.users.push(user);
    this.save();
  }
  public updateUser(email: string, updates: Partial<User>): void {
    const index = this.state.users.findIndex(u => u.email === email);
    if (index !== -1) {
      this.state.users[index] = { ...this.state.users[index]!, ...updates };
      this.save();
    }
  }
  public getCurrentUser(): User | null { return this.state.currentUser; }
  public setCurrentUser(user: User | null): void {
    this.state.currentUser = user;
    this.save();
  }

  // --- Course Methods ---
  public getCourses(): Course[] { return this.state.courses; }
  public addCourse(course: Course): void {
    this.state.courses.push(course);
    this.save();
  }
  public updateCourse(id: string, updates: Partial<Course>): void {
    const index = this.state.courses.findIndex(c => c.id === id);
    if (index !== -1) {
      this.state.courses[index] = { ...this.state.courses[index]!, ...updates };
      this.save();
    }
  }
  public deleteCourse(id: string): void {
    this.state.courses = this.state.courses.filter(c => c.id !== id);
    this.save();
  }

  // --- Enrollment Methods ---
  public getEnrollments(): Enrollment[] { return this.state.enrollments; }
  public enrollStudent(userId: string, courseId: string): Enrollment {
    const enrollment: Enrollment = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      courseId,
      progress: 0,
      completedLessons: [],
      status: 'active',
      enrolledAt: new Date().toISOString()
    };
    this.state.enrollments.push(enrollment);
    this.save();
    return enrollment;
  }
  public updateEnrollment(id: string, updates: Partial<Enrollment>): void {
    const index = this.state.enrollments.findIndex(e => e.id === id);
    if (index !== -1) {
      this.state.enrollments[index] = { ...this.state.enrollments[index]!, ...updates };
      this.save();
    }
  }

  // --- Assignment & Submission Methods ---
  public getAssignments(): Assignment[] { return this.state.assignments; }
  public addAssignment(assignment: Assignment): void {
    this.state.assignments.push(assignment);
    this.save();
  }
  public getSubmissions(): Submission[] { return this.state.submissions; }
  public addSubmission(submission: Submission): void {
    this.state.submissions.push(submission);
    this.save();
  }
  public updateSubmission(id: string, updates: Partial<Submission>): void {
    const index = this.state.submissions.findIndex(s => s.id === id);
    if (index !== -1) {
      this.state.submissions[index] = { ...this.state.submissions[index]!, ...updates };
      this.save();
    }
  }
}

export const store = GlobalStore.getInstance();
