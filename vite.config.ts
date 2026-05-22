import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  server: {
    port: 5173,
    open: true,
    hot: true,
  },
  build: {
    outDir: "dist",
    sourcemap: true,
    target: "ES2020",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        student: resolve(__dirname, "student.html"),
        login: resolve(__dirname, "login.html"),
        register: resolve(__dirname, "register.html"),
        assignments: resolve(__dirname, "assignments.html"),
        courseDetail: resolve(__dirname, "course-detail.html"),
        admin: resolve(__dirname, "admin.html"),
        instructor: resolve(__dirname, "instructor.html"),
      },
    },
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
});
