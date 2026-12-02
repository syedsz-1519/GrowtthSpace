# AI/ML Complete Beginner Guide
## From Zero to AI Implementation Expert

**Last Updated:** December 2024  
**Level:** Complete Beginner (No Math Background Required)  
**Time:** 25% of your 90 days (approx. 22-23 days)  
**Goal:** Understand AI/ML concepts, implement basic models, and apply to real problems

---

## 📚 Table of Contents

1. **Part 1: AI/ML Fundamentals (Weeks 1-2)**
2. **Part 2: Core ML Concepts (Weeks 3-4)**
3. **Part 3: Building Your First Models (Weeks 5-6)**
4. **Part 4: Real-World Applications (Weeks 7-8)**
5. **Part 5: Practical Labs & Projects**

---

## **PART 1: AI/ML FUNDAMENTALS (Weeks 1-2)**

### Understanding AI, ML, and Deep Learning

**Simple Definition:**
```
Artificial Intelligence (AI)
  ↓
  Can machines think or solve problems?
  
Machine Learning (ML)
  ↓
  Can machines learn from data WITHOUT being programmed?
  
Deep Learning (DL)
  ↓
  Can machines learn using neural networks (inspired by human brain)?
```

### Real-World Examples (You Know These!)

#### 1. **Netflix Recommendations**
- **What it does:** Suggests movies you might watch
- **ML Behind it:** 
  - Data: Your watch history, ratings, time spent
  - Pattern: "Users who watched A also watched B"
  - Recommendation: Show you B
- **Your task:** Build mini-version

#### 2. **Gmail Spam Filter**
- **What it does:** Separates spam from real emails
- **ML Behind it:**
  - Data: 1000s of spam emails (training data)
  - Pattern: Spam often has "FREE", "CLICK HERE", multiple !!!
  - Decision: Flag similar emails as spam
- **Your task:** Create email classifier

#### 3. **Google Translate**
- **What it does:** Translates "Namaste" → "Hello"
- **Deep Learning:** Neural networks trained on millions of translations
- **Challenge:** Word context matters ("bank" = river vs. finance)

#### 4. **Autonomous Cars**
- **What it does:** Self-driving capabilities
- **ML Models:**
  - Object detection: "Is that a pedestrian?"
  - Path planning: "Should I turn left or go straight?"
  - Decision-making: Thousands of decisions per second

### Key Terminology (Explained Simply)

| Term | Simple Explanation | Example |
|------|-------------------|---------|
| **Dataset** | Collection of training examples | 1000 emails (spam/not spam) |
| **Feature** | Information about one example | Email subject, sender, word count |
| **Label** | The answer we want to predict | "Spam" or "Not Spam" |
| **Training** | Learning patterns from data | ML model reads 900 emails, learns pattern |
| **Testing** | Checking if learning worked | Test on 100 emails it never saw → 95% correct |
| **Accuracy** | How often model is correct | 95/100 emails classified correctly = 95% |
| **Overfitting** | Memorizing instead of learning | Model says "EVERY email from sender X is spam" (too specific) |
| **Underfitting** | Too simple, misses patterns | Model says "Long emails are spam" (too general) |

---

### Lab 1: Understand Your First ML Concept

**Task:** Predict house prices based on size

```python
# Example Data (Simplified)
House 1: 1000 sq.ft → $200,000
House 2: 1500 sq.ft → $300,000
House 3: 2000 sq.ft → $400,000

# Pattern: 1 sq.ft ≈ $200

# Prediction: 1200 sq.ft → $240,000? 
# (This is what ML does - finds the pattern!)
```

**What you're learning:**
- Bigger house → More expensive
- ML finds this relationship automatically
- You don't need to code "If size > 1500 then..."

---

## **PART 2: CORE ML CONCEPTS (Weeks 3-4)**

### The ML Workflow

```
1. PROBLEM DEFINITION
   ↓ "What do I want to predict?"
   
2. DATA COLLECTION
   ↓ "Get 1000s of examples"
   
3. FEATURE ENGINEERING
   ↓ "What information helps prediction?"
   
4. TRAINING
   ↓ "Show data to ML algorithm, let it learn"
   
5. EVALUATION
   ↓ "How accurate is my model? 85%? 95%?"
   
6. IMPROVEMENT
   ↓ "Get more data? Better features? Different algorithm?"
   
7. DEPLOYMENT
   ↓ "Use model to make predictions in real world"
```

