# Quick Start — Material Design 3 UI

## 🚀 Test the New Pages

### 1. Start Dev Server
```bash
npm run dev
```
Server runs at `http://localhost:3000`

---

## 2. Test Flow

### A. Landing Page (Public)
- Visit `http://localhost:3000`
- See homepage with Learning Hub branding
- Click "Get Started" → goes to sign up

### B. Sign Up / Login
- Click **Sign Up** button
- Enter email & password (Firebase Auth)
- Create account (saves to Firebase)
- Redirected to HomePage after signup ✅

### C. HomePage Dashboard (`/app/dashboard`)
**What to verify:**
- ✅ Header shows your name
- ✅ Hero banner with gradient + "Welcome back, [Name]"
- ✅ 3-month progress card shows 31% completion
- ✅ Stats grid shows 90 Days, 12 Weeks, 20+ Modules, 100+ Questions
- ✅ 3 Curriculum phase cards (Month 1 72%, Month 2 20%, Month 3 locked)
- ✅ Quick Resume card with "Continue Lesson" button
- ✅ **Interactive Checklist** — click checkboxes, they toggle ✓
- ✅ 6 Featured SAP Modules with progress bars
- ✅ Logout button (profile icon) in top-right

**Try:**
1. Check off a checklist item → counter updates
2. Scroll down → see all sections
3. Click nav links → navigate between pages

---

### D. All Modules Page (`/app/all-modules`)
**What to verify:**
- ✅ Header shows "Curriculum Directory • 12 SAP ERP Modules"
- ✅ 32% overall mastery KPI on right
- ✅ Search bar works (try typing "MM" or "EWM")
- ✅ Category filters (Finance, Logistics, Warehouse, Cross-Functional)
- ✅ Grid shows 6 modules:
  - FI (Financials) — 50%
  - CO (Controlling) — 30%
  - MM (Materials) — 65% ⭐
  - SD (Sales) — 45% ⭐
  - PP (Production) — 25%
  - EWM (Warehouse) — 15% ⭐

**Try:**
1. Click "Finance" filter → shows only FI & CO
2. Type "EWM" in search → filters to EWM only
3. Click "Open" on a module → goes to learning page (placeholder)
4. Progress rings animate on hover

---

### E. Practice Page (`/app/practice`)
**What to verify:**
- ✅ Header: "Practice Labs, T-Code Drills & Level 1 Mock Exams"
- ✅ 84% Mock Readiness KPI strip (left side)
- ✅ Practice mode tabs (T-Code Flashcards, **Scenario Quizzes** active, etc.)
- ✅ Left panel (7 cols):
  - Quiz question: "Which transaction code is used to monitor warehouse orders..."
  - 4 radio button options (default: /SCWM/MON selected)
  - "Check Answer" button
- ✅ Right panel (5 cols):
  - Hands-On Lab card (EWM Inbound & Putaway, 25 min)
  - Topic Accuracy breakdown (Warehouse 92%, Inbound 78%, RF 61%)

**Try:**
1. Click different radio options → selection changes
2. Click "Check Answer" → shows explanation box
3. Click "Check Answer" again → hides explanation
4. Lab card shows hover effect

---

### F. Progress Page (`/app/progress`)
**What to verify:**
- ✅ Personalized hero: "[Your Name]'s 90-Day Learning Progress"
- ✅ 12-day streak badge + July 15 target date
- ✅ 4 KPI stat cards:
  - Overall Completion: 38% (+6% this week)
  - Hours Logged: 42.5 hrs (avg 1.2 hrs/day)
  - Quizzes Passed: 14/18 (89% average)
  - EWM Readiness: Level 1 (inverse surface card)
- ✅ Monthly progress rings (3 columns):
  - Month 1: 72% complete
  - Month 2: 20% complete
  - Month 3: 0% (locked)
- ✅ Weekly velocity chart (5 bars):
  - W1-W4 in primary color
  - W5 (current) in tertiary color

**Try:**
1. Hover over stat cards → shadow effect
2. Watch progress ring animations
3. Weekly bars are proportional to hours

---

### G. Logout
- Click profile icon (top-right) → logout
- Redirects to login page
- Session cleared

---

## 3. Testing Checklist

**Core Pages:**
- [ ] HomePage loads, all sections visible
- [ ] AllModulesPage filters work (search + categories)
- [ ] PracticePage quiz options clickable
- [ ] ProgressPage stats display correctly
- [ ] User name shows in header on all pages
- [ ] Logout button works

**Interactive Elements:**
- [ ] Checklist toggles on HomePage
- [ ] Quiz radio buttons change on PracticePage
- [ ] "Check Answer" shows/hides explanation
- [ ] Module cards have hover effects
- [ ] Category filters update module list

**Navigation:**
- [ ] All nav links work
- [ ] Logout redirects to login
- [ ] Protected routes work (can't access without login)
- [ ] Back button works

**Styling:**
- [ ] Material Design 3 colors correct (blue primary, light surfaces)
- [ ] Responsive on mobile (try resizing browser)
- [ ] Icons display properly
- [ ] Typography looks clean

---

## 4. Browser DevTools Tips

### Check Console
```javascript
// View current user
firebase.auth().currentUser // Should show your email

// Check routing
window.location.pathname // Should show /app/dashboard, etc.
```

### Check Responsive Design
- Mobile: 375px width
- Tablet: 768px width
- Desktop: 1024px+ width

---

## 5. Common Issues & Fixes

**Issue:** Page blank after login
- **Fix:** Check console for errors, verify Firebase credentials in .env

**Issue:** Logout button doesn't work
- **Fix:** Make sure AuthContext is loading properly, check useAuth hook

**Issue:** Checklist doesn't save after page refresh
- **Fix:** This is expected (uses React state, not Firestore). To persist, need Firestore integration.

**Issue:** Icons don't show
- **Fix:** Check browser console, verify Material Symbols Outlined loaded from CDN

---

## 6. Next Steps After Testing

✅ All pages working locally?

**Then:**
1. Add Firebase Firestore to persist data:
   - User progress, checklist items, quiz answers
   - Module data, lessons, resources

2. Convert remaining pages (optional):
   - SAP Learning Page
   - SAP EWM Page
   - Notes Vault
   - Resources Library

3. Deploy to Vercel:
   - Add Firebase env vars
   - Set up custom domain
   - Enable auto-deployments from GitHub

---

## 7. File Locations

**New React Components:**
```
src/pages/
├── HomePage.tsx           ← Main dashboard
├── AllModulesPage.tsx     ← Module directory
├── PracticePage.tsx       ← Quiz & practice
├── ProgressPage.tsx       ← Analytics & tracking
```

**Styling:**
```
src/
├── index.css              ← Material Design 3 tokens + typography
└── App.tsx                ← Route definitions
```

**Documentation:**
```
├── MD3-CONVERSION-COMPLETE.md   ← Full technical details
└── QUICK-START-MD3.md           ← This file
```

---

## 8. Build & Deployment

**Local Build:**
```bash
npm run build
```
Output: `dist/` folder (ready for deployment)

**Deploy to Vercel:**
```bash
# Already configured! Just push to GitHub
git push origin main
# Vercel auto-deploys
```

---

**Happy Testing! 🎉**

Questions? Check `MD3-CONVERSION-COMPLETE.md` for technical details.
