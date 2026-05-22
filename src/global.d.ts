declare global {
  interface Window {
    enrollCourse?: (courseId: string) => void;
    openAiTutor?: () => void;
    Toast?: {
      show: (message: string, type?: "success" | "error" | "info") => void;
    };
  }
}

export {};