### Three Types of ML (What You'll Learn)

#### Type 1: **Supervised Learning** (Most Common)
"I have data with correct answers, teach me!"

**Example: Email Spam Classifier**
```
Training Data:
  Email 1: "FREE MONEY NOW!!!" → SPAM ✗
  Email 2: "Project update" → NOT SPAM ✓
  Email 3: "CLICK HERE!" → SPAM ✗
  ...1000 more examples

Model learns: "Emails with CAPS and !!! → Probably SPAM"

New Email: "Win lottery TODAY!!!" 
Prediction: PROBABLY SPAM (based on learned pattern)
```

**Common Algorithms:**
- Decision Tree (ask yes/no questions: "Has !!!" ? → "SPAM")
- Logistic Regression (probability model)
- Random Forest (combine many decision trees)
- Neural Networks (inspired by brain)

---

#### Type 2: **Unsupervised Learning** ("Find patterns I don't know about")
"I have data WITHOUT correct answers, find patterns!"

**Example: Customer Segmentation**
```
Customer Data (NO correct answer given):
  Customer A: Age 25, buys gaming products, spends $100/month
  Customer B: Age 65, buys gardening products, spends $50/month
  Customer C: Age 26, buys gaming products, spends $120/month

Model clusters them:
  Cluster 1 (Young gamers): A, C
  Cluster 2 (Older gardeners): B

Business Decision: "Send game ads to Cluster 1, gardening to Cluster 2"
```

**Common Algorithms:**
- K-Means (group similar items)
- Hierarchical Clustering (build a tree of groups)
- Dimensionality Reduction (reduce 100 features to 10)

---

#### Type 3: **Reinforcement Learning** ("Learn by trial and error")
"I reward good decisions, penalize bad ones"

**Example: AI Playing Chess**
```
Move 1: Random move → Loses material → Penalty -100
Move 2: Smart move → Captures piece → Reward +50
Move 3: ...

Over 1,000,000 games: AI learns winning strategies
```

**Real Applications:**
- Game playing (Chess, Go, Video games)
- Robotics (Robot learns to walk)
- Autonomous driving (Car learns when to brake)

---

### Lab 2: Build Your First ML Model (Python)

**Problem:** Predict if a student will pass or fail exam

```python
# Step 1: Import library
from sklearn.tree import DecisionTreeClassifier
from sklearn.datasets import load_iris

# Step 2: Create training data
X_train = [[5,4], [6,3], [7,5]]  # Hours studied, previous GPA
y_train = [0, 0, 1]              # 0=Fail, 1=Pass

# Step 3: Create and train model
model = DecisionTreeClassifier()
model.fit(X_train, y_train)

# Step 4: Make prediction
new_student = [[8, 4]]           # 8 hours, GPA 4
prediction = model.predict(new_student)
print(prediction)  # Output: [1] → PASS!

# Step 5: Check accuracy
score = model.score(X_train, y_train)
print(f"Model Accuracy: {score*100}%")
```

**What you learned:**
- Loading data into ML model
- Training on examples
- Making predictions
- Measuring accuracy

---

## **PART 3: BUILDING YOUR FIRST MODELS (Weeks 5-6)**

### Algorithm 1: **Decision Tree** (Easiest to Understand)

**How it works:**
```
Is email long? (> 100 words)
  ├─ YES: Is sender known?
  │     ├─ YES → NOT SPAM
  │     └─ NO → Check for !!!
  │           ├─ Has !!! → SPAM
  │           └─ No !!! → NOT SPAM
  └─ NO: Has $$$ symbol?
        ├─ YES → SPAM
        └─ NO → NOT SPAM
```

