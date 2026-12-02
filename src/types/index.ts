// Flashcard Types
export interface Flashcard {
  id: string;
  subject: 'sap-ewm' | 'ai-ml' | 'arabic' | 'german';
  category: string;
  subcategory?: string;
  question: string;
  answer: string;
  explanation?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
  tcode?: string;
  relatedConcepts?: string[];
  practicalExample?: string;
}

// User Progress Types
export interface SubjectProgress {
  completedTopics: number;
  totalTopics: number;
  lastActivity: string | null;
}

export interface UserProgress {
  'sap-ewm': SubjectProgress;
  'ai-ml': SubjectProgress;
  'arabic': SubjectProgress;
  'german': SubjectProgress;
}

export interface FlashcardReview {
  flashcardId: string;
  lastReviewed: string;
  nextReview: string;
  easeFactor: number;
  interval: number;
  repetitions: number;
  quality: number; // 0-5 rating
}

// Learning Path Types
export interface LearningModule {
  id: string;
  subject: string;
  title: string;
  description: string;
  topics: string[];
  estimatedHours: number;
  prerequisites?: string[];
  resources?: string[];
}

// Scenario Types
export interface ScenarioStep {
  stepNumber: number;
  title: string;
  description: string;
  tcode?: string;
  screenshot?: string;
  tips?: string[];
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number;
  prerequisites: string[];
  steps: ScenarioStep[];
  learningObjectives: string[];
}

// User Profile Types
export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  createdAt: string;
  progress: UserProgress;
  achievements: string[];
  studyStreak: number;
  totalCardsReviewed: number;
}
