# 🎓 Multi-Subject Learning Platform - Complete Architecture

**Version:** 2.0  
**Subjects:** SAP EWM | AI & ML | Arabic | German  
**Status:** Complete Multi-Subject Architecture  
**Target Launch:** December 22, 2024

---

## 📋 TABLE OF CONTENTS

1. [Multi-Subject Overview](#multi-subject-overview)
2. [Subject Priority & Allocation](#subject-priority--allocation)
3. [AI & Machine Learning Path](#ai--machine-learning-path)
4. [Arabic Language Path](#arabic-language-path)
5. [German Language Path](#german-language-path)
6. [Cross-Subject Integration](#cross-subject-integration)
7. [Subject Selector UI](#subject-selector-ui)
8. [Unified Progress Tracking](#unified-progress-tracking)
9. [Implementation Timeline](#implementation-timeline)

---

## 1. MULTI-SUBJECT OVERVIEW

### Platform Vision

**"Your Personal Learning Hub - 4 Subjects, One Platform"**

```
┌─────────────────────────────────────────────────────────┐
│          SAP LEARNING HUB - MULTI-SUBJECT               │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐       │
│  │  SAP EWM   │  │   AI & ML  │  │   ARABIC   │       │
│  │  Priority  │  │   Priority  │  │  Priority  │       │
│  │    60%     │  │     25%     │  │     8%     │       │
│  │            │  │             │  │            │       │
│  │ 450+ Cards │  │  200+ Cards │  │ 150+ Cards │       │
│  │ 20 Scenar. │  │  15 Labs    │  │ Audio Sup. │       │
│  │ 85 T-Codes │  │  10 Project │  │ 500+ Words │       │
│  └────────────┘  └────────────┘  └────────────┘       │
│                                                          │
│  ┌────────────┐                                         │
│  │   GERMAN   │                                         │
│  │  Priority  │                                         │
│  │     7%     │                                         │
│  │            │                                         │
│  │ 150+ Cards │                                         │
│  │ Audio Sup. │                                         │
│  │ 500+ Words │                                         │
│  └────────────┘                                         │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 2. SUBJECT PRIORITY & ALLOCATION

### Learning Time Distribution (Weekly 40 hours)

```
┌─────────────────────────────────────────┐
│  WEEKLY TIME ALLOCATION (40 hours)      │
├─────────────────────────────────────────┤
│                                          │
│  SAP EWM:         24 hours (60%)        │
│  ████████████████████████████████████   │
│                                          │
│  AI & ML:         10 hours (25%)        │
│  ████████████████                        │
│                                          │
│  Arabic:          3 hours (8%)          │
│  █████                                   │
│                                          │
│  German:          3 hours (7%)          │
│  ████                                    │
│                                          │
└─────────────────────────────────────────┘

DAILY BREAKDOWN:
Monday-Friday (Weekdays):
├── SAP EWM: 4 hours
├── AI/ML: 1.5 hours
├── Arabic: 30 min
└── German: 30 min

Saturday:
├── SAP EWM: 2 hours
├── AI/ML: 2 hours
├── Arabic: 1 hour
└── German: 1 hour

Sunday:
├── Review & Planning: 1 hour
├── Arabic: 2 hours
└── German: 2 hours
```

---

## 3. AI & MACHINE LEARNING PATH

### 3.1 Learning Path Overview

**Duration:** 8 weeks (45 hours total)  
**Priority:** 25% of learning time  
**Target:** AI/ML Practitioner level

**Path Structure:**
```
AI & ML Learning Path (8 weeks)
│
├── Week 1-2: Fundamentals (6 hours)
│   ├── What is AI/ML?
│   ├── Types of learning (Supervised, Unsupervised, RL)
│   ├── ML workflow
│   └── Basic terminology
│
├── Week 3-4: Core Algorithms (8 hours)
│   ├── Decision Trees
│   ├── Random Forest
│   ├── Neural Networks basics
│   ├── Linear/Logistic Regression
│   └── K-Means Clustering
│
├── Week 5-6: Hands-On Projects (10 hours)
│   ├── House Price Prediction
│   ├── Email Spam Classifier
│   ├── Image Classification
│   ├── Sentiment Analysis
│   └── Customer Segmentation
│
└── Week 7-8: Advanced Topics (15 hours)
    ├── Deep Learning intro
    ├── CNNs for images
    ├── RNNs for sequences
    ├── Recommendation systems
    ├── Time series forecasting
    └── Model deployment
```

### 3.2 Topic Hierarchy (100+ Topics)

```
AI & ML Topics (100+)
│
├── 1. FOUNDATIONS (15 topics)
│   ├── AI-FUND-001: What is AI?
│   ├── AI-FUND-002: ML vs Deep Learning vs AI
│   ├── AI-FUND-003: Types of learning
│   ├── AI-FUND-004: Training vs Testing
│   ├── AI-FUND-005: Overfitting vs Underfitting
│   └── ... (10 more)
│
├── 2. SUPERVISED LEARNING (20 topics)
│   ├── AI-SUP-001: Linear Regression
│   ├── AI-SUP-002: Logistic Regression
│   ├── AI-SUP-003: Decision Trees
│   ├── AI-SUP-004: Random Forest
│   ├── AI-SUP-005: Support Vector Machines
│   └── ... (15 more)
│
├── 3. UNSUPERVISED LEARNING (15 topics)
│   ├── AI-UNSUP-001: K-Means Clustering
│   ├── AI-UNSUP-002: Hierarchical Clustering
│   ├── AI-UNSUP-003: PCA (Dimensionality Reduction)
│   ├── AI-UNSUP-004: Anomaly Detection
│   └── ... (11 more)
│
├── 4. NEURAL NETWORKS (20 topics)
│   ├── AI-NN-001: Perceptron
│   ├── AI-NN-002: Activation Functions
│   ├── AI-NN-003: Backpropagation
│   ├── AI-NN-004: CNN Architecture
│   ├── AI-NN-005: RNN & LSTM
│   └── ... (15 more)
│
├── 5. DEEP LEARNING (15 topics)
│   ├── AI-DL-001: CNNs for Image Classification
│   ├── AI-DL-002: Transfer Learning
│   ├── AI-DL-003: RNNs for Text
│   ├── AI-DL-004: GANs basics
│   └── ... (11 more)
│
└── 6. PRACTICAL ML (15 topics)
    ├── AI-PRAC-001: Data Preprocessing
    ├── AI-PRAC-002: Feature Engineering
    ├── AI-PRAC-003: Model Evaluation
    ├── AI-PRAC-004: Hyperparameter Tuning
    ├── AI-PRAC-005: Model Deployment
    └── ... (10 more)

TOTAL: 100+ Topics
```

### 3.3 Flashcard Structure (200+ Cards)

**Sample AI/ML Flashcards:**

```
Card AI-FUND-001:
Q: What is Machine Learning?
A: Machine Learning is a subset of AI that enables computers to learn 
   from data without being explicitly programmed. The system improves 
   its performance on a task through experience (data).
   
   Examples: Email spam detection, Netflix recommendations, 
   self-driving cars.
   
Keywords: ML, learning from data, AI subset
Difficulty: Beginner
Related: AI-FUND-002, AI-FUND-003

---

Card AI-SUP-003:
Q: Explain Decision Trees and when to use them.
A: Decision Tree is a supervised learning algorithm that splits data 
   based on feature values to make predictions. It creates a 
   tree-like structure where:
   - Each node = decision based on feature
   - Each branch = outcome of decision
   - Each leaf = prediction
   
   Use when:
   - Need interpretable model
   - Have categorical & numerical features
   - Don't mind overfitting risk
   
   Pros: Easy to visualize, no scaling needed
   Cons: Can overfit, unstable
   
Code Example: sklearn.tree.DecisionTreeClassifier()
Keywords: decision tree, supervised, classification
Difficulty: Intermediate
Related: AI-SUP-004 (Random Forest)

---

Card AI-NN-004:
Q: What is a Convolutional Neural Network (CNN) and what makes it 
   good for images?
A: CNN is a deep learning architecture designed for image data. 
   Special features:
   
   1. Convolutional layers: Extract features (edges, textures)
   2. Pooling layers: Reduce dimensions
   3. Fully connected layers: Final classification
   
   Why good for images:
   - Preserves spatial relationships
   - Learns hierarchical features
   - Translation invariant
   - Fewer parameters than fully-connected
   
   Examples: Image classification, object detection, face recognition
   
   Architecture: Conv → ReLU → Pool → Conv → ReLU → Pool → FC → Output
   
Keywords: CNN, convolutional, image classification
Difficulty: Advanced
Related: AI-DL-001, AI-DL-002
```

**Flashcard Distribution:**
- Fundamentals: 30 cards
- Supervised Learning: 40 cards
- Unsupervised Learning: 30 cards
- Neural Networks: 40 cards
- Deep Learning: 30 cards
- Practical ML: 30 cards

**TOTAL: 200+ Flashcards**

### 3.4 Hands-On Labs (15 Labs)

**Lab Structure:**

```
LAB 1: House Price Prediction (Linear Regression)
├── Objective: Predict house prices using features
├── Dataset: Boston Housing (or custom)
├── Tools: Python, pandas, scikit-learn, matplotlib
├── Steps:
│   1. Load data
│   2. Explore data (describe, visualize)
│   3. Prepare features (train/test split)
│   4. Train Linear Regression model
│   5. Evaluate (RMSE, R²)
│   6. Visualize predictions
├── Code: Jupyter Notebook provided
├── Expected Result: R² > 0.75
└── Related Flashcards: AI-SUP-001, AI-PRAC-001

LAB 2: Email Spam Classifier (Logistic Regression)
├── Objective: Classify emails as spam or not spam
├── Dataset: SMS Spam Collection
├── Tools: Python, scikit-learn, NLTK
├── Steps:
│   1. Load & explore data
│   2. Text preprocessing (tokenization, stopwords)
│   3. Feature extraction (TF-IDF)
│   4. Train Logistic Regression
│   5. Evaluate (accuracy, precision, recall, F1)
│   6. Test with custom emails
├── Code: Python script provided
├── Expected Result: Accuracy > 95%
└── Related Flashcards: AI-SUP-002, AI-PRAC-002

LAB 3: Image Classification (CNN with TensorFlow)
├── Objective: Classify images into categories
├── Dataset: CIFAR-10 or Fashion-MNIST
├── Tools: TensorFlow/Keras, NumPy
├── Steps:
│   1. Load & preprocess images
│   2. Build CNN architecture
│   3. Compile model (optimizer, loss)
│   4. Train model (epochs, batch size)
│   5. Evaluate on test set
│   6. Visualize predictions
├── Code: Jupyter Notebook
├── Expected Result: Accuracy > 70%
└── Related Flashcards: AI-NN-004, AI-DL-001

... (12 more labs)

TOTAL: 15 Hands-On Labs
```

**Lab Categories:**
- Regression: 3 labs
- Classification: 4 labs
- Clustering: 2 labs
- Neural Networks: 3 labs
- Deep Learning: 2 labs
- Real-World Projects: 1 capstone lab

### 3.5 AI/ML Resources

**Code Libraries:**
- Python 3.8+
- NumPy, Pandas (data manipulation)
- Matplotlib, Seaborn (visualization)
- scikit-learn (ML algorithms)
- TensorFlow/Keras (deep learning)
- Jupyter Notebook (interactive coding)

**Datasets:**
- Boston Housing (regression)
- Iris Dataset (classification)
- MNIST (image classification)
- CIFAR-10 (image classification)
- SMS Spam Collection (text classification)
- Titanic (feature engineering)

**External Resources:**
- Andrew Ng's ML Course (Coursera) - recommended
- Fast.ai (deep learning) - recommended
- Kaggle (datasets & competitions)
- Papers with Code (latest research)

---

## 4. ARABIC LANGUAGE PATH

### 4.1 Learning Path Overview

**Duration:** 10 weeks (20 hours total)  
**Priority:** 8% of learning time  
**Target:** Beginner-Intermediate (A1-A2 level)

**Path Structure:**
```
Arabic Learning Path (10 weeks)
│
├── Week 1-2: Alphabet & Basics (4 hours)
│   ├── Arabic alphabet (28 letters)
│   ├── Letter forms (isolated, initial, medial, final)
│   ├── Vowel marks (Harakat)
│   ├── Basic greetings
│   └── Numbers 1-100
│
├── Week 3-4: Core Vocabulary (4 hours)
│   ├── Common words (200)
│   ├── Everyday phrases
│   ├── Question words
│   ├── Pronouns
│   └── Basic verbs (50)
│
├── Week 5-6: Grammar Basics (4 hours)
│   ├── Sentence structure
│   ├── Noun-adjective agreement
│   ├── Present tense
│   ├── Past tense
│   └── Basic prepositions
│
├── Week 7-8: Conversations (4 hours)
│   ├── Introductions
│   ├── Shopping
│   ├── Restaurants
│   ├── Directions
│   └── Travel phrases
│
└── Week 9-10: Reading & Writing (4 hours)
    ├── Read simple texts
    ├── Write basic sentences
    ├── Short paragraphs
    ├── Cultural notes
    └── Review & practice
```

### 4.2 Topic Hierarchy (40+ Topics)

```
Arabic Topics (40+)
│
├── 1. ALPHABET & PRONUNCIATION (10 topics)
│   ├── AR-ALPHA-001: Arabic Alphabet (28 letters)
│   ├── AR-ALPHA-002: Letter Forms (4 shapes)
│   ├── AR-ALPHA-003: Vowel Marks (Fatha, Kasra, Damma)
│   ├── AR-ALPHA-004: Sukoon & Shadda
│   ├── AR-ALPHA-005: Tanween
│   └── ... (5 more)
│
├── 2. VOCABULARY (10 topics)
│   ├── AR-VOCAB-001: Greetings & Basics
│   ├── AR-VOCAB-002: Numbers 1-100
│   ├── AR-VOCAB-003: Days & Months
│   ├── AR-VOCAB-004: Family Members
│   ├── AR-VOCAB-005: Food & Drinks
│   └── ... (5 more)
│
├── 3. GRAMMAR (10 topics)
│   ├── AR-GRAM-001: Sentence Structure (VSO)
│   ├── AR-GRAM-002: Noun-Adjective Agreement
│   ├── AR-GRAM-003: Definite Article (ال)
│   ├── AR-GRAM-004: Present Tense Verbs
│   ├── AR-GRAM-005: Past Tense Verbs
│   └── ... (5 more)
│
└── 4. CONVERSATION (10 topics)
    ├── AR-CONV-001: Self Introduction
    ├── AR-CONV-002: Asking Questions
    ├── AR-CONV-003: Shopping Phrases
    ├── AR-CONV-004: Restaurant Dialog
    ├── AR-CONV-005: Directions
    └── ... (5 more)

TOTAL: 40+ Topics
```

### 4.3 Flashcard Structure (150+ Cards)

**Sample Arabic Flashcards:**

```
Card AR-ALPHA-001:
Q: What is the Arabic word for "Hello/Peace"?
A: السلام عليكم (As-salamu alaykum)
   
   Pronunciation: As-sah-LAH-mu ah-LAY-kum
   Response: وعليكم السلام (Wa alaykumu as-salam)
   
   Meaning: "Peace be upon you"
   
Audio: [Play pronunciation]
Keywords: greeting, hello, peace
Difficulty: Beginner
Related: AR-CONV-001

---

Card AR-VOCAB-002:
Q: Count from 1-10 in Arabic
A: 
   ١ (1) - واحد (wahid)
   ٢ (2) - اثنان (ithnan)
   ٣ (3) - ثلاثة (thalatha)
   ٤ (4) - أربعة (arba'a)
   ٥ (5) - خمسة (khamsa)
   ٦ (6) - ستة (sitta)
   ٧ (7) - سبعة (sab'a)
   ٨ (8) - ثمانية (thamaniya)
   ٩ (9) - تسعة (tis'a)
   ١٠ (10) - عشرة ('ashara)
   
Audio: [Play each number]
Keywords: numbers, counting
Difficulty: Beginner
Related: AR-VOCAB-003

---

Card AR-GRAM-001:
Q: What is the typical word order in Arabic sentences?
A: VSO (Verb-Subject-Object)
   
   Example:
   - أكل الولد التفاحة
   - Akala al-waladu al-tufaha
   - Ate the-boy the-apple
   - "The boy ate the apple"
   
   English is SVO: "The boy ate the apple"
   Arabic is VSO: "Ate the boy the apple"
   
   Note: Subject can come first for emphasis
   
Keywords: grammar, word order, VSO
Difficulty: Intermediate
Related: AR-GRAM-002
```

**Flashcard Distribution:**
- Alphabet & Pronunciation: 30 cards
- Vocabulary (500 words): 60 cards
- Grammar: 30 cards
- Conversation: 30 cards

**TOTAL: 150+ Flashcards**

### 4.4 Vocabulary List (500 Words)

**Core Vocabulary Breakdown:**

```
CATEGORY 1: BASICS (50 words)
├── Greetings (10)
├── Pronouns (10)
├── Question words (10)
├── Common verbs (10)
└── Common adjectives (10)

CATEGORY 2: EVERYDAY LIFE (100 words)
├── Family (15)
├── Home & furniture (20)
├── Food & drinks (25)
├── Clothing (20)
└── Body parts (20)

CATEGORY 3: ACTIONS (80 words)
├── Daily activities (30)
├── Movement verbs (20)
├── Communication verbs (15)
└── Emotion verbs (15)

CATEGORY 4: DESCRIPTIVE (70 words)
├── Colors (15)
├── Sizes (10)
├── Qualities (25)
└── Quantities (20)

CATEGORY 5: PLACES & TIME (100 words)
├── Places (30)
├── Directions (20)
├── Days/Months (20)
├── Time expressions (30)

CATEGORY 6: SOCIETY (100 words)
├── Professions (25)
├── School/Education (25)
├── Travel (25)
└── Shopping (25)

TOTAL: 500 Core Words
```

### 4.5 Audio Support

**Audio Resources:**
- Native speaker pronunciation for all flashcards
- Alphabet pronunciation guide
- Conversation dialogues (audio + script)
- Vocabulary word audio (500 words)
- Sentence practice audio

**Audio Format:**
- MP3 format
- Slow & normal speed
- Male & female voices
- Downloadable for offline study

---

## 5. GERMAN LANGUAGE PATH

### 5.1 Learning Path Overview

**Duration:** 10 weeks (20 hours total)  
**Priority:** 7% of learning time  
**Target:** Beginner-Intermediate (A1-A2 level)

**Path Structure:**
```
German Learning Path (10 weeks)
│
├── Week 1-2: Alphabet & Basics (4 hours)
│   ├── German alphabet
│   ├── Umlauts (ä, ö, ü) & ß
│   ├── Pronunciation rules
│   ├── Basic greetings
│   └── Numbers 1-100
│
├── Week 3-4: Core Vocabulary (4 hours)
│   ├── Common words (200)
│   ├── Everyday phrases
│   ├── Question words
│   ├── Pronouns
│   └── Basic verbs (50)
│
├── Week 5-6: Grammar Basics (4 hours)
│   ├── Noun genders (der, die, das)
│   ├── Articles (definite, indefinite)
│   ├── Present tense
│   ├── Past tense basics
│   └── Basic sentence structure
│
├── Week 7-8: Conversations (4 hours)
│   ├── Introductions
│   ├── Shopping
│   ├── Restaurants
│   ├── Directions
│   └── Travel phrases
│
└── Week 9-10: Reading & Writing (4 hours)
    ├── Read simple texts
    ├── Write basic sentences
    ├── Short paragraphs
    ├── Cultural notes
    └── Review & practice
```

### 5.2 Topic Hierarchy (40+ Topics)

```
German Topics (40+)
│
├── 1. ALPHABET & PRONUNCIATION (10 topics)
│   ├── DE-ALPHA-001: German Alphabet
│   ├── DE-ALPHA-002: Umlauts (ä, ö, ü)
│   ├── DE-ALPHA-003: ß (Eszett)
│   ├── DE-ALPHA-004: Pronunciation Rules
│   ├── DE-ALPHA-005: Common Sounds
│   └── ... (5 more)
│
├── 2. VOCABULARY (10 topics)
│   ├── DE-VOCAB-001: Greetings & Basics
│   ├── DE-VOCAB-002: Numbers 1-100
│   ├── DE-VOCAB-003: Days & Months
│   ├── DE-VOCAB-004: Family Members
│   ├── DE-VOCAB-005: Food & Drinks
│   └── ... (5 more)
│
├── 3. GRAMMAR (10 topics)
│   ├── DE-GRAM-001: Noun Genders (der, die, das)
│   ├── DE-GRAM-002: Articles
│   ├── DE-GRAM-003: Present Tense
│   ├── DE-GRAM-004: Past Tense (Perfekt)
│   ├── DE-GRAM-005: Cases (Nominative, Accusative)
│   └── ... (5 more)
│
└── 4. CONVERSATION (10 topics)
    ├── DE-CONV-001: Self Introduction
    ├── DE-CONV-002: Asking Questions
    ├── DE-CONV-003: Shopping Phrases
    ├── DE-CONV-004: Restaurant Dialog
    ├── DE-CONV-005: Directions
    └── ... (5 more)

TOTAL: 40+ Topics
```

### 5.3 Flashcard Structure (150+ Cards)

**Sample German Flashcards:**

```
Card DE-ALPHA-001:
Q: What is the German word for "Hello/Good day"?
A: Guten Tag
   
   Pronunciation: GOO-ten TAHK
   
   Other greetings:
   - Hallo (Hello - informal)
   - Guten Morgen (Good morning)
   - Guten Abend (Good evening)
   - Auf Wiedersehen (Goodbye)
   
Audio: [Play pronunciation]
Keywords: greeting, hello, guten tag
Difficulty: Beginner
Related: DE-CONV-001

---

Card DE-VOCAB-002:
Q: Count from 1-10 in German
A: 
   1 - eins (ayns)
   2 - zwei (tsvai)
   3 - drei (dry)
   4 - vier (feer)
   5 - fünf (fuhnf)
   6 - sechs (zeks)
   7 - sieben (ZEE-ben)
   8 - acht (ahkt)
   9 - neun (noyn)
   10 - zehn (tsayn)
   
Audio: [Play each number]
Keywords: numbers, counting
Difficulty: Beginner
Related: DE-VOCAB-003

---

Card DE-GRAM-001:
Q: Explain German noun genders and their articles.
A: German has 3 genders:
   
   1. Masculine - der (der Mann = the man)
   2. Feminine - die (die Frau = the woman)
   3. Neuter - das (das Kind = the child)
   
   Plural - die (die Kinder = the children)
   
   NO RULES - must memorize!
   
   Tip: Learn article WITH the noun
   - Don't learn "Tisch" (table)
   - Learn "der Tisch" (masculine table)
   
   Common patterns (not rules):
   - -er often masculine (der Lehrer)
   - -e often feminine (die Lampe)
   - -chen always neuter (das Mädchen)
   
Keywords: gender, articles, der die das
Difficulty: Intermediate
Related: DE-GRAM-002
```

**Flashcard Distribution:**
- Alphabet & Pronunciation: 30 cards
- Vocabulary (500 words): 60 cards
- Grammar: 30 cards
- Conversation: 30 cards

**TOTAL: 150+ Flashcards**

### 5.4 Vocabulary List (500 Words)

**Core Vocabulary Breakdown:**

```
CATEGORY 1: BASICS (50 words)
├── Greetings (10)
├── Pronouns (10)
├── Question words (10)
├── Common verbs (10)
└── Common adjectives (10)

CATEGORY 2: EVERYDAY LIFE (100 words)
├── Family (15)
├── Home & furniture (20)
├── Food & drinks (25)
├── Clothing (20)
└── Body parts (20)

CATEGORY 3: ACTIONS (80 words)
├── Daily activities (30)
├── Movement verbs (20)
├── Communication verbs (15)
└── Emotion verbs (15)

CATEGORY 4: DESCRIPTIVE (70 words)
├── Colors (15)
├── Sizes (10)
├── Qualities (25)
└── Quantities (20)

CATEGORY 5: PLACES & TIME (100 words)
├── Places (30)
├── Directions (20)
├── Days/Months (20)
├── Time expressions (30)

CATEGORY 6: SOCIETY (100 words)
├── Professions (25)
├── School/Education (25)
├── Travel (25)
└── Shopping (25)

TOTAL: 500 Core Words
```

### 5.5 Audio Support

**Audio Resources:**
- Native speaker pronunciation for all flashcards
- Alphabet pronunciation guide
- Conversation dialogues (audio + script)
- Vocabulary word audio (500 words)
- Sentence practice audio

---

## 6. CROSS-SUBJECT INTEGRATION

### 6.1 Unified Dashboard

**Dashboard shows progress across ALL 4 subjects:**

```
┌─────────────────────────────────────────────────────────┐
│          YOUR LEARNING DASHBOARD                         │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Overall Progress: 35% Complete                         │
│  ████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░         │
│                                                          │
│  Total Study Time: 125 hours                            │
│  Current Streak: 🔥 14 days                             │
│                                                          │
├─────────────────────────────────────────────────────────┤
│  SUBJECT PROGRESS:                                       │
│                                                          │
│  📊 SAP EWM:        ████████████████░░░░░░  60% (75h)   │
│  🤖 AI & ML:        ████████░░░░░░░░░░░░░░  35% (25h)   │
│  🕌 Arabic:         ██████░░░░░░░░░░░░░░░░  25% (15h)   │
│  🇩🇪 German:         █████░░░░░░░░░░░░░░░░░  20% (10h)   │
│                                                          │
├─────────────────────────────────────────────────────────┤
│  TODAY'S PLAN:                                           │
│  ✓ SAP EWM: Review 20 flashcards (45 min)              │
│  ✓ AI/ML: Complete Lab 3 (1 hour)                      │
│  ⏳ Arabic: Learn 10 new words (30 min)                 │
│  ⏳ German: Practice conversations (30 min)             │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### 6.2 Subject Switcher UI

**Easy navigation between subjects:**

```
┌─────────────────────────────────────────────┐
│  Navbar:                                     │
│  [Logo] [SAP EWM ▼] [Dashboard] [Progress] │
│                                               │
│  Dropdown on "SAP EWM":                      │
│  ┌─────────────────────┐                    │
│  │ ✓ SAP EWM (Current) │                    │
│  │   AI & ML           │                    │
│  │   Arabic            │                    │
│  │   German            │                    │
│  │───────────────────── │                    │
│  │ View All Subjects   │                    │
│  └─────────────────────┘                    │
└─────────────────────────────────────────────┘
```

### 6.3 Unified Progress Tracking

**Single progress database tracks all subjects:**

```
Firestore Structure:
users/{userId}/
├── progress/
│   ├── sap-ewm/
│   │   ├── currentStep: 5
│   │   ├── completedSteps: [1,2,3,4]
│   │   ├── flashcardsReviewed: 150
│   │   └── totalHours: 75
│   │
│   ├── ai-ml/
│   │   ├── currentWeek: 3
│   │   ├── completedLabs: [1,2]
│   │   ├── flashcardsReviewed: 50
│   │   └── totalHours: 25
│   │
│   ├── arabic/
│   │   ├── currentWeek: 2
│   │   ├── vocabularyLearned: 150
│   │   ├── flashcardsReviewed: 40
│   │   └── totalHours: 15
│   │
│   └── german/
│       ├── currentWeek: 2
│       ├── vocabularyLearned: 120
│       ├── flashcardsReviewed: 35
│       └── totalHours: 10
│
├── dailyActivity/
│   └── {date}/
│       ├── sapEWM: 240 minutes
│       ├── aiML: 90 minutes
│       ├── arabic: 30 minutes
│       └── german: 30 minutes
```

---

## 7. SUBJECT SELECTOR UI

### 7.1 Subject Selection Page

**Dedicated page for choosing subject:**

```
┌─────────────────────────────────────────────────────────┐
│          CHOOSE YOUR SUBJECT                             │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌────────────────┐  ┌────────────────┐                │
│  │   SAP EWM      │  │    AI & ML     │                │
│  │   [Icon]       │  │   [Icon]       │                │
│  │                │  │                │                │
│  │   Progress:    │  │   Progress:    │                │
│  │   60%          │  │   35%          │                │
│  │                │  │                │                │
│  │   [Continue]   │  │   [Continue]   │                │
│  └────────────────┘  └────────────────┘                │
│                                                          │
│  ┌────────────────┐  ┌────────────────┐                │
│  │    ARABIC      │  │    GERMAN      │                │
│  │   [Icon]       │  │   [Icon]       │                │
│  │                │  │                │                │
│  │   Progress:    │  │   Progress:    │                │
│  │   25%          │  │   20%          │                │
│  │                │  │                │                │
│  │   [Continue]   │  │   [Continue]   │                │
│  └────────────────┘  └────────────────┘                │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### 7.2 Subject-Specific Navigation

**Each subject has its own navigation structure:**

```
SAP EWM Navigation:
├── Dashboard
├── Learning Paths (3 paths)
├── Flashcards (450+)
├── Scenarios (20+)
├── T-Code Reference (85+)
└── Progress

AI & ML Navigation:
├── Dashboard
├── Learning Path (8 weeks)
├── Flashcards (200+)
├── Labs (15)
├── Projects (10)
└── Progress

Arabic Navigation:
├── Dashboard
├── Learning Path (10 weeks)
├── Flashcards (150+)
├── Vocabulary (500 words)
├── Audio Practice
└── Progress

German Navigation:
├── Dashboard
├── Learning Path (10 weeks)
├── Flashcards (150+)
├── Vocabulary (500 words)
├── Audio Practice
└── Progress
```

---

## 8. UNIFIED PROGRESS TRACKING

### 8.1 Multi-Subject Analytics

**Combined analytics across all subjects:**

```
┌─────────────────────────────────────────────────────────┐
│          PROGRESS ANALYTICS - ALL SUBJECTS               │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Total Learning Hours: 125 hours                        │
│  ┌──────────────────────────────────────────┐          │
│  │  SAP EWM:  ████████████████░░░░░░  75h   │          │
│  │  AI & ML:  ████████░░░░░░░░░░░░░░  25h   │          │
│  │  Arabic:   ████░░░░░░░░░░░░░░░░░░  15h   │          │
│  │  German:   ███░░░░░░░░░░░░░░░░░░░  10h   │          │
│  └──────────────────────────────────────────┘          │
│                                                          │
│  Flashcards Mastered: 275 / 950 (29%)                  │
│  Current Streak: 🔥 14 days                             │
│  Longest Streak: 21 days                                │
│                                                          │
├─────────────────────────────────────────────────────────┤
│  WEEKLY BREAKDOWN:                                       │
│                                                          │
│  [Line Chart showing daily study time for each subject] │
│                                                          │
│  Monday:   SAP 4h | AI 1.5h | AR 0.5h | DE 0.5h        │
│  Tuesday:  SAP 4h | AI 1.5h | AR 0.5h | DE 0.5h        │
│  ...                                                     │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### 8.2 Achievements Across Subjects

**Achievement system spans all subjects:**

```
ACHIEVEMENTS:
│
├── Global Achievements
│   ├── 🏆 First Day Complete
│   ├── 🏆 7-Day Streak
│   ├── 🏆 100 Flashcards Mastered
│   ├── 🏆 Multi-Subject Learner (4 subjects)
│   └── 🏆 100 Total Hours
│
├── SAP EWM Achievements
│   ├── 🏆 SAP Foundation Complete
│   ├── 🏆 50 EWM Flashcards
│   └── 🏆 First Scenario Complete
│
├── AI & ML Achievements
│   ├── 🏆 First ML Model Built
│   ├── 🏆 5 Labs Complete
│   └── 🏆 Neural Network Master
│
├── Arabic Achievements
│   ├── 🏆 Alphabet Mastered
│   ├── 🏆 100 Words Learned
│   └── 🏆 First Conversation
│
└── German Achievements
    ├── 🏆 Alphabet Mastered
    ├── 🏆 100 Words Learned
    └── 🏆 First Conversation
```

---

## 9. IMPLEMENTATION TIMELINE

### Phase 1: SAP EWM (Already in progress)
**Timeline:** Dec 2-10, 2024  
**Status:** Architecture complete, ready for implementation

### Phase 2: AI & ML Content Creation
**Timeline:** Dec 11-15, 2024 (5 days)

**Day 11:**
- Create AI/ML topic hierarchy (100 topics)
- Extract key concepts from docs

**Day 12:**
- Create AI/ML flashcards (200 cards)
- JSON format + Markdown format

**Day 13:**
- Create 15 lab descriptions
- Code examples and datasets

**Day 14:**
- Integrate AI/ML into platform
- Subject switcher UI
- AI/ML learning path pages

**Day 15:**
- Testing and refinement

### Phase 3: Arabic Content Creation
**Timeline:** Dec 16-18, 2024 (3 days)

**Day 16:**
- Create Arabic topic hierarchy (40 topics)
- Extract vocabulary list (500 words)

**Day 17:**
- Create Arabic flashcards (150 cards)
- Add audio pronunciation markers
- Alphabet guide

**Day 18:**
- Integrate Arabic into platform
- Audio player component
- Vocabulary lists

### Phase 4: German Content Creation
**Timeline:** Dec 19-21, 2024 (3 days)

**Day 19:**
- Create German topic hierarchy (40 topics)
- Extract vocabulary list (500 words)

**Day 20:**
- Create German flashcards (150 cards)
- Add audio pronunciation markers
- Grammar tables

**Day 21:**
- Integrate German into platform
- Audio player component
- Vocabulary lists

### Phase 5: Multi-Subject Integration
**Timeline:** Dec 22, 2024 (1 day)

**Dec 22:**
- Subject switcher final testing
- Unified progress dashboard
- Cross-subject analytics
- Achievement system
- Final testing
- **LAUNCH! 🚀**

---

## 🎯 FINAL CONTENT SUMMARY

### Complete Platform Content:

**SAP EWM:**
- 120 topics
- 450 flashcards
- 20 scenarios
- 85 T-codes
- 29 learning steps

**AI & ML:**
- 100 topics
- 200 flashcards
- 15 labs
- 10 projects
- 8-week path

**Arabic:**
- 40 topics
- 150 flashcards
- 500 vocabulary words
- Audio support
- 10-week path

**German:**
- 40 topics
- 150 flashcards
- 500 vocabulary words
- Audio support
- 10-week path

---

**GRAND TOTAL:**
- **300+ Topics** across 4 subjects
- **950+ Flashcards** for complete mastery
- **50+ Practical Exercises** (scenarios + labs)
- **1,085 Vocabulary Words** (Arabic + German)
- **Audio Support** for language learning
- **Multi-Subject Progress Tracking**
- **Unified Dashboard**
- **Achievement System**

---

## 🚀 READY FOR MULTI-SUBJECT IMPLEMENTATION!

**All 4 subjects fully architected and ready to build!**

**Next steps:**
1. Continue SAP EWM implementation
2. Create AI/ML content (5 days)
3. Create Arabic content (3 days)
4. Create German content (3 days)
5. Integrate all subjects (1 day)
6. **LAUNCH December 22!** 🎉

---

**Last Updated:** December 2, 2024  
**Status:** Complete multi-subject architecture ready  
**Next:** Begin content creation for AI/ML, Arabic, German