**Code Example:**
```python
from sklearn.tree import DecisionTreeClassifier
import pandas as pd

# Data: [age, spends_on_tech, clicks_ads]
data = {
    'age': [25, 35, 45, 28, 50],
    'tech_budget': [500, 200, 100, 600, 50],
    'clicks_ads': [1, 1, 0, 1, 0]  # 1=clicks, 0=doesn't
}
df = pd.DataFrame(data)

X = df[['age', 'tech_budget']]
y = df['clicks_ads']

model = DecisionTreeClassifier()
model.fit(X, y)

# Predict: 30-year-old with $400 tech budget
print(model.predict([[30, 400]]))  # → [1] Likely clicks ads
```

**When to use:**
- Easy to explain ("Why did it predict this?")
- Works with mixed data types
- Risk: Can overfit (memorize instead of learn)

---

### Algorithm 2: **Random Forest** (Powerful & Practical)

**How it works:**
```
Build 100 decision trees, let them "vote"

Tree 1: "SPAM" (votes spam)
Tree 2: "SPAM" (votes spam)
Tree 3: "NOT SPAM" (votes not spam)
...

Final: 87 trees said SPAM, 13 said NOT SPAM
Result: SPAM (majority wins!)
```

**Code Example:**
```python
from sklearn.ensemble import RandomForestClassifier

# Same data as before
model = RandomForestClassifier(n_estimators=100)
model.fit(X, y)

# Prediction (more reliable than single tree)
print(model.predict([[30, 400]]))  # → [1]
print(model.predict_proba([[30, 400]]))  # → [[0.13, 0.87]] = 87% confident
```

**When to use:**
- Need high accuracy
- Handles complex patterns
- Works well with real-world messy data
- Risk: Hard to explain predictions

---

### Algorithm 3: **Neural Networks** (Deep Learning)

**How it works:**
```
Input Layer → Hidden Layer → Hidden Layer → Output Layer
(Features)      (Learn        (Learn         (Prediction)
                patterns)     patterns)

Input: [Email length, Has !!!, Has $$$, Sender known?]
         ↓
Hidden: "Oh, this looks like spam pattern"
         ↓
Output: "Probably SPAM" (95% confidence)
```

**Code Example:**
```python
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense

# Create neural network
model = Sequential([
    Dense(64, activation='relu', input_dim=4),  # 4 input features
    Dense(32, activation='relu'),               # Learn patterns
    Dense(1, activation='sigmoid')              # Output: 0 or 1
])

model.compile(optimizer='adam', loss='binary_crossentropy')
model.fit(X_train, y_train, epochs=10)

# Predict
print(model.predict(X_test))
```

**When to use:**
- Very complex patterns (images, text, audio)
- Large datasets (1,000s of examples)
- Risk: Need lots of data, slow training

---

### Lab 3: Choose the Right Algorithm

**Scenario:** Predict customer churn (will they cancel?)

```
Data: 5000 customers
  - Age, spends/month, months_subscribed, support_tickets
  - Labels: 1=canceled, 0=active

Options:
  A) Decision Tree → Fast, explainable, risk: overfit
  B) Random Forest → Better accuracy, slower
  C) Neural Network → Complex, needs more data

BEST: Random Forest (good balance of speed & accuracy)
```

**Your decision process:**
1. How much data? (5000 = good for all)
2. Need to explain predictions? (Decision Tree best)
3. Need high accuracy? (Neural Network best, but slower)
4. Time/computing constraints? (Decision Tree fastest)

---

## **PART 4: REAL-WORLD APPLICATIONS (Weeks 7-8)**

### Application 1: **Recommendation System** (Like Netflix)

**Problem:** Suggest products to customers

**Data:**
```
User 1: Watched [Action, Thriller, Marvel]
User 2: Watched [Action, Thriller, Marvel]
User 3: Watched [Comedy, Romance]

New Movie: [Action, Thriller, Marvel]

Question: Who to recommend to?
Answer: User 1, User 2 (similar taste!)
```

**Algorithm: Collaborative Filtering**
```
Similarity Matrix:
  User1 ↔ User2 = 95% similar
  User1 ↔ User3 = 20% similar

User2 watched "Movie X"
User1 hasn't watched it
Recommendation: Suggest "Movie X" to User1
```

