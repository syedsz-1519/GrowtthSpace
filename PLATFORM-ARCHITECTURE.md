# 🎓 SAP Learning Hub - Professional Platform Architecture

**Version:** 2.0  
**Type:** Full-Stack Educational Platform  
**Status:** Architecture Defined - Ready for Implementation  
**Target Launch:** December 22, 2024

---

## 📋 TABLE OF CONTENTS

1. [System Overview](#system-overview)
2. [Architecture Diagram](#architecture-diagram)
3. [Technology Stack](#technology-stack)
4. [Application Structure](#application-structure)
5. [Feature Specifications](#feature-specifications)
6. [Database Schema](#database-schema)
7. [API Design](#api-design)
8. [Authentication Flow](#authentication-flow)
9. [Component Hierarchy](#component-hierarchy)
10. [Routing Structure](#routing-structure)
11. [State Management](#state-management)
12. [Implementation Roadmap](#implementation-roadmap)

---

## 1. SYSTEM OVERVIEW

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     USER INTERFACE LAYER                     │
├─────────────────────────────────────────────────────────────┤
│  PUBLIC ZONE (No Auth)        │  PROTECTED ZONE (Auth Req) │
│  - Landing Page               │  - Dashboard                │
│  - Course Overview            │  - Learning Paths           │
│  - Features Showcase          │  - Flashcards               │
│  - Login/Signup               │  - Scenarios                │
│                               │  - Progress Analytics       │
│                               │  - Profile Settings         │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                   APPLICATION LAYER (React)                  │
├─────────────────────────────────────────────────────────────┤
│  - React 18 + TypeScript                                    │
│  - React Router v6 (Routing)                                │
│  - Context API + Hooks (State Management)                   │
│  - TailwindCSS (Styling)                                    │
│  - Framer Motion (Animations)                               │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                    SERVICES LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  - Authentication Service (Firebase Auth)                    │
│  - Firestore Service (Database Operations)                   │
│  - Analytics Service (Progress Tracking)                     │
│  - Flashcard Service (Spaced Repetition)                     │
│  - Storage Service (User Data)                               │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND SERVICES (Firebase)               │
├─────────────────────────────────────────────────────────────┤
│  - Firebase Authentication (Email, Google, GitHub)           │
│  - Cloud Firestore (NoSQL Database)                          │
│  - Cloud Storage (Images, Assets)                            │
│  - Firebase Hosting (Deployment)                             │
│  - Cloud Functions (Optional - Serverless)                   │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                    DATA LAYER                                │
├─────────────────────────────────────────────────────────────┤
│  - Static Content (JSON)                                     │
│    - learningPaths.ts (120 topics, 450+ flashcards)         │
│    - flashcards.json (Q&A data)                              │
│    - scenarios.json (20+ scenarios)                          │
│  - Dynamic Content (Firestore)                               │
│    - User profiles                                           │
│    - Progress tracking                                       │
│    - Review history                                          │
│    - Achievements                                            │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. ARCHITECTURE DIAGRAM

### System Components

```
┌──────────────────────────────────────────────────────────────────┐
│                         CLIENT BROWSER                            │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐    │
│  │  PUBLIC PAGES  │  │  AUTH PAGES    │  │ PROTECTED APP  │    │
│  │                │  │                │  │                │    │
│  │ - Homepage     │  │ - Login        │  │ - Dashboard    │    │
│  │ - Courses      │  │ - Signup       │  │ - Flashcards   │    │
│  │ - Features     │  │ - Reset Pass   │  │ - Scenarios    │    │
│  │ - About        │  │                │  │ - Progress     │    │
│  └────────────────┘  └────────────────┘  └────────────────┘    │
│           │                   │                    │             │
│           └───────────────────┴────────────────────┘             │
│                             │                                    │
└─────────────────────────────┼────────────────────────────────────┘
                              │
                    ┌─────────▼─────────┐
                    │  React Router v6   │
                    │  (Route Management)│
                    └─────────┬──────────┘
                              │
                    ┌─────────▼─────────┐
                    │   Context Providers │
                    │                     │
                    │ - AuthContext      │
                    │ - LearningContext  │
                    │ - ProgressContext  │
                    └─────────┬──────────┘
                              │
              ┌───────────────┼───────────────┐
              │               │               │
      ┌───────▼──────┐ ┌─────▼─────┐ ┌──────▼──────┐
      │   Firebase   │ │  Firestore │ │   Storage   │
      │     Auth     │ │  Database  │ │   Service   │
      └──────────────┘ └────────────┘ └─────────────┘
              │               │               │
              └───────────────┼───────────────┘
                              │
                    ┌─────────▼─────────┐
                    │   Firebase Cloud   │
                    │                    │
                    │ - Authentication   │
                    │ - Firestore DB     │
                    │ - Cloud Storage    │
                    │ - Hosting          │
                    └────────────────────┘
```

---

## 3. TECHNOLOGY STACK

### Frontend Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **React** | UI Framework | 18.2+ |
| **TypeScript** | Type Safety | 5.0+ |
| **Vite** | Build Tool | 4.0+ |
| **React Router** | Routing | 6.20+ |
| **TailwindCSS** | Styling | 3.4+ |
| **Framer Motion** | Animations | 11.0+ |
| **Recharts** | Charts/Analytics | 2.10+ |
| **React Hook Form** | Form Management | 7.49+ |
| **Zod** | Validation | 3.22+ |
| **Lucide React** | Icons | 0.300+ |

### Backend Stack (Firebase)

| Service | Purpose |
|---------|---------|
| **Firebase Authentication** | User auth (Email, Google, GitHub) |
| **Cloud Firestore** | NoSQL database for user data |
| **Firebase Storage** | File storage (images, assets) |
| **Firebase Hosting** | Static site hosting |
| **Cloud Functions** | Serverless backend (optional) |
| **Firebase Analytics** | Usage tracking (optional) |

### Development Tools

| Tool | Purpose |
|------|---------|
| **ESLint** | Code linting |
| **Prettier** | Code formatting |
| **Git** | Version control |
| **GitHub** | Repository hosting |
| **VS Code** | IDE |

---

## 4. APPLICATION STRUCTURE

### Project Directory Structure

```
learning-hub/
├── public/
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── videos/
│   └── favicon.ico
│
├── src/
│   ├── App.tsx                     # Main app component
│   ├── main.tsx                    # Entry point
│   ├── index.css                   # Global styles
│   │
│   ├── components/                 # Reusable components
│   │   ├── common/                 # Common UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Spinner.tsx
│   │   │   └── Toast.tsx
│   │   │
│   │   ├── layout/                 # Layout components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── PageWrapper.tsx
│   │   │
│   │   ├── landing/                # Landing page components
│   │   │   ├── Hero.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── LearningPaths.tsx
│   │   │   ├── PreviewFlashcards.tsx
│   │   │   ├── Stats.tsx
│   │   │   └── CTA.tsx
│   │   │
│   │   ├── auth/                   # Auth components
│   │   │   ├── LoginForm.tsx
│   │   │   ├── SignupForm.tsx
│   │   │   ├── ResetPasswordForm.tsx
│   │   │   ├── SocialAuth.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   │
│   │   ├── dashboard/              # Dashboard components
│   │   │   ├── DashboardOverview.tsx
│   │   │   ├── ProgressCard.tsx
│   │   │   ├── StudyPlan.tsx
│   │   │   ├── RecentActivity.tsx
│   │   │   ├── QuickActions.tsx
│   │   │   └── Recommendations.tsx
│   │   │
│   │   ├── flashcards/             # Flashcard components
│   │   │   ├── FlashcardReview.tsx
│   │   │   ├── FlashcardCard.tsx
│   │   │   ├── FlashcardFilters.tsx
│   │   │   ├── FlashcardProgress.tsx
│   │   │   ├── ConfidenceRating.tsx
│   │   │   └── ReviewSchedule.tsx
│   │   │
│   │   ├── scenarios/              # Scenario components
│   │   │   ├── ScenarioList.tsx
│   │   │   ├── ScenarioCard.tsx
│   │   │   ├── ScenarioDetail.tsx
│   │   │   ├── ScenarioSteps.tsx
│   │   │   └── ScenarioChecklist.tsx
│   │   │
│   │   ├── progress/               # Progress components
│   │   │   ├── ProgressDashboard.tsx
│   │   │   ├── ProgressCharts.tsx
│   │   │   ├── LearningStreak.tsx
│   │   │   ├── Achievements.tsx
│   │   │   └── UpcomingReviews.tsx
│   │   │
│   │   └── profile/                # Profile components
│   │       ├── ProfileInfo.tsx
│   │       ├── ProfileSettings.tsx
│   │       ├── LearningPreferences.tsx
│   │       └── DataExport.tsx
│   │
│   ├── pages/                      # Page components
│   │   ├── public/                 # Public pages
│   │   │   ├── HomePage.tsx
│   │   │   ├── CoursesPage.tsx
│   │   │   ├── FeaturesPage.tsx
│   │   │   ├── AboutPage.tsx
│   │   │   └── NotFoundPage.tsx
│   │   │
│   │   ├── auth/                   # Auth pages
│   │   │   ├── LoginPage.tsx
│   │   │   ├── SignupPage.tsx
│   │   │   └── ResetPasswordPage.tsx
│   │   │
│   │   └── app/                    # Protected app pages
│   │       ├── DashboardPage.tsx
│   │       ├── LearningPathPage.tsx
│   │       ├── FlashcardsPage.tsx
│   │       ├── ScenariosPage.tsx
│   │       ├── ProgressPage.tsx
│   │       └── ProfilePage.tsx
│   │
│   ├── context/                    # React Context
│   │   ├── AuthContext.tsx         # Authentication state
│   │   ├── LearningContext.tsx     # Learning data state
│   │   ├── ProgressContext.tsx     # Progress tracking state
│   │   └── ThemeContext.tsx        # Theme state (optional)
│   │
│   ├── hooks/                      # Custom hooks
│   │   ├── useAuth.ts              # Auth operations
│   │   ├── useFlashcards.ts        # Flashcard operations
│   │   ├── useProgress.ts          # Progress tracking
│   │   ├── useSpacedRepetition.ts  # Spaced repetition logic
│   │   ├── useLocalStorage.ts      # Local storage
│   │   └── useFirestore.ts         # Firestore operations
│   │
│   ├── services/                   # Service layer
│   │   ├── firebase/               # Firebase services
│   │   │   ├── config.ts           # Firebase configuration
│   │   │   ├── auth.service.ts     # Auth operations
│   │   │   ├── firestore.service.ts# Firestore operations
│   │   │   └── storage.service.ts  # Storage operations
│   │   │
│   │   ├── flashcard.service.ts    # Flashcard logic
│   │   ├── progress.service.ts     # Progress calculations
│   │   ├── spaced-repetition.ts    # SR algorithm
│   │   └── analytics.service.ts    # Analytics tracking
│   │
│   ├── data/                       # Static data
│   │   ├── learningPaths.ts        # Learning path definitions
│   │   ├── flashcards.ts           # Flashcard data (from JSON)
│   │   ├── scenarios.ts            # Scenario data
│   │   ├── tcodes.ts               # T-code reference
│   │   └── constants.ts            # App constants
│   │
│   ├── types/                      # TypeScript types
│   │   ├── auth.types.ts           # Auth types
│   │   ├── flashcard.types.ts      # Flashcard types
│   │   ├── progress.types.ts       # Progress types
│   │   ├── user.types.ts           # User types
│   │   └── index.ts                # Type exports
│   │
│   ├── utils/                      # Utility functions
│   │   ├── date.utils.ts           # Date formatting
│   │   ├── string.utils.ts         # String manipulation
│   │   ├── validation.utils.ts     # Validation helpers
│   │   ├── calculation.utils.ts    # Math/stats calculations
│   │   └── constants.ts            # Constants
│   │
│   └── styles/                     # Additional styles
│       ├── animations.css          # Custom animations
│       └── components.css          # Component-specific styles
│
├── docs/                           # Documentation (existing)
│   ├── SAP-TOPICS-HIERARCHY.md
│   ├── flashcards/
│   ├── scenarios/
│   └── ...
│
├── .env.example                    # Environment variables template
├── .env.local                      # Local environment (gitignored)
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── firebase.json                   # Firebase configuration
├── .firebaserc                     # Firebase project config
└── README.md
```

---

## 5. FEATURE SPECIFICATIONS

### Feature 1: Public Landing Page

**Purpose:** Showcase platform, attract users, drive signups

**Components:**
1. **Hero Section**
   - Headline: "Master SAP EWM with AI-Powered Learning"
   - Subheadline: Value proposition
   - CTA: "Start Free" (→ Signup)
   - Hero animation/image

2. **Stats Section**
   - 120+ Topics
   - 85+ T-Codes
   - 450+ Flashcards
   - 20+ Scenarios

3. **Learning Paths Preview**
   - 3 cards (Foundation, Quick Start, Specialist)
   - Each shows: Duration, Level, Key outcomes
   - CTA: "Learn More" → Course detail

4. **Features Showcase**
   - Smart Flashcards (with animation)
   - Progress Tracking (chart preview)
   - Hands-On Scenarios (screenshot)
   - Mobile Friendly (responsive demo)

5. **Sample Flashcards**
   - 5 flashcards with flip animation
   - Teaser: "Unlock 450+ more"
   - CTA: "Sign Up to Continue"

6. **Social Proof**
   - Testimonial or statement
   - Trust badges

7. **Footer**
   - Links, copyright, contact

**Tech Implementation:**
- React components with Framer Motion animations
- Responsive TailwindCSS styling
- Lazy loading for performance
- SEO optimization

---

### Feature 2: Authentication System

**Purpose:** Secure user access, personalized experience

**Authentication Methods:**
1. **Email/Password**
   - Standard signup/login
   - Email verification
   - Password reset flow

2. **Social Authentication**
   - Google Sign-In
   - GitHub Sign-In
   - (Optional: LinkedIn, Microsoft)

**User Flow:**

```
Signup:
1. User enters email + password
2. Firebase creates account
3. Email verification sent (optional)
4. User redirected to dashboard
5. Welcome message shown

Login:
1. User enters credentials
2. Firebase validates
3. Auth token stored
4. User redirected to dashboard
5. Progress loaded

Password Reset:
1. User clicks "Forgot Password"
2. Enters email
3. Firebase sends reset link
4. User clicks link
5. Sets new password
```

**Security Features:**
- Password requirements (8+ chars, uppercase, number)
- Rate limiting on login attempts
- Secure token storage (httpOnly cookies)
- Session timeout (configurable)
- CSRF protection

**Tech Implementation:**
```typescript
// Firebase Auth Service
import { 
  getAuth, 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  signOut,
  sendPasswordResetEmail
} from 'firebase/auth';

class AuthService {
  async signup(email: string, password: string) { }
  async login(email: string, password: string) { }
  async loginWithGoogle() { }
  async loginWithGitHub() { }
  async logout() { }
  async resetPassword(email: string) { }
  getCurrentUser() { }
}
```

---

### Feature 3: Dashboard (Personalized Learning Hub)

**Purpose:** Central hub for learner, personalized experience

**Dashboard Sections:**

1. **Welcome Banner**
   ```
   "Welcome back, Syed! 👋"
   "Ready to continue your SAP EWM journey?"
   ```

2. **Current Progress Card**
   - Learning Path: EWM Specialist
   - Current Step: Step 3 of 12 (Warehouse Structure)
   - Progress: 25% complete
   - Flashcards: 50/450 reviewed
   - Scenarios: 2/20 completed
   - CTA: "Continue Learning"

3. **Today's Study Plan**
   - Review 20 flashcards (from spaced repetition)
   - Complete 1 scenario
   - Estimated time: 45 minutes
   - CTA: "Start Studying"

4. **Recent Activity**
   - Last flashcard reviewed: "What is FEFO?"
   - Last scenario: "iPhone Inbound Lab"
   - Learning streak: 🔥 7 days

5. **Quick Actions Grid**
   - 🃏 Study Flashcards
   - 📋 View Learning Path
   - 🎯 Practice Scenario
   - 📊 View Progress
   - 📚 T-Code Reference
   - ⚙️ Settings

6. **Recommended Next Steps**
   - Based on progress and SR algorithm
   - "Complete Step 3: Warehouse Structure"
   - "Review weak cards: Putaway Strategy"

**Dashboard Layout:**
```
┌────────────────────────────────────────────┐
│  Navbar (Logged In)                        │
├────────────────────────────────────────────┤
│  Welcome Banner                            │
├─────────────────┬──────────────────────────┤
│                 │                          │
│  Progress Card  │  Today's Study Plan      │
│  (Large)        │  (Medium)                │
│                 │                          │
├─────────────────┴──────────────────────────┤
│  Recent Activity                           │
├────────────────────────────────────────────┤
│  Quick Actions (6-grid)                    │
├────────────────────────────────────────────┤
│  Recommended Next Steps                    │
└────────────────────────────────────────────┘
```

**Tech Implementation:**
- Real-time data sync with Firestore
- Lazy loading for performance
- Skeleton loaders during fetch
- Error boundaries for resilience

---

### Feature 4: Interactive Flashcard Component

**Purpose:** Spaced repetition learning system

**Flashcard UI Features:**

1. **Filter Panel** (Left Sidebar)
   - By Learning Path (3 options)
   - By Difficulty (Beginner, Intermediate, Advanced)
   - By Topic (120 topics dropdown)
   - By T-Code (85+ codes)
   - By Review Status:
     - New (never reviewed)
     - Learning (< 3 reviews)
     - Review (due today)
     - Mastered (> 5 reviews, high confidence)

2. **Flashcard Display** (Center)
   - Card front: Question
   - Card back: Comprehensive answer
   - Flip animation (Framer Motion)
   - T-codes displayed prominently
   - Related topics links
   - Navigation: ← Previous | Next →
   - Keyboard shortcuts: Space (flip), ← → (navigate)

3. **Progress Bar** (Top)
   - Current: 50/450 cards
   - Session: 10/20 cards today
   - Time: 15 minutes elapsed

4. **Confidence Rating** (Bottom)
   - 🔴 Again (Hard) - Review in 1 day
   - 🟡 Good (Medium) - Review in 3 days
   - 🟢 Easy - Review in 7 days
   - Keyboard shortcuts: 1, 2, 3

**Spaced Repetition Algorithm:**

```typescript
interface ReviewSchedule {
  again: number;    // 1 day
  good: number;     // 3 days
  easy: number;     // 7 days
}

function calculateNextReview(
  confidence: 'again' | 'good' | 'easy',
  reviewCount: number
): Date {
  const intervals = {
    again: [1, 1, 1],              // Always 1 day
    good: [1, 3, 7, 14, 30],       // Progressive
    easy: [3, 7, 14, 30, 60, 90]   // Aggressive
  };
  
  const dayOffset = intervals[confidence][reviewCount] || 90;
  return new Date(Date.now() + dayOffset * 24 * 60 * 60 * 1000);
}
```

**Flashcard Data Model:**
```typescript
interface FlashcardReview {
  userId: string;
  flashcardId: string;
  reviewCount: number;
  confidence: 'again' | 'good' | 'easy';
  nextReviewDate: Date;
  lastReviewDate: Date;
  averageConfidence: number;
  totalTimeSpent: number;
}
```

**Tech Implementation:**
- Firestore for review history
- LocalStorage for session persistence
- Optimistic UI updates
- Background sync

---

### Feature 5: Progress Tracking (Charts & Analytics)

**Purpose:** Visualize learning progress, motivate learners

**Analytics Dashboard Sections:**

1. **Overview Stats Cards**
   ```
   ┌────────────┬────────────┬────────────┬────────────┐
   │ Total Hours│ Flashcards │ Scenarios  │ Streak     │
   │    25h     │  50/450    │   2/20     │  🔥 7 days │
   └────────────┴────────────┴────────────┴────────────┘
   ```

2. **Learning Path Progress** (Bar Chart)
   - X-axis: 12 steps
   - Y-axis: Completion %
   - Current step highlighted

3. **Daily Study Time** (Line Chart)
   - X-axis: Last 30 days
   - Y-axis: Minutes studied
   - Goal line (e.g., 60 min/day)

4. **Flashcard Review Calendar** (Heatmap)
   - GitHub-style contribution graph
   - Shows review frequency
   - Color intensity = review count

5. **Topic Mastery** (Radar Chart)
   - 16 topic areas as axes
   - Shows strength in each area
   - Based on flashcard confidence

6. **Achievements/Badges**
   - 🏆 First 10 Cards
   - 🏆 7-Day Streak
   - 🏆 Completed Foundation
   - 🏆 100 Cards Mastered
   - 🏆 Perfect Week
   - [Locked badges with requirements]

7. **Upcoming Reviews**
   - Tomorrow: 15 flashcards
   - This Week: 50 flashcards
   - Next Month: 100 flashcards

**Chart Library:**
- Recharts (React charting library)
- Responsive and interactive
- Custom tooltips
- Export capabilities

**Tech Implementation:**
```typescript
interface ProgressData {
  userId: string;
  totalHours: number;
  flashcardsReviewed: number;
  scenariosCompleted: number;
  currentStreak: number;
  longestStreak: number;
  dailyStudyTime: { date: string; minutes: number }[];
  topicMastery: { topic: string; score: number }[];
  achievements: Achievement[];
  upcomingReviews: { date: string; count: number }[];
}
```

---

### Feature 6: Scenario Viewer (Step-by-Step Execution)

**Purpose:** Hands-on practice with real-world scenarios

**Scenario List Page:**

```
┌─────────────────────────────────────────────┐
│  Scenarios (20)                             │
├─────────────────────────────────────────────┤
│  Filters: [ All | Beginner | Int | Adv ]   │
├─────────────────────────────────────────────┤
│  ┌─────────────────────────────────────┐   │
│  │ Scenario 1: Create Material Master   │   │
│  │ Difficulty: ⭐ Beginner              │   │
│  │ Time: 20 minutes                     │   │
│  │ Status: ✅ Completed                 │   │
│  │ [View Details]                       │   │
│  └─────────────────────────────────────┘   │
│  ┌─────────────────────────────────────┐   │
│  │ Scenario 2: iPhone Inbound Receipt   │   │
│  │ Difficulty: ⭐⭐ Intermediate         │   │
│  │ Time: 45 minutes                     │   │
│  │ Status: 🟡 In Progress               │   │
│  │ [Continue]                           │   │
│  └─────────────────────────────────────┘   │
│  ...                                        │
└─────────────────────────────────────────────┘
```

**Scenario Detail Page:**

```
┌─────────────────────────────────────────────┐
│  Scenario 2: iPhone Inbound Receipt         │
│  Difficulty: ⭐⭐ | Time: 45 min            │
├─────────────────────────────────────────────┤
│  Business Context:                          │
│  "Supplier ships 50 iPhones..."            │
│                                             │
│  Learning Objectives:                       │
│  • Post goods receipt (MIGO)               │
│  • Create handling units                    │
│  • Execute putaway                          │
├─────────────────────────────────────────────┤
│  Prerequisites:                             │
│  ✅ Complete Scenario 1                     │
│  ✅ Understand Material Master              │
├─────────────────────────────────────────────┤
│  Step-by-Step Guide:                        │
│                                             │
│  Step 1: Create Inbound Delivery            │
│  ┌─────────────────────────────────────┐   │
│  │ T-Code: /SCWM/INDLV                 │   │
│  │ Action: Create delivery for PO       │   │
│  │ [Screenshot/GIF]                     │   │
│  │ Expected Result: Delivery #1234      │   │
│  └─────────────────────────────────────┘   │
│  [ ] Mark as complete                       │
│                                             │
│  Step 2: Post Goods Receipt                 │
│  ┌─────────────────────────────────────┐   │
│  │ T-Code: MIGO                         │   │
│  │ Action: Post GR for delivery         │   │
│  │ [Screenshot/GIF]                     │   │
│  │ Expected: Material Document created  │   │
│  └─────────────────────────────────────┘   │
│  [ ] Mark as complete                       │
│                                             │
│  Step 3: ...                                │
├─────────────────────────────────────────────┤
│  Verification Checklist:                    │
│  [ ] Inbound delivery created               │
│  [ ] Goods receipt posted                   │
│  [ ] Warehouse task generated               │
│  [ ] HU assigned to bin                     │
├─────────────────────────────────────────────┤
│  Common Errors & Solutions:                 │
│  • Error: "No putaway task"                │
│    Solution: Check storage type config     │
├─────────────────────────────────────────────┤
│  Related Resources:                         │
│  🃏 5 related flashcards                   │
│  📋 T-Codes: /SCWM/INDLV, MIGO             │
│  📚 Topic: Inbound Processes               │
└─────────────────────────────────────────────┘
```

**Scenario Data Model:**
```typescript
interface Scenario {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // minutes
  businessContext: string;
  learningObjectives: string[];
  prerequisites: string[];
  steps: ScenarioStep[];
  verificationChecklist: ChecklistItem[];
  commonErrors: { error: string; solution: string }[];
  relatedFlashcards: string[];
  relatedTCodes: string[];
  relatedTopics: string[];
}

interface ScenarioStep {
  stepNumber: number;
  title: string;
  tCode: string;
  action: string;
  screenshot?: string;
  expectedResult: string;
  completed: boolean;
}
```

---

## 6. DATABASE SCHEMA (Firestore)

### Collections Structure

```
firestore/
│
├── users/                          # User profiles
│   └── {userId}/
│       ├── profile
│       │   ├── uid: string
│       │   ├── email: string
│       │   ├── displayName: string
│       │   ├── photoURL: string
│       │   ├── createdAt: timestamp
│       │   ├── lastLogin: timestamp
│       │   └── preferences: object
│       │
│       ├── progress/               # User progress
│       │   ├── currentPath: string
│       │   ├── currentStep: number
│       │   ├── completedSteps: string[]
│       │   ├── totalHours: number
│       │   ├── flashcardsReviewed: number
│       │   ├── scenariosCompleted: number
│       │   ├── currentStreak: number
│       │   ├── longestStreak: number
│       │   └── lastStudyDate: timestamp
│       │
│       ├── flashcardReviews/      # Flashcard review history
│       │   └── {flashcardId}/
│       │       ├── flashcardId: string
│       │       ├── reviewCount: number
│       │       ├── confidence: string
│       │       ├── nextReviewDate: timestamp
│       │       ├── lastReviewDate: timestamp
│       │       ├── averageConfidence: number
│       │       └── totalTimeSpent: number
│       │
│       ├── scenarioProgress/      # Scenario completion
│       │   └── {scenarioId}/
│       │       ├── scenarioId: string
│       │       ├── status: 'not-started' | 'in-progress' | 'completed'
│       │       ├── completedSteps: number[]
│       │       ├── startedAt: timestamp
│       │       └── completedAt: timestamp
│       │
│       ├── achievements/          # Earned achievements
│       │   └── {achievementId}/
│       │       ├── achievementId: string
│       │       ├── earnedAt: timestamp
│       │       └── progress: number
│       │
│       └── dailyActivity/         # Daily study log
│           └── {date}/
│               ├── date: string (YYYY-MM-DD)
│               ├── studyMinutes: number
│               ├── flashcardsReviewed: number
│               └── scenariosCompleted: number
│
├── learningPaths/                 # Static reference (optional in DB)
│   └── {pathId}/
│       ├── pathId: string
│       ├── name: string
│       ├── description: string
│       └── steps: array
│
├── flashcards/                    # Static reference (optional in DB)
│   └── {flashcardId}/
│       ├── flashcardId: string
│       ├── question: string
│       ├── answer: string
│       └── metadata: object
│
└── scenarios/                     # Static reference (optional in DB)
    └── {scenarioId}/
        ├── scenarioId: string
        ├── title: string
        └── content: object
```

### Firestore Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // User data
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId;
      
      // Subcollections
      match /{document=**} {
        allow read: if request.auth != null && request.auth.uid == userId;
        allow write: if request.auth != null && request.auth.uid == userId;
      }
    }
    
    // Public data (learning paths, flashcards, scenarios)
    match /learningPaths/{pathId} {
      allow read: if true;
      allow write: if false; // Admin only
    }
    
    match /flashcards/{flashcardId} {
      allow read: if true;
      allow write: if false; // Admin only
    }
    
    match /scenarios/{scenarioId} {
      allow read: if true;
      allow write: if false; // Admin only
    }
  }
}
```

---

## 7. API DESIGN (Service Layer)

### Authentication Service

```typescript
// src/services/firebase/auth.service.ts

export class AuthService {
  /**
   * Sign up with email and password
   */
  async signup(email: string, password: string, displayName: string): Promise<User> {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });
    await this.createUserProfile(userCredential.user);
    return userCredential.user;
  }

  /**
   * Login with email and password
   */
  async login(email: string, password: string): Promise<User> {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    await this.updateLastLogin(userCredential.user.uid);
    return userCredential.user;
  }

  /**
   * Login with Google
   */
  async loginWithGoogle(): Promise<User> {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    await this.createUserProfile(userCredential.user);
    return userCredential.user;
  }

  /**
   * Logout
   */
  async logout(): Promise<void> {
    await signOut(auth);
  }

  /**
   * Reset password
   */
  async resetPassword(email: string): Promise<void> {
    await sendPasswordResetEmail(auth, email);
  }

  /**
   * Get current user
   */
  getCurrentUser(): User | null {
    return auth.currentUser;
  }

  /**
   * Create initial user profile in Firestore
   */
  private async createUserProfile(user: User): Promise<void> {
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
        preferences: {
          dailyGoal: 60, // minutes
          notificationsEnabled: true,
          theme: 'light'
        }
      });
      
      // Initialize progress
      await setDoc(doc(db, 'users', user.uid, 'progress', 'main'), {
        currentPath: null,
        currentStep: 0,
        completedSteps: [],
        totalHours: 0,
        flashcardsReviewed: 0,
        scenariosCompleted: 0,
        currentStreak: 0,
        longestStreak: 0,
        lastStudyDate: null
      });
    }
  }

  /**
   * Update last login timestamp
   */
  private async updateLastLogin(userId: string): Promise<void> {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      lastLogin: serverTimestamp()
    });
  }
}
```

### Firestore Service

```typescript
// src/services/firebase/firestore.service.ts

export class FirestoreService {
  /**
   * Get user profile
   */
  async getUserProfile(userId: string): Promise<UserProfile> {
    const docRef = doc(db, 'users', userId);
    const docSnap = await getDoc(docRef);
    return docSnap.data() as UserProfile;
  }

  /**
   * Get user progress
   */
  async getUserProgress(userId: string): Promise<ProgressData> {
    const docRef = doc(db, 'users', userId, 'progress', 'main');
    const docSnap = await getDoc(docRef);
    return docSnap.data() as ProgressData;
  }

  /**
   * Update user progress
   */
  async updateProgress(userId: string, updates: Partial<ProgressData>): Promise<void> {
    const docRef = doc(db, 'users', userId, 'progress', 'main');
    await updateDoc(docRef, updates);
  }

  /**
   * Get flashcard review history
   */
  async getFlashcardReview(userId: string, flashcardId: string): Promise<FlashcardReview | null> {
    const docRef = doc(db, 'users', userId, 'flashcardReviews', flashcardId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data() as FlashcardReview) : null;
  }

  /**
   * Save flashcard review
   */
  async saveFlashcardReview(userId: string, flashcardId: string, review: FlashcardReview): Promise<void> {
    const docRef = doc(db, 'users', userId, 'flashcardReviews', flashcardId);
    await setDoc(docRef, review, { merge: true });
  }

  /**
   * Get due flashcards (spaced repetition)
   */
  async getDueFlashcards(userId: string): Promise<string[]> {
    const reviewsRef = collection(db, 'users', userId, 'flashcardReviews');
    const q = query(
      reviewsRef,
      where('nextReviewDate', '<=', Timestamp.now()),
      orderBy('nextReviewDate', 'asc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.id);
  }

  /**
   * Log daily activity
   */
  async logDailyActivity(userId: string, activity: DailyActivity): Promise<void> {
    const today = new Date().toISOString().split('T')[0];
    const docRef = doc(db, 'users', userId, 'dailyActivity', today);
    await setDoc(docRef, activity, { merge: true });
  }

  /**
   * Get daily activity history
   */
  async getDailyActivityHistory(userId: string, days: number = 30): Promise<DailyActivity[]> {
    const activityRef = collection(db, 'users', userId, 'dailyActivity');
    const q = query(activityRef, orderBy('date', 'desc'), limit(days));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data() as DailyActivity);
  }
}
```

### Progress Service

```typescript
// src/services/progress.service.ts

export class ProgressService {
  /**
   * Calculate overall progress percentage
   */
  calculateProgress(completedSteps: number, totalSteps: number): number {
    return Math.round((completedSteps / totalSteps) * 100);
  }

  /**
   * Calculate learning streak
   */
  calculateStreak(dailyActivity: DailyActivity[]): number {
    let streak = 0;
    const today = new Date().toISOString().split('T')[0];
    
    for (let i = 0; i < dailyActivity.length; i++) {
      const activityDate = dailyActivity[i].date;
      const expectedDate = new Date(Date.now() - i * 24 * 60 * 60 * 1000)
        .toISOString().split('T')[0];
      
      if (activityDate === expectedDate && dailyActivity[i].studyMinutes > 0) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  }

  /**
   * Calculate topic mastery scores
   */
  calculateTopicMastery(flashcardReviews: FlashcardReview[], flashcards: Flashcard[]): TopicMastery[] {
    const topicScores = new Map<string, { total: number; mastered: number }>();
    
    flashcardReviews.forEach(review => {
      const flashcard = flashcards.find(f => f.id === review.flashcardId);
      if (!flashcard) return;
      
      const topic = flashcard.topic;
      if (!topicScores.has(topic)) {
        topicScores.set(topic, { total: 0, mastered: 0 });
      }
      
      const score = topicScores.get(topic)!;
      score.total++;
      if (review.averageConfidence >= 0.8) {
        score.mastered++;
      }
    });
    
    return Array.from(topicScores.entries()).map(([topic, scores]) => ({
      topic,
      score: (scores.mastered / scores.total) * 100
    }));
  }

  /**
   * Get recommended next steps
   */
  getRecommendations(progress: ProgressData, flashcardReviews: FlashcardReview[]): Recommendation[] {
    const recommendations: Recommendation[] = [];
    
    // Recommend continuing current step
    if (progress.currentStep) {
      recommendations.push({
        type: 'continue-step',
        title: `Continue Step ${progress.currentStep}`,
        description: 'Pick up where you left off',
        priority: 1
      });
    }
    
    // Recommend reviewing weak cards
    const weakCards = flashcardReviews.filter(r => r.averageConfidence < 0.5);
    if (weakCards.length > 0) {
      recommendations.push({
        type: 'review-weak',
        title: `Review ${weakCards.length} weak flashcards`,
        description: 'Strengthen your knowledge',
        priority: 2
      });
    }
    
    // Recommend due reviews
    const dueCards = flashcardReviews.filter(r => 
      r.nextReviewDate <= new Date()
    );
    if (dueCards.length > 0) {
      recommendations.push({
        type: 'due-reviews',
        title: `${dueCards.length} flashcards due for review`,
        description: 'Keep your knowledge fresh',
        priority: 3
      });
    }
    
    return recommendations.sort((a, b) => a.priority - b.priority);
  }
}
```

### Spaced Repetition Service

```typescript
// src/services/spaced-repetition.ts

export class SpacedRepetitionService {
  /**
   * Calculate next review date based on confidence and review history
   */
  calculateNextReview(
    confidence: 'again' | 'good' | 'easy',
    reviewCount: number,
    previousInterval: number = 1
  ): { nextReviewDate: Date; interval: number } {
    let interval: number;
    
    switch (confidence) {
      case 'again':
        interval = 1; // Always review tomorrow
        break;
      case 'good':
        // Progressive intervals: 1, 3, 7, 14, 30, 60 days
        const goodIntervals = [1, 3, 7, 14, 30, 60, 90];
        interval = goodIntervals[Math.min(reviewCount, goodIntervals.length - 1)];
        break;
      case 'easy':
        // Aggressive intervals: 3, 7, 14, 30, 60, 90, 180 days
        const easyIntervals = [3, 7, 14, 30, 60, 90, 180];
        interval = easyIntervals[Math.min(reviewCount, easyIntervals.length - 1)];
        break;
    }
    
    const nextReviewDate = new Date(Date.now() + interval * 24 * 60 * 60 * 1000);
    
    return { nextReviewDate, interval };
  }

  /**
   * Calculate average confidence score
   */
  calculateAverageConfidence(reviews: { confidence: string }[]): number {
    if (reviews.length === 0) return 0;
    
    const confidenceValues = { again: 0, good: 0.5, easy: 1 };
    const sum = reviews.reduce((acc, review) => 
      acc + (confidenceValues[review.confidence as keyof typeof confidenceValues] || 0), 0
    );
    
    return sum / reviews.length;
  }

  /**
   * Determine if card is mastered
   */
  isMastered(reviewCount: number, averageConfidence: number): boolean {
    return reviewCount >= 5 && averageConfidence >= 0.8;
  }

  /**
   * Get cards due for review today
   */
  getDueCards(flashcardReviews: FlashcardReview[]): FlashcardReview[] {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return flashcardReviews.filter(review => 
      review.nextReviewDate <= today
    );
  }

  /**
   * Get new cards (never reviewed)
   */
  getNewCards(allFlashcards: Flashcard[], flashcardReviews: FlashcardReview[], limit: number = 20): Flashcard[] {
    const reviewedIds = new Set(flashcardReviews.map(r => r.flashcardId));
    return allFlashcards
      .filter(card => !reviewedIds.has(card.id))
      .slice(0, limit);
  }
}
```

---

## 8. AUTHENTICATION FLOW

### User Journey Diagrams

**Signup Flow:**
```
┌─────────┐
│  User   │
└────┬────┘
     │
     ▼
┌────────────────┐
│ Click "Sign Up"│
└────┬───────────┘
     │
     ▼
┌──────────────────┐      ┌──────────────────┐
│ Signup Form      │  OR  │ Social Auth      │
│ - Email          │      │ - Google         │
│ - Password       │      │ - GitHub         │
│ - Name           │      │                  │
└────┬─────────────┘      └────┬─────────────┘
     │                          │
     ▼                          ▼
┌────────────────────────────────┐
│ Firebase Authentication        │
│ Creates User Account           │
└────┬───────────────────────────┘
     │
     ▼
┌────────────────────────────────┐
│ Create Firestore User Profile  │
│ - Profile data                 │
│ - Initial progress             │
│ - Preferences                  │
└────┬───────────────────────────┘
     │
     ▼
┌────────────────────────────────┐
│ Redirect to Dashboard          │
│ Show Welcome Message           │
└────────────────────────────────┘
```

**Login Flow:**
```
┌─────────┐
│  User   │
└────┬────┘
     │
     ▼
┌────────────────┐
│ Click "Login"  │
└────┬───────────┘
     │
     ▼
┌──────────────────┐      ┌──────────────────┐
│ Login Form       │  OR  │ Social Auth      │
│ - Email          │      │ - Google         │
│ - Password       │      │ - GitHub         │
└────┬─────────────┘      └────┬─────────────┘
     │                          │
     ▼                          ▼
┌────────────────────────────────┐
│ Firebase Authentication        │
│ Validates Credentials          │
└────┬───────────────────────────┘
     │
     ├── Success
     │   ├─▶ Store Auth Token
     │   ├─▶ Load User Profile
     │   ├─▶ Load Progress Data
     │   └─▶ Redirect to Dashboard
     │
     └── Failure
         └─▶ Show Error Message
```

**Protected Route Flow:**
```
┌────────────────┐
│ User Navigates │
│ to /dashboard  │
└────┬───────────┘
     │
     ▼
┌────────────────────────┐
│ Check Authentication   │
│ (ProtectedRoute HOC)   │
└────┬───────────────────┘
     │
     ├── Authenticated
     │   └─▶ Render Dashboard
     │
     └── Not Authenticated
         └─▶ Redirect to /login
```

---

## 9. COMPONENT HIERARCHY

### App Component Tree

```
App.tsx
│
├── Router
│   │
│   ├── Public Routes (No Auth Required)
│   │   ├── HomePage
│   │   │   ├── Navbar (public)
│   │   │   ├── Hero
│   │   │   ├── Features
│   │   │   ├── LearningPaths
│   │   │   ├── PreviewFlashcards
│   │   │   ├── Stats
│   │   │   ├── CTA
│   │   │   └── Footer
│   │   │
│   │   ├── CoursesPage
│   │   │   ├── Navbar (public)
│   │   │   ├── CourseList
│   │   │   │   └── CourseCard (x3)
│   │   │   └── Footer
│   │   │
│   │   ├── FeaturesPage
│   │   │   ├── Navbar (public)
│   │   │   ├── FeatureShowcase
│   │   │   └── Footer
│   │   │
│   │   └── AboutPage
│   │       ├── Navbar (public)
│   │       ├── AboutContent
│   │       └── Footer
│   │
│   ├── Auth Routes
│   │   ├── LoginPage
│   │   │   ├── LoginForm
│   │   │   └── SocialAuth
│   │   │
│   │   ├── SignupPage
│   │   │   ├── SignupForm
│   │   │   └── SocialAuth
│   │   │
│   │   └── ResetPasswordPage
│   │       └── ResetPasswordForm
│   │
│   └── Protected Routes (Auth Required)
│       ├── DashboardLayout
│       │   ├── Navbar (authenticated)
│       │   ├── Sidebar
│       │   └── MainContent
│       │       │
│       │       ├── DashboardPage
│       │       │   ├── WelcomeBanner
│       │       │   ├── ProgressCard
│       │       │   ├── StudyPlan
│       │       │   ├── RecentActivity
│       │       │   ├── QuickActions
│       │       │   └── Recommendations
│       │       │
│       │       ├── LearningPathPage
│       │       │   ├── PathHeader
│       │       │   ├── ProgressBar
│       │       │   ├── StepList
│       │       │   │   └── StepCard (x12)
│       │       │   └── PathSidebar
│       │       │
│       │       ├── FlashcardsPage
│       │       │   ├── FilterPanel
│       │       │   ├── FlashcardReview
│       │       │   │   ├── FlashcardCard
│       │       │   │   ├── ProgressBar
│       │       │   │   ├── Navigation
│       │       │   │   └── ConfidenceRating
│       │       │   └── ReviewSchedule
│       │       │
│       │       ├── ScenariosPage
│       │       │   ├── ScenarioFilters
│       │       │   ├── ScenarioList
│       │       │   │   └── ScenarioCard (x20)
│       │       │   └── ScenarioDetail
│       │       │       ├── Context
│       │       │       ├── Steps
│       │       │       ├── Checklist
│       │       │       └── Resources
│       │       │
│       │       ├── ProgressPage
│       │       │   ├── OverviewStats
│       │       │   ├── ProgressCharts
│       │       │   │   ├── BarChart
│       │       │   │   ├── LineChart
│       │       │   │   ├── Heatmap
│       │       │   │   └── RadarChart
│       │       │   ├── Achievements
│       │       │   └── UpcomingReviews
│       │       │
│       │       └── ProfilePage
│       │           ├── ProfileInfo
│       │           ├── ProfileSettings
│       │           ├── LearningPreferences
│       │           └── DataExport
│       │
│       └── Footer
│
└── Context Providers
    ├── AuthContext
    ├── LearningContext
    ├── ProgressContext
    └── ThemeContext (optional)
```

---

## 10. ROUTING STRUCTURE

### Route Configuration

```typescript
// src/App.tsx

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LearningProvider>
          <ProgressProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/about" element={<AboutPage />} />
              
              {/* Auth Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              
              {/* Protected Routes */}
              <Route path="/app" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
                <Route index element={<Navigate to="/app/dashboard" replace />} />
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="paths/:pathId" element={<LearningPathPage />} />
                <Route path="flashcards" element={<FlashcardsPage />} />
                <Route path="scenarios" element={<ScenariosPage />} />
                <Route path="scenarios/:scenarioId" element={<ScenarioDetailPage />} />
                <Route path="progress" element={<ProgressPage />} />
                <Route path="profile" element={<ProfilePage />} />
              </Route>
              
              {/* 404 */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </ProgressProvider>
        </LearningProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
```

### URL Structure

```
PUBLIC URLS:
/                       - Homepage
/courses                - Course catalog
/features               - Feature showcase
/about                  - About page

AUTH URLS:
/login                  - Login page
/signup                 - Signup page
/reset-password         - Password reset

PROTECTED URLS:
/app/dashboard          - Main dashboard
/app/paths/:pathId      - Learning path detail
/app/flashcards         - Flashcard study mode
/app/scenarios          - Scenario list
/app/scenarios/:id      - Scenario detail
/app/progress           - Progress analytics
/app/profile            - User profile
```

---

## 11. STATE MANAGEMENT

### Context Architecture

**AuthContext:**
```typescript
// src/context/AuthContext.tsx

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  signup: (email: string, password: string, name: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithGitHub: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

export const AuthProvider: React.FC = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);
  
  // Implementation of methods...
  
  return (
    <AuthContext.Provider value={{ user, loading, error, signup, login, ... }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
```

**LearningContext:**
```typescript
// src/context/LearningContext.tsx

interface LearningContextType {
  learningPaths: LearningPath[];
  flashcards: Flashcard[];
  scenarios: Scenario[];
  currentPath: LearningPath | null;
  setCurrentPath: (pathId: string) => void;
  getFlashcardsByTopic: (topic: string) => Flashcard[];
  getScenariosByDifficulty: (difficulty: string) => Scenario[];
}

export const LearningProvider: React.FC = ({ children }) => {
  const [learningPaths] = useState(LEARNING_PATHS_DATA);
  const [flashcards] = useState(FLASHCARDS_DATA);
  const [scenarios] = useState(SCENARIOS_DATA);
  const [currentPath, setCurrentPathState] = useState<LearningPath | null>(null);
  
  // Implementation...
  
  return (
    <LearningContext.Provider value={{ ... }}>
      {children}
    </LearningContext.Provider>
  );
};

export const useLearning = () => useContext(LearningContext);
```

**ProgressContext:**
```typescript
// src/context/ProgressContext.tsx

interface ProgressContextType {
  progress: ProgressData | null;
  flashcardReviews: FlashcardReview[];
  dailyActivity: DailyActivity[];
  loading: boolean;
  refreshProgress: () => Promise<void>;
  updateProgress: (updates: Partial<ProgressData>) => Promise<void>;
  logReview: (flashcardId: string, confidence: string) => Promise<void>;
  logActivity: (activity: Partial<DailyActivity>) => Promise<void>;
}

export const ProgressProvider: React.FC = ({ children }) => {
  const { user } = useAuth();
  const [progress, setProgress] = useState<ProgressData | null>(null);
  const [flashcardReviews, setFlashcardReviews] = useState<FlashcardReview[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if (user) {
      loadProgressData(user.uid);
    }
  }, [user]);
  
  // Implementation...
  
  return (
    <ProgressContext.Provider value={{ ... }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => useContext(ProgressContext);
```

---

## 12. IMPLEMENTATION ROADMAP

### Phase 1: Foundation (Days 1-3)
**Goal:** Set up project structure and core infrastructure

**Tasks:**
1. ✅ Initialize Firebase project
2. ✅ Configure Firebase Auth, Firestore, Hosting
3. ✅ Create project directory structure
4. ✅ Set up routing (React Router v6)
5. ✅ Create context providers (Auth, Learning, Progress)
6. ✅ Install dependencies (Framer Motion, Recharts, etc.)

**Deliverables:**
- Firebase project configured
- Project structure established
- Routing framework in place
- Context architecture ready

---

### Phase 2: Public Pages (Days 4-6)
**Goal:** Build public-facing landing pages

**Tasks:**
1. Create HomePage with all sections
   - Hero with animation
   - Features showcase
   - Learning paths preview
   - Sample flashcards
   - Stats section
   - CTA sections
2. Create CoursesPage
3. Create FeaturesPage
4. Create AboutPage
5. Build Navbar (public version)
6. Build Footer
7. Add animations (Framer Motion)
8. Responsive design

**Deliverables:**
- Complete public landing site
- SEO-optimized pages
- Smooth animations
- Mobile-responsive design

---

### Phase 3: Authentication (Days 7-8)
**Goal:** Implement user authentication

**Tasks:**
1. Create LoginPage & LoginForm
2. Create SignupPage & SignupForm
3. Create ResetPasswordPage
4. Implement SocialAuth component
5. Build AuthService
6. Create ProtectedRoute HOC
7. Implement AuthContext
8. Add form validation (Zod + React Hook Form)
9. Error handling and user feedback

**Deliverables:**
- Working authentication system
- Email/Password auth
- Google & GitHub auth
- Password reset flow
- Protected routes

---

### Phase 4: Dashboard (Days 9-10)
**Goal:** Build personalized dashboard

**Tasks:**
1. Create DashboardLayout (Navbar, Sidebar)
2. Build DashboardPage
   - WelcomeBanner
   - ProgressCard
   - StudyPlan
   - RecentActivity
   - QuickActions
   - Recommendations
3. Implement FirestoreService
4. Load user progress data
5. Create ProgressContext
6. Real-time data sync

**Deliverables:**
- Complete personalized dashboard
- Real-time progress updates
- User-specific recommendations

---

### Phase 5: Flashcard System (Days 11-13)
**Goal:** Build interactive flashcard learning system

**Tasks:**
1. Create FlashcardsPage
2. Build FlashcardReview component
   - Card flip animation
   - Navigation
   - Keyboard shortcuts
3. Build FilterPanel
4. Build ConfidenceRating component
5. Implement SpacedRepetitionService
6. Create FlashcardService
7. Save review history to Firestore
8. Calculate next review dates
9. Progress tracking

**Deliverables:**
- Interactive flashcard UI
- Spaced repetition algorithm
- Review history tracking
- Filter and search functionality

---

### Phase 6: Scenarios (Days 14-15)
**Goal:** Build scenario viewer and execution tracker

**Tasks:**
1. Create ScenariosPage
2. Build ScenarioList & ScenarioCard
3. Create ScenarioDetailPage
   - Business context
   - Step-by-step guide
   - Verification checklist
   - Resources section
4. Implement scenario progress tracking
5. Save completion state to Firestore

**Deliverables:**
- Scenario list page
- Detailed scenario viewer
- Progress tracking
- Checklist functionality

---

### Phase 7: Progress Analytics (Days 16-18)
**Goal:** Build comprehensive progress dashboard

**Tasks:**
1. Create ProgressPage
2. Build OverviewStats component
3. Implement ProgressCharts
   - Bar chart (learning path progress)
   - Line chart (daily study time)
   - Heatmap (review calendar)
   - Radar chart (topic mastery)
4. Build Achievements component
5. Build UpcomingReviews component
6. Implement ProgressService
7. Calculate all analytics metrics

**Deliverables:**
- Complete analytics dashboard
- Multiple chart types
- Achievement system
- Upcoming reviews visibility

---

### Phase 8: Profile & Settings (Day 19)
**Goal:** User profile and preferences

**Tasks:**
1. Create ProfilePage
2. Build ProfileInfo component
3. Build ProfileSettings
4. Build LearningPreferences
5. Build DataExport component
6. Update user preferences in Firestore

**Deliverables:**
- User profile page
- Settings management
- Preference customization
- Data export functionality

---

### Phase 9: Polish & Optimization (Days 20-21)
**Goal:** Refine UX, performance, and responsiveness

**Tasks:**
1. Mobile responsiveness review
2. Performance optimization
   - Lazy loading
   - Code splitting
   - Image optimization
3. Accessibility audit (WCAG)
4. Error boundary implementation
5. Loading states and skeletons
6. Toast notifications
7. Smooth transitions
8. Bug fixing

**Deliverables:**
- Fully responsive design
- Optimized performance
- Accessible UI
- Polished user experience

---

### Phase 10: Testing & Launch (Day 22)
**Goal:** Final testing and production deployment

**Tasks:**
1. E2E testing (manual)
2. Cross-browser testing
3. Mobile device testing
4. Security audit
5. Firebase security rules review
6. Environment variables setup
7. Production build
8. Deploy to Firebase Hosting
9. Custom domain setup (optional)
10. Analytics integration (Google Analytics)

**Deliverables:**
- Production-ready application
- Deployed to Firebase
- Analytics tracking
- Documentation

---

## 🎯 FINAL DELIVERABLE SUMMARY

### Complete Platform Features

**Public Zone:**
✅ Landing page with hero, features, preview  
✅ Course catalog with 3 learning paths  
✅ Feature showcase with demos  
✅ About page  
✅ SEO optimization  

**Authentication:**
✅ Email/Password signup and login  
✅ Google Sign-In  
✅ GitHub Sign-In  
✅ Password reset  
✅ Secure token management  

**Protected Application:**
✅ Personalized dashboard  
✅ Learning path progression (29 steps)  
✅ Interactive flashcard system (450+ cards)  
✅ Spaced repetition algorithm  
✅ Scenario viewer (20+ scenarios)  
✅ Progress analytics with charts  
✅ Achievement system  
✅ User profile and settings  

**Technical:**
✅ React 18 + TypeScript  
✅ Firebase Auth + Firestore  
✅ TailwindCSS styling  
✅ Framer Motion animations  
✅ Recharts for analytics  
✅ Mobile-responsive design  
✅ Real-time data sync  
✅ Secure and scalable  

---

## 📊 TIMELINE OVERVIEW

```
Week 1 (Dec 2-8): Foundation & Public Pages
├── Day 1-2: ✅ Content extraction (COMPLETE)
├── Day 3: Firebase setup + project structure
├── Day 4-5: Public landing pages
└── Day 6: Authentication system

Week 2 (Dec 9-15): Core Features
├── Day 7-8: Dashboard
├── Day 9-11: Flashcard system
└── Day 12-13: Scenarios

Week 3 (Dec 16-22): Analytics & Launch
├── Day 14-16: Progress analytics
├── Day 17: Profile & settings
├── Day 18-20: Polish & optimization
└── Day 21-22: Testing & deployment 🚀

LAUNCH: December 22, 2024
```

---

## 🎓 READY TO START IMPLEMENTATION?

This architecture provides:
- ✅ Complete technical specification
- ✅ Detailed component hierarchy
- ✅ Database schema
- ✅ Service layer design
- ✅ Authentication flow
- ✅ State management architecture
- ✅ Implementation roadmap

**Next Step:** Start Phase 1 (Firebase setup) or Phase 2 (public pages)?

Let me know and I'll begin building! 🚀

