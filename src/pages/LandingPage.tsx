import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Brain, Languages, Award, ChartBar, Zap } from 'lucide-react';
import { setSEOMeta, setCanonicalUrl } from '../lib/seo';

export function LandingPage() {
  useEffect(() => {
    // Set SEO meta tags for landing page
    setSEOMeta({
      title: 'GrowthSpace — Master SAP EWM, AI/ML, Arabic & German',
      description: 'Professional learning platform with 950+ flashcards. Master SAP EWM warehouse management, AI/ML, Arabic, and German with interactive flashcards, spaced repetition, and progress tracking.',
      keywords: ['SAP EWM', 'Learning', 'Flashcards', 'Arabic', 'German', 'AI/ML', 'Warehouse Management', 'GrowthSpace'],
      type: 'website',
    });
    setCanonicalUrl('https://growthspace-syed.web.app/');
  }, []);
  const subjects = [
    {
      title: 'SAP EWM',
      description: '120+ topics covering warehouse management, inbound/outbound processes, and T-codes',
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500',
      progress: '60% Priority'
    },
    {
      title: 'AI & Machine Learning',
      description: '100+ topics on neural networks, algorithms, and practical implementations',
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      progress: '25% Priority'
    },
    {
      title: 'Arabic Language',
      description: '40+ topics with 500+ vocabulary words and cultural context',
      icon: Languages,
      color: 'from-green-500 to-emerald-500',
      progress: '8% Priority'
    },
    {
      title: 'German Language',
      description: '40+ topics with 500+ vocabulary words and grammar foundations',
      icon: Languages,
      color: 'from-orange-500 to-red-500',
      progress: '7% Priority'
    }
  ];

  const features = [
    {
      title: 'Interactive Flashcards',
      description: 'Spaced repetition algorithm ensures you learn efficiently and retain knowledge',
      icon: Zap
    },
    {
      title: 'Progress Tracking',
      description: 'Detailed analytics and charts show your learning journey across all subjects',
      icon: ChartBar
    },
    {
      title: 'Hands-on Scenarios',
      description: 'Real-world SAP scenarios with step-by-step execution guidance',
      icon: Award
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-white/10 backdrop-blur-sm bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img src="/logo.png" alt="GrowthSpace" className="h-10 w-auto" />
              <div>
                <span className="text-2xl font-bold text-white">GrowthSpace</span>
                <p className="text-xs text-indigo-400">Personal Learning Platform</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <Link
                to="/login"
                className="px-4 py-2 text-white hover:text-indigo-300 transition"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Master 4 Subjects.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                One Platform.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Your comprehensive learning platform for SAP EWM, AI/ML, Arabic, and German.
              950+ flashcards, hands-on scenarios, and intelligent progress tracking.
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg hover:bg-indigo-700 transform hover:scale-105 transition"
            >
              Start Learning Free
              <Zap className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white text-center mb-16">
            What You'll Learn
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {subjects.map((subject) => (
              <div
                key={subject.title}
                className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 hover:bg-white/10 transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${subject.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                <subject.icon className="h-12 w-12 text-indigo-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">{subject.title}</h3>
                <p className="text-gray-300 mb-4">{subject.description}</p>
                <div className="inline-flex items-center px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm">
                  {subject.progress}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white text-center mb-16">
            Powerful Learning Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition"
              >
                <feature.icon className="h-10 w-10 text-indigo-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="text-xl text-indigo-100 mb-8">
              Join now and get access to 950+ flashcards across 4 subjects
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center px-8 py-4 bg-white text-indigo-600 text-lg font-semibold rounded-lg hover:bg-gray-100 transform hover:scale-105 transition"
            >
              Create Free Account
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-400">
            © 2024 GrowthSpace. Your personal learning platform for professional growth.
          </p>
        </div>
      </footer>
    </div>
  );
}