**Code:**
```python
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

# User preferences (1=liked, 0=didn't see)
user_prefs = np.array([
    [1, 1, 0, 1],  # User 1
    [1, 1, 0, 1],  # User 2 (similar to User 1)
    [0, 0, 1, 0]   # User 3 (different taste)
])

# Calculate similarity
similarity = cosine_similarity(user_prefs)
print(similarity)
# Output: User 1 & 2 are 100% similar

# Recommendation: What did User 2 like that User 1 hasn't seen?
# → Recommend movie 4 to User 1 if User 2 rated it high
```

**Real Applications:**
- Netflix recommendations
- Amazon "Customers Also Bought"
- Spotify "Discover Weekly"
- YouTube suggested videos

---

### Application 2: **Text Classification** (Sentiment Analysis)

**Problem:** Understand if customer review is positive or negative

**Data:**
```
Review 1: "Best product ever! Highly recommend!" → POSITIVE
Review 2: "Terrible quality, don't buy" → NEGATIVE
Review 3: "It's okay, works as described" → NEUTRAL
```

**Algorithm: Text → Numbers → Prediction**

```
Step 1: Convert text to numbers
  "Best product ever!" →  features based on words
  
Step 2: Train classifier
  Model learns: "best", "highly", "recommend" = POSITIVE words
  
Step 3: Predict new review
  New: "Great item, very happy"
  Contains positive words → POSITIVE prediction
```

**Code:**
```python
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB

# Reviews with labels
reviews = [
    "Best product ever!",
    "Terrible quality",
    "Very good, happy customer",
    "Waste of money"
]
labels = [1, 0, 1, 0]  # 1=positive, 0=negative

# Convert text to numbers
vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(reviews)

# Train
model = MultinomialNB()
model.fit(X, labels)

# Predict new review
new_review = "Amazing product, love it!"
X_new = vectorizer.transform([new_review])
print(model.predict(X_new))  # → [1] POSITIVE
```

**Real Applications:**
- Twitter sentiment analysis
- Amazon review classification
- Product feedback analysis
- Customer satisfaction prediction

---

### Application 3: **Clustering** (Finding Groups)

**Problem:** Segment customers for marketing

**Data:**
```
Customer A: Young, high spending, tech-savvy
Customer B: Young, high spending, tech-savvy
Customer C: Older, low spending, traditional
```

**Algorithm: K-Means Clustering**
```
Step 1: Decide how many groups (K=2)
Step 2: Randomly assign centers
Step 3: Assign each customer to nearest center
Step 4: Move centers based on members
Step 5: Repeat until stable

Result:
  Cluster 1: Young, tech-savvy (5000 customers)
    → Send game/gadget ads
    
  Cluster 2: Older, traditional (3000 customers)
    → Send classic/comfort product ads
```

**Code:**
```python
from sklearn.cluster import KMeans
import numpy as np

# Customer data: [age, spending, tech_score]
data = np.array([
    [25, 500, 90],
    [26, 480, 85],
    [65, 100, 10],
    [27, 520, 95]
])

# Create clusters
model = KMeans(n_clusters=2)
labels = model.fit_predict(data)

print(labels)  # → [0, 0, 1, 0]
# Customers 0,1,3 in group 0 (young)
# Customer 2 in group 1 (older)
```

**Real Applications:**
- Customer segmentation
- Product categorization
- Document grouping
- Gene sequence analysis

---

### Lab 4: Real Project - Build Email Spam Classifier

**Project:** Create a model that classifies emails as spam or not

**Step 1: Get Data**
```python
# Download email dataset (1000 emails)
from sklearn.datasets import fetch_20newsgroups
emails = fetch_20newsgroups()
```

**Step 2: Prepare Data**
```python
# Extract features (word frequencies)
from sklearn.feature_extraction.text import TfidfVectorizer

vectorizer = TfidfVectorizer(max_features=1000)
X = vectorizer.fit_transform(emails.data)
y = emails.target  # 0=spam, 1=not spam
```

**Step 3: Split Data**
```python
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2  # 80% train, 20% test
)
```

**Step 4: Train Model**
```python
from sklearn.ensemble import RandomForestClassifier

model = RandomForestClassifier(n_estimators=100)
model.fit(X_train, y_train)
```

