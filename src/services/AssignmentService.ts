import { store } from "../state/GlobalStore.js";
import type { Assignment, Submission } from "../interfaces.js";

export class AssignmentService {
  constructor() {
    this.seedInitialAssignments();
  }

  private seedInitialAssignments() {
    const existing = store.getAssignments();
    if (existing.length === 0) {
      const initial: Assignment[] = [
        {
          id: "asgn1",
          courseId: "cs101",
          title: "Clean Code Principles",
          description: "Write a 500-word summary of the key principles from the 'Clean Code' book.",
          dueDate: "2026-05-01"
        },
        {
          id: "asgn2",
          courseId: "ds202",
          title: "Exploratory Data Analysis",
          description: "Perform EDA on the provided dataset and submit your findings.",
          dueDate: "2026-05-15"
        }
      ];
      initial.forEach(a => store.addAssignment(a));
    }
  }

  public getAssignmentsByCourse(courseId: string): Assignment[] {
    return store.getAssignments().filter(a => a.courseId === courseId);
  }

  public getAssignmentById(id: string): Assignment | undefined {
    return store.getAssignments().find(a => a.id === id);
  }

  public addAssignment(assignment: Assignment): void {
    store.addAssignment(assignment);
  }

  // Submission Logic
  public submitAssignment(userId: string, assignmentId: string, content: string): Submission {
    const submission: Submission = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      assignmentId,
      content,
      submittedAt: new Date().toISOString(),
      status: 'pending'
    };
    store.addSubmission(submission);
    return submission;
  }

  public getSubmissionsForUser(userId: string): Submission[] {
    return store.getSubmissions().filter(s => s.userId === userId);
  }

  public getSubmissionsForAssignment(assignmentId: string): Submission[] {
    return store.getSubmissions().filter(s => s.assignmentId === assignmentId);
  }

  public gradeSubmission(id: string, grade: number, feedback: string): void {
    const label = grade >= 90 ? 'A' : grade >= 80 ? 'B' : grade >= 70 ? 'C' : grade >= 60 ? 'D' : 'F';
    store.updateSubmission(id, {
      grade,
      gradeLabel: label as any,
      feedback,
      status: 'graded'
    });
  }

  public getAssignments(): Assignment[] {
    return store.getAssignments();
  }

  public getSubmission(userId: string, assignmentId: string): Submission | undefined {
    return store.getSubmissions().find(s => s.userId === userId && s.assignmentId === assignmentId);
  }
}

export const assignmentService = new AssignmentService();
