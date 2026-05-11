# DYNASHE E-LEARNING - Quick Start

## 🚀 Run the Project (3 Steps)

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser to http://localhost:5173
```

That's it! The app is now live on your local machine.

---

## 🧪 Quick Test Flow

### Step 1: Create an Account
1. Click "Get Started" on landing page
2. Fill registration form with:
   - Full Name: `Test User`
   - Email: `test@example.com` (can be fake)
   - Password: `password123`
3. Click "Create Account"
4. Redirected to login

### Step 2: Login
1. Use credentials from above
2. Click "Sign In"
3. Check "Remember Me" to test persistence
4. Redirected to **Student Dashboard**

### Step 3: Test Student Features
- View available courses
- Click "Open Course" to see modules
- View assignments
- Try enrolling in courses

### Step 4: Test Admin (Optional)
1. Register/Login with email: `admin@dynashe.com`
2. Redirected to **Admin Dashboard**
3. Create/Edit/Delete courses
4. Manage students
5. Grade assignments

### Step 5: Test Other Features
- Toggle dark mode (top-right button)
- Logout (profile menu)
- Test "Remember Me" (email auto-fills on login page)
- Google mock login button

---

## 📁 What Was Fixed

| Issue | Status |
|-------|--------|
| No dev server | ✅ Added Vite |
| Scripts not loading | ✅ Fixed HTML module imports |
| Event listeners not firing | ✅ Added DOMContentLoaded |
| Authentication broken | ✅ Fixed service exports |
| Routing issues | ✅ Updated route config |
| No landing page | ✅ Created index.ts |
| Module resolution | ✅ Vite configured |

---

## 🔑 Test Credentials

**Admin Account**
- Email: `admin@dynashe.com`
- Password: `anything` (you set it!)

**Student Account**
- Email: `student@example.com` (or any)
- Password: `anything` (you set it!)

> All accounts created during registration work. Email doesn't need to be real!

---

## 📚 Documentation

- **SETUP_GUIDE.md** - Full setup and features guide
- **FIXES_SUMMARY.md** - Detailed list of all fixes
- **planning.md** - Original project plan

---

## 🎯 Key Features Working

✅ Authentication (Login, Register, Logout)
✅ Role-based access (Admin vs Student dashboards)
✅ Courses (View, Enroll, View Details)
✅ Assignments (View, Submit)
✅ Admin panel (Manage courses, grade assignments)
✅ Dark mode with persistence
✅ Form validation
✅ Toast notifications
✅ Session persistence

---

## ⚙️ Build & Deploy

**Development**
```bash
npm run dev      # Start dev server
```

**Production**
```bash
npm run build    # Create optimized build in dist/
npm run preview  # Preview production build locally
```

---

## 📦 Project Structure

```
src/
├── login.ts, Register.ts, index.ts    # Page entry points
├── dashboard.ts, admin-dashboard.ts  # Dashboard pages
├── course-detail.ts, student-assignments.ts
├── services/     # Business logic (Auth, Course, Assignment)
├── state/        # Global store (singletone)
├── config/       # Routes and config
├── components/   # UI components (Toast, Modal)
├── utils/        # Helpers (validators, dom utils)
└── actions/      # Workflows
```

---

## 🐛 Troubleshooting

**Issue**: Blank page?
- Check browser console (F12)
- Ensure npm install completed
- Try different browser

**Issue**: Module not found?
- Clear browser cache (Ctrl+Shift+Del)
- Kill npm server, run `npm run dev` again

---

## ✨ Next Steps

Once familiar with the app:

1. **Test** - Try all features (login, courses, admin panel)
2. **Modify** - Edit pages, add features
3. **Deploy** - Build and publish to hosting service
4. **Backend** - Connect to real API instead of localStorage
5. **Analytics** - Add logging and monitoring

---

**Everything is ready to go! Enjoy the platform! 🎉**
