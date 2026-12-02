import { Play, BookOpen, Zap, Award, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

export function HomePage() {
  const { navigate, dailyChecklist, toggleDailyChecklistItem } = useLearning();

  const doneChecklistCount = dailyChecklist.filter((c) => c.done).length;

  const learningPaths = [
    {
      title: 'SAP Foundation',
      description: 'Master SAP basics and architecture',
      duration: '2 weeks',
      level: 'Beginner',
      color: 'from-blue-400 to-blue-600',
      icon: '📚',
    },
    {
      title: 'EWM Quick Start',
      description: 'Learn warehouse management fast',
      duration: '3 weeks',
      level: 'Intermediate',
      color: 'from-purple-400 to-purple-600',
      icon: '⚡',
    },
    {
      title: 'EWM Specialist',
      description: 'Complete warehouse management mastery',
      duration: '12 weeks',
      level: 'Advanced',
      color: 'from-indigo-400 to-indigo-600',
      icon: '🏆',
    },
    {
      title: 'AI & ML',
      description: '8 weeks, 10 hands-on labs, no math',
      duration: '8 weeks',
      level: 'Beginner',
      color: 'from-green-400 to-green-600',
      icon: '🤖',
    },
    {
      title: 'Arabic',
      description: 'Zero to conversational in 8 days',
      duration: '8 days',
      level: 'Beginner',
      color: 'from-orange-400 to-orange-600',
      icon: '🗣️',
    },
    {
      title: 'German',
      description: 'Zero to conversational in 7 days',
      duration: '7 days',
      level: 'Beginner',
      color: 'from-red-400 to-red-600',
      icon: '🗣️',
    },
    {
      title: '90-Day Complete',
      description: 'All 4 subjects - Transform yourself',
      duration: '90 days',
      level: 'Expert',
      color: 'from-pink-400 to-pink-600',
      icon: '💪',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section with Gradient Background */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-fixed to-secondary text-on-primary py-16 md:py-24">
        {/* Animated Background Layers */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute -right-32 -top-32 w-80 h-80 rounded-full bg-on-primary blur-3xl animate-pulse" />
          <div className="absolute right-10 -bottom-20 w-96 h-96 rounded-full bg-tertiary-fixed blur-3xl animate-bounce" style={{ animationDuration: '4s' }} />
          <div className="absolute -left-40 top-1/3 w-96 h-96 rounded-full bg-primary-fixed blur-3xl" />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(90deg, #fff 1px, transparent 1px), linear-gradient(#fff 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h1 className="text-6xl md:text-7xl font-black mb-4 tracking-tight leading-tight">
              Master 4 Skills <br />
              <span className="bg-gradient-to-r from-tertiary-fixed via-on-primary to-tertiary bg-clip-text text-transparent">
                in 90 Days
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-on-primary/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              SAP/EWM Expert • AI/ML Practitioner • Arabic Speaker • German Speaker
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => navigate('learning-paths')}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-surface text-primary font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
              >
                <Zap className="w-6 h-6" />
                <span>Explore Paths</span>
              </button>
              <button
                onClick={() => navigate('roadmap')}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-on-primary/15 text-on-primary font-bold text-lg backdrop-blur-sm border-2 border-on-primary/30 hover:bg-on-primary/25 transition-all"
              >
                <BookOpen className="w-6 h-6" />
                <span>View Roadmap</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mt-12 pt-12 border-t border-on-primary/20">
              <div>
                <div className="text-3xl font-bold">7</div>
                <div className="text-sm text-on-primary/80">Learning Paths</div>
              </div>
              <div>
                <div className="text-3xl font-bold">34+</div>
                <div className="text-sm text-on-primary/80">Hands-on Labs</div>
              </div>
              <div>
                <div className="text-3xl font-bold">25k+</div>
                <div className="text-sm text-on-primary/80">Lines of Content</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Paths Grid */}
      <section className="flex-1 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-4">Choose Your Learning Path</h2>
            <p className="text-lg text-on-surface-variant">All paths integrated and organized for your 90-day transformation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
            {learningPaths.map((path, idx) => (
              <button
                key={idx}
                onClick={() => navigate('learning-paths')}
                className="rounded-xl p-6 bg-gradient-to-br from-surface-container-lowest to-surface-container-low border-2 border-outline-variant hover:border-primary/50 hover:shadow-xl transition-all group overflow-hidden relative text-left"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${path.color} opacity-0 group-hover:opacity-5 transition-opacity`} />

                <div className="relative z-10">
                  <div className="text-4xl mb-3">{path.icon}</div>
                  
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                    {path.title}
                  </h3>

                  <p className="text-sm text-on-surface-variant mb-4 line-clamp-2">
                    {path.description}
                  </p>

                  <div className="space-y-2 mb-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-on-surface-variant">Duration:</span>
                      <span className="font-semibold">{path.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-on-surface-variant">Level:</span>
                      <span className={`px-2 py-1 rounded-full font-semibold ${
                        path.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                        path.level === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
                        path.level === 'Advanced' ? 'bg-purple-100 text-purple-700' :
                        'bg-pink-100 text-pink-700'
                      }`}>
                        {path.level}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                    <span>Start</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Today's Checklist */}
      <section className="py-12 px-4 sm:px-6 bg-surface-container-lowest">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Today's Study Plan</h2>

          <div className="rounded-xl bg-surface-container-low border border-outline-variant p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-bold uppercase text-on-surface-variant">
                {doneChecklistCount} of {dailyChecklist.length} completed
              </span>
              <div className="text-3xl font-bold text-primary">{Math.round((doneChecklistCount / dailyChecklist.length) * 100)}%</div>
            </div>

            <div className="space-y-3">
              {dailyChecklist.map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-4 p-3 rounded-lg bg-surface-container cursor-pointer hover:bg-primary/5 transition-all group"
                >
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleDailyChecklistItem(item.id)}
                    className="w-5 h-5 accent-primary rounded cursor-pointer"
                  />
                  <span
                    className={`flex-1 font-medium ${
                      item.done ? 'text-on-surface-variant line-through' : 'text-on-surface'
                    }`}
                  >
                    {item.text}
                  </span>
                  {item.done && <CheckCircle2 className="w-5 h-5 text-primary" />}
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-r from-primary to-primary-fixed text-on-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform?</h2>
          <p className="text-lg text-on-primary/90 mb-8">
            7 learning paths. 34+ labs. 25,000+ lines of expert content. All organized in one beautiful learning hub.
          </p>
          <button
            onClick={() => navigate('learning-paths')}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-surface text-primary font-bold text-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Play className="w-6 h-6" />
            <span>Start Your Journey Now</span>
          </button>
        </div>
      </section>
    </div>
  );
}
