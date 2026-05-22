// Role-based types
export type UserRole = "admin" | "instructor" | "student";

// User entity
export interface User {
  id: string; // Unique ID (email or UUID)
  fullname: string;
  email: string;
  password: string;
  role: UserRole;
  avatar?: string;
}

// Course entity
export interface Lesson {
  id: string;
  title: string;
  duration: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  thumbnail: string;
  category: string;
  modules: Module[];
}

// Enrollment entity (Student <-> Course)
export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  progress: number; // 0-100
  completedLessons: string[]; // List of lesson IDs
  status: 'active' | 'completed';
  enrolledAt: string;
}

// Assignment entity
export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  dueDate: string;
}

// Submission entity
export interface Submission {
  id: string;
  assignmentId: string;
  userId: string;
  content: string; // Text or simulated file path
  submittedAt: string;
  grade?: number;
  gradeLabel?: 'A' | 'B' | 'C' | 'D' | 'F';
  feedback?: string;
  status: 'pending' | 'graded';
}

// Per-student learning analytics (local persistence)
export interface StudentLearningProfile {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  lastCourseId?: string;
  lastLessonId?: string;
  lastLessonTitle?: string;
  weeklyActivity: boolean[];
}

// App State
export interface AppState {
  users: User[];
  courses: Course[];
  enrollments: Enrollment[];
  assignments: Assignment[];
  submissions: Submission[];
  currentUser: User | null;
}
