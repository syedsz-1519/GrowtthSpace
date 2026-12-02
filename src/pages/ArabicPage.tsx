import { BookOpen, Mic, Globe, Heart, Play, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

export function ArabicPage() {
  const { navigate } = useLearning();

  const days = [
    {
      day: 1,
      title: 'Arabic Alphabet - Part 1',
      description: 'Learn 7 letters (Alif to Kha)',
      focus: '28-letter alphabet + 4 forms each',
      icon: '🔤',
    },
    {
      day: 2,
      title: 'Arabic Alphabet - Part 2',
      description: 'Complete alphabet + connecting rules',
      focus: 'All 28 letters mastered',
      icon: '📝',
    },
    {
      day: 3,
      title: 'Greetings & Polite Phrases',
      description: '20+ essential phrases',
      focus: 'Salaam, Shukran, Afwan, etc',
      icon: '👋',
    },
    {
      day: 4,
      title: 'Numbers, Colors, Days',
      description: 'Build 50-word vocabulary',
      focus: 'Count to 20, colors, food',
      icon: '🎨',
    },
    {
      day: 5,
      title: 'Conversation 1 & 2',
      description: 'Meeting someone + Café',
      focus: 'Real dialogues practiced',
      icon: '💬',
    },
    {
      day: 6,
      title: 'Conversation 3 + Reading',
      description: 'Market shopping + Text reading',
      focus: 'Read simple Arabic stories',
      icon: '📖',
    },
    {
      day: 7,
      title: 'Quranic Basics',
      description: 'Religious phrases explained',
      focus: 'Al-Fatihah, Islamic terms',
      icon: '📿',
    },
    {
      day: 8,
      title: 'Final Project',
      description: 'Record 2-minute introduction',
      focus: 'All skills combined',
      icon: '🎬',
    },
  ];

  const vocabulary = [
    { category: 'Greetings', items: ['السلام عليكم', 'صباح الخير', 'تصبح على خير', 'وداعاً'] },
    { category: 'Family', items: ['أب', 'أم', 'أخ', 'أخت', 'جد', 'جدة'] },
    { category: 'Food', items: ['خبز', 'ماء', 'شاي', 'قهوة', 'تفاح', 'لحم'] },
    { category: 'Places', items: ['بيت', 'مدرسة', 'مسجد', 'متجر', 'حديقة'] },
    { category: 'Numbers', items: ['واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة'] },
    { category: 'Colors', items: ['أحمر', 'أزرق', 'أخضر', 'أصفر', 'أسود'] },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col w-full gap-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-100 via-orange-100 to-orange-200 text-on-surface shadow-2xl p-8 md:p-12">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-900/10 backdrop-blur-sm mb-6">
            <Sparkles className="w-4 h-4 text-orange-800" />
            <span className="text-sm font-semibold text-orange-900">8% of Your Learning · Start Anytime</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-orange-900 mb-4">Learn Arabic</h1>
          <p className="text-lg text-orange-800 max-w-2xl mb-8">
            From complete beginner to conversational. Urdu-speaker optimized. 8 days or spread over weeks.
          </p>

          <button
            onClick={() => navigate('resources')}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-orange-700 text-white font-bold text-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Play className="w-5 h-5" />
            <span>Start Learning Arabic</span>
          </button>
        </div>
      </section>

      {/* 8-Day Learning Path */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-4xl font-bold mb-2">8-Day Learning Path</h2>
          <p className="text-on-surface-variant">Complete beginner to conversational in one week (or spread it out)</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {days.map((d) => (
            <div
              key={d.day}
              className="rounded-xl p-6 bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200 hover:shadow-lg hover:border-orange-400 transition-all"
            >
              <div className="text-3xl mb-3">{d.icon}</div>
              <span className="text-xs font-bold uppercase text-orange-700 mb-1 block">Day {d.day}</span>
              <h3 className="font-bold text-base mb-2">{d.title}</h3>
              <p className="text-xs text-on-surface-variant mb-3">{d.description}</p>
              <div className="text-xs bg-orange-200/50 text-orange-900 px-3 py-1 rounded-full inline-block">
                {d.focus}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vocabulary Breakdown */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-4xl font-bold mb-2">Build 50+ Word Vocabulary</h2>
          <p className="text-on-surface-variant">Essential words organized by category</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vocabulary.map((vocab, idx) => (
            <div
              key={idx}
              className="rounded-xl p-6 bg-gradient-to-br from-surface-container-lowest to-surface-container-low border border-outline-variant hover:shadow-lg transition-all"
            >
              <h3 className="font-bold text-lg mb-4 text-orange-700">{vocab.category}</h3>
              <div className="flex flex-wrap gap-2">
                {vocab.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-2 rounded-lg bg-orange-100 text-orange-900 text-sm font-medium hover:bg-orange-200 transition-colors cursor-pointer"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8 Labs */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-4xl font-bold mb-2">8 Hands-On Labs</h2>
          <p className="text-on-surface-variant">Learn by practicing real conversations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl p-6 bg-orange-50 border-2 border-orange-200">
            <div className="text-3xl mb-3">✍️</div>
            <h4 className="font-bold mb-2">Lab 1: Write Your Name</h4>
            <p className="text-sm text-on-surface-variant">Convert your name to Arabic letters</p>
          </div>
          <div className="rounded-xl p-6 bg-orange-50 border-2 border-orange-200">
            <div className="text-3xl mb-3">📚</div>
            <h4 className="font-bold mb-2">Lab 2: Vocabulary Building</h4>
            <p className="text-sm text-on-surface-variant">Master 50+ words organized by category</p>
          </div>
          <div className="rounded-xl p-6 bg-orange-50 border-2 border-orange-200">
            <div className="text-3xl mb-3">💬</div>
            <h4 className="font-bold mb-2">Lab 3-5: Conversations</h4>
            <p className="text-sm text-on-surface-variant">Practice 3 real-world conversations</p>
          </div>
          <div className="rounded-xl p-6 bg-orange-50 border-2 border-orange-200">
            <div className="text-3xl mb-3">📖</div>
            <h4 className="font-bold mb-2">Lab 6: Reading Practice</h4>
            <p className="text-sm text-on-surface-variant">Read simple Arabic text aloud</p>
          </div>
          <div className="rounded-xl p-6 bg-orange-50 border-2 border-orange-200">
            <div className="text-3xl mb-3">📿</div>
            <h4 className="font-bold mb-2">Lab 7: Quranic Basics</h4>
            <p className="text-sm text-on-surface-variant">Learn Al-Fatihah and religious phrases</p>
          </div>
          <div className="rounded-xl p-6 bg-orange-50 border-2 border-orange-200">
            <div className="text-3xl mb-3">🎬</div>
            <h4 className="font-bold mb-2">Lab 8: Final Project</h4>
            <p className="text-sm text-on-surface-variant">Record 2-minute Arabic introduction</p>
          </div>
        </div>
      </section>

      {/* Key Learning Outcomes */}
      <section className="flex flex-col gap-6">
        <h2 className="text-4xl font-bold">What You'll Achieve</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-orange-700" />
              Reading & Writing
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Read and write Arabic alphabet</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Recognize 50+ Arabic words</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Read simple Arabic stories</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Write your name in Arabic</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Mic className="w-5 h-5 text-orange-700" />
              Speaking & Listening
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Speak with correct pronunciation</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Have 3+ real conversations</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Understand spoken Arabic basics</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Introduce yourself confidently</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-orange-700" />
              Cultural Understanding
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Understand Quranic basics</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Learn Islamic religious phrases</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Connect with Arab culture</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Be confident in Arab countries</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-orange-700" />
              Practical Skills
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Greet properly in formal & casual</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Order food at café</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Shop at market</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-orange-700 shrink-0 mt-1" />
                <span>Ask for help & directions</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Free Resources */}
      <section className="rounded-xl p-8 bg-orange-50 border-2 border-orange-200">
        <h2 className="text-2xl font-bold mb-4">Free Resources</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <h4 className="font-bold text-orange-900 mb-2">YouTube Channels</h4>
            <ul className="text-sm text-on-surface-variant space-y-1">
              <li>• Learn Arabic with Maha</li>
              <li>• Arabic with Emma</li>
              <li>• Holy Quran Academy</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-orange-900 mb-2">Apps (Free Tier)</h4>
            <ul className="text-sm text-on-surface-variant space-y-1">
              <li>• Duolingo Arabic</li>
              <li>• Memrise Arabic</li>
              <li>• Anki Flashcards</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-orange-900 mb-2">Websites</h4>
            <ul className="text-sm text-on-surface-variant space-y-1">
              <li>• BBC Learning Arabic</li>
              <li>• Almaany.com (Dictionary)</li>
              <li>• Forvo (Pronunciation)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl bg-gradient-to-br from-orange-600 to-orange-700 p-8 md:p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Learn Arabic?</h2>
        <p className="text-white/90 mb-8 max-w-2xl mx-auto">
          8 days to basic conversational Arabic. No prerequisites. Start anytime, parallels your SAP learning.
        </p>
        <button
          onClick={() => navigate('resources')}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-orange-700 font-bold hover:shadow-xl transition-all hover:scale-105"
        >
          <ArrowRight className="w-5 h-5" />
          Start Now
        </button>
      </section>
    </div>
  );
}
