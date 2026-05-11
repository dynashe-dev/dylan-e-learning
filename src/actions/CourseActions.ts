import type { Course } from "../interfaces.js";
import { courseService } from "../services/CourseService.js";

const DEFAULT_THUMBNAIL =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085";
const DEFAULT_CATEGORY = "General";

export class CourseActions {
  static createCourse(
    title: string,
    description: string,
    instructor: string,
    duration: string
  ): Course {
    return courseService.createCourse({
      title,
      description,
      instructor,
      duration,
      thumbnail: DEFAULT_THUMBNAIL,
      category: DEFAULT_CATEGORY,
    });
  }

  static updateCourse(
    id: string,
    title: string,
    description: string,
    instructor: string,
    duration: string
  ): Course | null {
    courseService.updateCourse(id, { title, description, instructor, duration });
    return courseService.getCourseById(id) ?? null;
  }

  static deleteCourse(id: string): boolean {
    if (!courseService.getCourseById(id)) {
      return false;
    }
    courseService.deleteCourse(id);
    return true;
  }
}
