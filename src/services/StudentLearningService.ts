import type { Course, Enrollment, Lesson, StudentLearningProfile } from "../interfaces.js";

const STORAGE_KEY = "dynashe_student_learning";

type ProfilesMap = Record<string, StudentLearningProfile>;

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function defaultProfile(): StudentLearningProfile {
  return {
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: "",
    weeklyActivity: [false, false, false, false, false, false, false],
  };
}

export class StudentLearningService {
  private loadProfiles(): ProfilesMap {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  private saveProfiles(profiles: ProfilesMap): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
  }

  private normalizeProfile(raw: Partial<StudentLearningProfile> | undefined): StudentLearningProfile {
    const base = defaultProfile();
    if (!raw) return base;
    const weekly =
      Array.isArray(raw.weeklyActivity) && raw.weeklyActivity.length === 7
        ? [...raw.weeklyActivity]
        : [...base.weeklyActivity];
    return {
      ...base,
      ...raw,
      weeklyActivity: weekly,
    };
  }

  public getProfile(userId: string): StudentLearningProfile {
    const profiles = this.loadProfiles();
    return this.normalizeProfile(profiles[userId]);
  }

  private setProfile(userId: string, profile: StudentLearningProfile): void {
    const profiles = this.loadProfiles();
    profiles[userId] = profile;
    this.saveProfiles(profiles);
  }

  /** Call on dashboard visit or lesson completion to maintain streaks. */
  public recordActivity(userId: string): StudentLearningProfile {
    const profile = this.getProfile(userId);
    const today = todayKey();
    const yesterday = yesterdayKey();

    let streak = profile.currentStreak;

    if (profile.lastActiveDate === today) {
      // already counted today
    } else if (profile.lastActiveDate === yesterday) {
      streak = Math.max(1, profile.currentStreak + 1);
    } else {
      streak = 1;
    }

    const weekly = [...profile.weeklyActivity];
    const dayIndex = (new Date().getDay() + 6) % 7; // Mon=0 … Sun=6
    weekly[dayIndex] = true;

    const updated: StudentLearningProfile = {
      ...profile,
      currentStreak: streak,
      longestStreak: Math.max(profile.longestStreak, streak),
      lastActiveDate: today,
      weeklyActivity: weekly,
    };

    this.setProfile(userId, updated);
    return updated;
  }

  public saveResumePoint(
    userId: string,
    courseId: string,
    lessonId: string,
    lessonTitle: string
  ): void {
    const profile = this.getProfile(userId);
    this.setProfile(userId, {
      ...profile,
      lastCourseId: courseId,
      lastLessonId: lessonId,
      lastLessonTitle: lessonTitle,
    });
  }

  public findNextLesson(course: Course, enrollment: Enrollment): Lesson | null {
    for (const mod of course.modules ?? []) {
      for (const lesson of mod.lessons ?? []) {
        if (!enrollment.completedLessons.includes(lesson.id)) {
          return lesson;
        }
      }
    }
    return course.modules?.[0]?.lessons?.[0] ?? null;
  }
}

export const studentLearningService = new StudentLearningService();