**Step 5: Evaluate**
```python
from sklearn.metrics import accuracy_score, precision_score, recall_score

y_pred = model.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)
precision = precision_score(y_test, y_pred)
recall = recall_score(y_test, y_pred)

print(f"Accuracy: {accuracy:.2%}")    # How often correct?
print(f"Precision: {precision:.2%}")  # Of predicted spam, how many actually spam?
print(f"Recall: {recall:.2%}")        # Of all spam, how many did we catch?
```

**Step 6: Deploy**
```python
# Use in production
new_email = "FREE MONEY NOW!!!!"
X_new = vectorizer.transform([new_email])
prediction = model.predict(X_new)

if prediction[0] == 0:
    print("SPAM - Block it!")
else:
    print("NOT SPAM - Deliver it!")
```

---

## **PART 5: PRACTICAL LABS & PROJECTS**

### Lab 5: Predict House Prices (Regression)

**Goal:** Predict house price from features

```python
from sklearn.linear_model import LinearRegression
import numpy as np

# Data: [square_feet, bedrooms, bathrooms]
X = np.array([
    [1000, 2, 1],
    [1500, 3, 2],
    [2000, 4, 2]
])

# Prices
y = np.array([200000, 300000, 400000])

# Train
model = LinearRegression()
model.fit(X, y)

# Predict: 1200 sq ft, 3 bed, 1.5 bath
prediction = model.predict([[1200, 3, 1.5]])
print(f"Predicted price: ${prediction[0]:,.0f}")
```

**Key Concept:** Regression = predict numbers (price, age, temperature)  
Classification = predict categories (spam/not, win/lose)

---

### Lab 6: Image Classification (Beginner)

**Goal:** Identify handwritten digits (0-9)

```python
from sklearn.datasets import load_digits
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split

# Load data: 1797 images of digits
digits = load_digits()
X = digits.data
y = digits.target

# Split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# Train
model = DecisionTreeClassifier()
model.fit(X_train, y_train)

# Accuracy
print(f"Accuracy: {model.score(X_test, y_test):.2%}")
# Output: Accuracy: 87.78%
```

**Challenge:** Improve to 95%+ accuracy!

---

### Lab 7: Anomaly Detection (Find Outliers)

**Goal:** Detect fraudulent transactions

```python
from sklearn.ensemble import IsolationForest
import numpy as np

# Transaction amounts (normal around $100, fraud is extreme)
transactions = np.array([
    [100], [110], [105], [95], [15000],  # Last one is fraud!
    [102], [98], [103], [0.50]           # Last one is fraud!
])

# Train anomaly detector
model = IsolationForest(contamination=0.1)  # Expect 10% anomalies
predictions = model.fit_predict(transactions)

# -1 = anomaly, 1 = normal
print(predictions)
# Output: [1, 1, 1, 1, -1, 1, 1, 1, -1]
```

---

### Lab 8: Time Series Prediction (Forecast Future)

**Goal:** Predict stock price tomorrow

```python
from sklearn.linear_model import LinearRegression
import numpy as np

# Historical prices (last 30 days)
days = np.arange(30).reshape(-1, 1)
prices = np.array([100, 102, 101, 105, 104, ...])  # 30 prices

# Train on trend
model = LinearRegression()
model.fit(days, prices)

# Predict day 31, 32, 33
future_days = np.array([[31], [32], [33]])
predictions = model.predict(future_days)

print(f"Day 31 prediction: ${predictions[0]:.2f}")
print(f"Day 32 prediction: ${predictions[1]:.2f}")
print(f"Day 33 prediction: ${predictions[2]:.2f}")
```

---

### Lab 9: Natural Language Processing (NLP)

**Goal:** Extract meaning from text

```python
from sklearn.feature_extraction.text import CountVectorizer
import numpy as np

# Text documents
documents = [
    "I love this product",
    "This product is terrible",
    "Amazing quality, highly recommend"
]

# Convert to word counts
vectorizer = CountVectorizer()
X = vectorizer.fit_transform(documents)

# See which words
print(vectorizer.get_feature_names_out())
# Output: ['amazing' 'highly' 'i' 'love' 'product' 'quality' 'recommend' 'terrible' 'this']

# Word frequencies
print(X.toarray())
# Output shows count of each word in each document
```

---

