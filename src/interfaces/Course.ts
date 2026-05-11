/**
 * Canonical Course structure. 
 * Extend for future scalability: metadata, lessons, progress, tags, etc.
 * Use type aliases for stricter certain attribute patterns.
 */

export type CourseId = string;

/** Instructor details can be expanded into an object in the future. */
export type Instructor = string;

/** Recommend storing duration in an ISO 8601 "PT2H30M" format for flexibility. */
export type CourseDuration = string;

export interface Course {
  /** Unique identifier (UUID or nanoid recommended). */
  id: CourseId;
  /** Human-friendly unique title. */
  title: string;

  /** Markdown (or HTML) content supported. Can refactor to module/sections structure. */
  description: string;

  /** Link to future instructor profiles (object/ID), supports migration. */
  instructor: Instructor;

  /** Course length (eg. "2h 30m"). Future: numeric, ISO-8601, module-level. */
  duration: CourseDuration;

  /** Timestamp for auditing. */
  createdAt?: string;
  updatedAt?: string;

  /** Tags, categories - for filtering/search/scalability. */
  tags?: string[];

  /** Optional image/thumbnail URL for richer lists. */
  thumbnailUrl?: string;

  /** Future extensibility: sections/modules/lessons, prerequisite course IDs, etc. */
  [key: string]: unknown;
}
