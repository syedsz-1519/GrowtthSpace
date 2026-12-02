import { BookOpen, Lightbulb, Code, TrendingUp, Play, CheckCircle2, ArrowRight, Zap } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

export function AiMlPage() {
  const { navigate } = useLearning();

  const weeks = [
    {
      week: 1,
      title: 'AI/ML Fundamentals',
      description: 'Learn what AI and ML are with real-world examples',
      topics: ['Netflix recommendations', 'Gmail spam filter', 'Google Translate', 'Self-driving cars'],
      progress: 0,
    },
    {
      week: 2,
      title: 'Core ML Concepts',
      description: 'Supervised, Unsupervised, Reinforcement Learning',
      topics: ['Training data', 'Overfitting vs Underfitting', 'Accuracy metrics', 'Feature engineering'],
      progress: 0,
    },
    {
      week: 3,
      title: 'Building Models',
      description: 'Decision Trees, Random Forest, Neural Networks',
      topics: ['Scikit-learn', 'Model training', 'Evaluation', 'Python basics'],
      progress: 0,
    },
    {
      week: 4,
      title: 'Real-World Apps',
      description: 'Recommendations, Sentiment analysis, Clustering',
      topics: ['Movie recommendations', 'Text classification', 'Customer segmentation', 'Anomaly detection'],
      progress: 0,
    },
  ];

  const labs = [
    { num: 1, title: 'House Price Prediction', type: 'Regression', icon: '📈' },
    { num: 2, title: 'Email Spam Classifier', type: 'Classification', icon: '📧' },
    { num: 3, title: 'Algorithm Comparison', type: 'Comparison', icon: '⚖️' },
    { num: 4, title: 'Complete Spam Detector', type: 'Complete Project', icon: '✅' },
    { num: 5, title: 'Price Regression', type: 'Advanced', icon: '💰' },
    { num: 6, title: 'Image Classification', type: 'Advanced', icon: '🖼️' },
    { num: 7, title: 'Anomaly Detection', type: 'Advanced', icon: '🚨' },
    { num: 8, title: 'Time Series Prediction', type: 'Advanced', icon: '📊' },
    { num: 9, title: 'NLP & Text Analysis', type: 'Advanced', icon: '📝' },
    { num: 10, title: 'Ensemble Models', type: 'Advanced', icon: '🎯' },
  ];

  const tools = [
    { name: 'Python', desc: 'Programming language', color: 'from-blue-400 to-blue-600' },
    { name: 'scikit-learn', desc: 'ML algorithms', color: 'from-orange-400 to-orange-600' },
    { name: 'TensorFlow', desc: 'Deep learning', color: 'from-red-400 to-red-600' },
    { name: 'Pandas', desc: 'Data manipulation', color: 'from-indigo-400 to-indigo-600' },
    { name: 'NumPy', desc: 'Math operations', color: 'from-cyan-400 to-cyan-600' },
    { name: 'Google Colab', desc: 'Free cloud IDE', color: 'from-yellow-400 to-yellow-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col w-full gap-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary-container via-secondary-fixed to-secondary text-on-secondary shadow-2xl p-8 md:p-12">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-on-secondary/10 backdrop-blur-sm mb-6">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-semibold">25% of Your Learning</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4">Master AI & Machine Learning</h1>
          <p className="text-lg text-on-secondary/90 max-w-2xl mb-8">
            From zero to AI practitioner in 8 weeks. No math required, 10 hands-on labs, real-world applications.
          </p>

          <button
            onClick={() => navigate('resources')}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-surface text-secondary font-bold text-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Play className="w-5 h-5" />
            <span>Start Learning (Week 3)</span>
          </button>
        </div>
      </section>

      {/* 8-Week Learning Path */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-4xl font-bold mb-2">8-Week Learning Path</h2>
          <p className="text-on-surface-variant">Complete guide from fundamentals to advanced applications</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {weeks.map((w) => (
            <div
              key={w.week}
              className="rounded-xl p-6 bg-gradient-to-br from-surface-container-lowest to-surface-container-low border border-outline-variant hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs font-bold uppercase text-secondary mb-1 block">Week {w.week}</span>
                  <h3 className="text-xl font-bold">{w.title}</h3>
                </div>
                <Lightbulb className="w-6 h-6 text-secondary shrink-0" />
              </div>

              <p className="text-on-surface-variant text-sm mb-4">{w.description}</p>

              <div className="flex flex-wrap gap-2">
                {w.topics.map((topic, idx) => (
                  <span key={idx} className="text-xs bg-secondary/15 text-secondary px-3 py-1 rounded-full">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10 Hands-on Labs */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-4xl font-bold mb-2">10 Hands-On Labs</h2>
          <p className="text-on-surface-variant">Learn by doing - each lab includes working Python code</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {labs.map((lab) => (
            <div
              key={lab.num}
              className="rounded-lg p-4 bg-surface-container-lowest border border-outline-variant hover:border-secondary hover:shadow-lg transition-all group cursor-pointer"
            >
              <div className="text-3xl mb-2">{lab.icon}</div>
              <div className="text-xs font-bold text-secondary uppercase mb-2">Lab {lab.num}</div>
              <h4 className="font-bold text-sm mb-2 group-hover:text-secondary transition-colors">{lab.title}</h4>
              <span className="text-xs text-on-surface-variant bg-surface-container/50 px-2 py-1 rounded">
                {lab.type}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Tools You'll Learn */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-4xl font-bold mb-2">Tools & Libraries</h2>
          <p className="text-on-surface-variant">All free, all industry-standard</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool, idx) => (
            <div
              key={idx}
              className={`rounded-xl p-6 bg-gradient-to-br ${tool.color} text-white shadow-lg hover:shadow-xl transition-all group`}
            >
              <h3 className="font-bold text-lg mb-1 group-hover:translate-x-1 transition-transform">{tool.name}</h3>
              <p className="text-white/90 text-sm">{tool.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Topics */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-4xl font-bold mb-2">What You'll Learn</h2>
          <p className="text-on-surface-variant">Complete beginner-to-advanced progression</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Code className="w-5 h-5 text-secondary" />
              Fundamentals
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>What is AI and Machine Learning?</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Real-world AI examples (Netflix, Gmail, etc)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Key ML terminology explained simply</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>ML workflow from data to deployment</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-secondary" />
              Algorithms
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Decision Trees & Random Forest</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Neural Networks & Deep Learning</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Supervised vs Unsupervised Learning</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>When to use which algorithm</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-secondary" />
              Practical Skills
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Build models with scikit-learn</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Evaluate model performance</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Handle real datasets</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Deploy models for predictions</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-secondary" />
              Real-World Projects
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Recommendation systems</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Sentiment analysis</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Fraud detection</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <span>Time series forecasting</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl bg-gradient-to-br from-secondary to-secondary-fixed p-8 md:p-12 text-on-secondary text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Master AI & ML?</h2>
        <p className="text-on-secondary/90 mb-8 max-w-2xl mx-auto">
          Start Week 3 of your 90-day plan. Complete guide, 10 hands-on labs, all free tools.
        </p>
        <button
          onClick={() => navigate('resources')}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-surface text-secondary font-bold hover:shadow-xl transition-all hover:scale-105"
        >
          <ArrowRight className="w-5 h-5" />
          Start Learning
        </button>
      </section>
    </div>
  );
}
