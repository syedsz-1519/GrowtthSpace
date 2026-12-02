import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Brain, Languages, Trophy, TrendingUp, Zap } from 'lucide-react';

export function DashboardPage() {
  const { user } = useAuth();

  const subjects = [
    {
      id: 'sap-ewm',
      title: 'SAP EWM',
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500',
      progress: 0,
      totalTopics: 120,
      totalCards: 420,
      nextReview: '15 cards'
    },
    {
      id: 'ai-ml',
      title: 'AI & ML',
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      progress: 0,
      totalTopics: 100,
      totalCards: 200,
      nextReview: 'Not started'
    },
    {
      id: 'arabic',
      title: 'Arabic',
      icon: Languages,
      color: 'from-green-500 to-emerald-500',
      progress: 0,
      totalTopics: 40,
      totalCards: 150,
      nextReview: 'Not started'
    },
    {
      id: 'german',
      title: 'German',
      icon: Languages,
      color: 'from-orange-500 to-red-500',
      progress: 0,
      totalTopics: 40,
      totalCards: 150,
      nextReview: 'Not started'
    }
  ];

  const stats = [
    { label: 'Study Streak', value: '0 days', icon: Zap, color: 'text-yellow-400' },
    { label: 'Cards Reviewed', value: '0', icon: BookOpen, color: 'text-blue-400' },
    { label: 'Topics Completed', value: '0/300', icon: Trophy, color: 'text-purple-400' },
    { label: 'Weekly Progress', value: '+0%', icon: TrendingUp, color: 'text-green-400' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <img src="/logo.png" alt="GrowthSpace" className="h-10 w-auto" />
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Welcome back, {user?.displayName?.split(' ')[0] || 'Learner'}! 👋
                </h1>
                <p className="text-gray-300 mt-1">Ready to continue your learning journey with GrowthSpace?</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Learning Paths */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Your Learning Paths</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subjects.map((subject) => (
              <Link
                key={subject.id}
                to={`/app/subjects/${subject.id}`}
                className="group relative overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${subject.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${subject.color}`}>
                      <subject.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{subject.title}</h3>
                      <p className="text-sm text-gray-400">{subject.totalCards} flashcards</p>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Progress</span>
                    <span>{subject.progress}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${subject.color} transition-all duration-500`}
                      style={{ width: `${subject.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <span className="text-gray-400">Next review: </span>
                    <span className="text-white font-medium">{subject.nextReview}</span>
                  </div>
                  <span className="text-indigo-400 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4">🎯 Start Your First Session</h2>
          <p className="text-indigo-100 mb-6">
            Begin with SAP EWM flashcards and start building your knowledge foundation
          </p>
          <Link
            to="/app/flashcards/sap-ewm"
            className="inline-flex items-center px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100 transform hover:scale-105 transition"
          >
            Start Learning
            <Zap className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