### Lab 10: Build Ensemble Model (Combine Multiple Models)

**Goal:** Use multiple algorithms, pick the best

```python
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

# Train multiple models
models = {
    'Decision Tree': DecisionTreeClassifier(),
    'Random Forest': RandomForestClassifier(),
    'Logistic Regression': LogisticRegression()
}

for name, model in models.items():
    model.fit(X_train, y_train)
    score = accuracy_score(y_test, model.predict(X_test))
    print(f"{name}: {score:.2%}")

# Output:
# Decision Tree: 85.00%
# Random Forest: 92.50%  ← BEST!
# Logistic Regression: 88.75%
```

---

## 📊 AI/ML Tools You'll Learn

### Python Libraries

| Library | What it does | Example |
|---------|-------------|---------|
| **pandas** | Work with data | Load Excel, filter rows |
| **NumPy** | Math operations | Matrix calculations |
| **scikit-learn** | ML algorithms | Decision trees, Random Forest |
| **TensorFlow** | Deep learning | Neural networks, images |
| **Keras** | Easy deep learning | Simplified neural networks |
| **Matplotlib** | Visualize data | Draw graphs, charts |
| **Jupyter** | Interactive coding | Write code, see results live |

### Free Platforms

1. **Google Colab** (Free GPU!)
   - https://colab.research.google.com/
   - Run Python without installing anything

2. **Kaggle**
   - https://www.kaggle.com/
   - Datasets, competitions, notebooks

3. **GitHub**
   - Share your code and projects

---

## 🎓 Key Takeaways (Week 8)

✅ You understand what ML is  
✅ You know when to use which algorithm  
✅ You can build and evaluate models  
✅ You understand real-world applications  
✅ You can find and use datasets  
✅ You know the ML workflow  

**Next Phase:** Specialize in NLP, Computer Vision, or Reinforcement Learning

---

## 🚀 Your 25% Learning Schedule

| Week | Topic | Hours | Deliverable |
|------|-------|-------|-------------|
| Week 1 | AI/ML Basics + Lab 1 | 6 | First model (house price) |
| Week 2 | ML Concepts + Lab 2 | 6 | Email classifier |
| Week 3 | Algorithms + Lab 3 | 5 | Algorithm comparison |
| Week 4 | ML Workflow + Lab 4 | 6 | Spam detector (complete) |
| Week 5 | Real Applications + Lab 5 | 6 | Price prediction |
| Week 6 | Advanced Labs 6-7 | 5 | Image + Anomaly detection |
| Week 7 | Labs 8-9 + Projects | 6 | Time series + NLP |
| Week 8 | Ensemble + Review + Lab 10 | 5 | Final project (ensemble) |

**Total: 45 hours (25% of 180 hours)**

---

## 📚 Additional Resources

### Free Online Courses
1. Andrew Ng's Machine Learning Course (Coursera)
2. Fast.ai (Practical Deep Learning)
3. Google Machine Learning Crash Course

### Books (Beginner-Friendly)
1. "Introduction to Statistical Learning" - ISLR
2. "Hands-On Machine Learning" - Aurélien Géron
3. "The Hundred-Page Machine Learning Book" - Andriy Burkov

### Datasets to Practice
- Iris (flower classification)
- Titanic (survival prediction)
- House prices (regression)
- Fashion MNIST (image classification)
- Movie reviews (sentiment analysis)

---

## 🎯 Checkpoint Questions

**After Week 2:**
- What's the difference between supervised and unsupervised learning?
- Can you explain how decision trees work?

**After Week 4:**
- Can you build a classifier from scratch?
- What does "accuracy" mean vs. "precision" vs. "recall"?

**After Week 8:**
- Can you choose the right algorithm for a problem?
- Can you explain why a model is overfitting?
- Can you deploy a model and use it for predictions?

---

## ✨ Final Note

AI/ML is NOT as hard as it looks! Start simple (decision trees), build confidence, then advance. Every expert was once a beginner. 

**Your advantage:** You have SAP expertise + EWM knowledge. Apply ML to your domain:
- Predict warehouse congestion
- Optimize storage location
- Forecast demand
- Detect anomalies in warehouse operations

**Keep learning, keep coding! 🚀**

