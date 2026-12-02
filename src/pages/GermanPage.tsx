import { BookOpen, Mic, Globe, Zap, Play, CheckCircle2, ArrowRight, Award } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

export function GermanPage() {
  const { navigate } = useLearning();

  const days = [
    {
      day: 1,
      title: 'German Alphabet & Sounds',
      description: 'Learn 26 letters + 4 special (Ä Ö Ü ß)',
      focus: 'Pronunciation rules explained',
      icon: '🔤',
    },
    {
      day: 2,
      title: 'More Alphabet + Practice',
      description: 'Complete alphabet mastery',
      focus: 'Speak German sounds correctly',
      icon: '🎙️',
    },
    {
      day: 3,
      title: 'Greetings & Politeness',
      description: 'Common phrases & etiquette',
      focus: 'Guten Tag, Danke, Bitte',
      icon: '👋',
    },
    {
      day: 4,
      title: 'Numbers, Food, Family',
      description: 'Build 50+ word vocabulary',
      focus: 'Count to 20, colors, days',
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
      description: 'Train station + Text reading',
      focus: 'Read simple German text',
      icon: '📖',
    },
    {
      day: 7,
      title: 'Grammar Basics',
      description: 'Gender (der/die/das)',
      focus: 'Simple sentence building',
      icon: '📝',
    },
  ];

  const vocabulary = [
    { 
      word: 'Guten Tag', 
      meaning: 'Good day (formal greeting)', 
      pronunciation: 'GOO-ten tahg',
      urdu: 'صرف رسمی سلام'
    },
    { 
      word: 'Danke', 
      meaning: 'Thank you', 
      pronunciation: 'DAHN-kuh',
      urdu: 'شکریہ'
    },
    { 
      word: 'Bitte', 
      meaning: 'Please / You\'re welcome', 
      pronunciation: 'BIT-tuh',
      urdu: 'براہ کرم'
    },
    { 
      word: 'Ja', 
      meaning: 'Yes', 
      pronunciation: 'Yah',
      urdu: 'جی'
    },
    { 
      word: 'Nein', 
      meaning: 'No', 
      pronunciation: 'Nyn',
      urdu: 'نہیں'
    },
    { 
      word: 'Haus', 
      meaning: 'House', 
      pronunciation: 'HOUSE',
      urdu: 'گھر'
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col w-full gap-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-100 via-indigo-100 to-indigo-200 text-on-surface shadow-2xl p-8 md:p-12">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-900/10 backdrop-blur-sm mb-6">
            <Zap className="w-4 h-4 text-indigo-800" />
            <span className="text-sm font-semibold text-indigo-900">7% of Your Learning · Start Anytime</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-indigo-900 mb-4">Learn Deutsch</h1>
          <p className="text-lg text-indigo-800 max-w-2xl mb-8">
            From complete beginner to conversational. 7 days or spread over weeks. No math required!
          </p>

          <button
            onClick={() => navigate('resources')}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-indigo-700 text-white font-bold text-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Play className="w-5 h-5" />
            <span>Start Learning German</span>
          </button>
        </div>
      </section>

      {/* 7-Day Learning Path */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-4xl font-bold mb-2">7-Day Learning Path</h2>
          <p className="text-on-surface-variant">Complete beginner to conversational in one week</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {days.map((d) => (
            <div
              key={d.day}
              className="rounded-xl p-4 bg-gradient-to-br from-indigo-50 to-blue-50 border-2 border-indigo-200 hover:shadow-lg hover:border-indigo-400 transition-all"
            >
              <div className="text-2xl mb-2">{d.icon}</div>
              <span className="text-xs font-bold uppercase text-indigo-700 mb-1 block">Day {d.day}</span>
              <h3 className="font-bold text-sm mb-2">{d.title}</h3>
              <p className="text-xs text-on-surface-variant">{d.focus}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key German Features */}
      <section className="flex flex-col gap-6">
        <h2 className="text-4xl font-bold">German Basics Explained</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl p-6 bg-indigo-50 border-2 border-indigo-200">
            <h3 className="font-bold text-lg text-indigo-900 mb-4">🔤 4 Special Letters</h3>
            <div className="space-y-3">
              <div className="p-3 bg-white rounded border-l-4 border-indigo-500">
                <div className="font-bold">Ä (A-Umlaut)</div>
                <div className="text-sm text-on-surface-variant">Like "a" but longer, more open</div>
              </div>
              <div className="p-3 bg-white rounded border-l-4 border-indigo-500">
                <div className="font-bold">Ö (O-Umlaut)</div>
                <div className="text-sm text-on-surface-variant">Like "o" with pursed lips</div>
              </div>
              <div className="p-3 bg-white rounded border-l-4 border-indigo-500">
                <div className="font-bold">Ü (U-Umlaut)</div>
                <div className="text-sm text-on-surface-variant">Like "u" but lips pursed</div>
              </div>
              <div className="p-3 bg-white rounded border-l-4 border-indigo-500">
                <div className="font-bold">ß (Eszett)</div>
                <div className="text-sm text-on-surface-variant">Sounds like "z" in "zoo"</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl p-6 bg-indigo-50 border-2 border-indigo-200">
            <h3 className="font-bold text-lg text-indigo-900 mb-4">📝 Grammar Basics</h3>
            <div className="space-y-3">
              <div className="p-3 bg-white rounded border-l-4 border-indigo-500">
                <div className="font-bold">Gender of Nouns</div>
                <div className="text-sm text-on-surface-variant">der (M), die (F), das (N)</div>
              </div>
              <div className="p-3 bg-white rounded border-l-4 border-indigo-500">
                <div className="font-bold">Capitalization</div>
                <div className="text-sm text-on-surface-variant">All nouns are CAPITALIZED</div>
              </div>
              <div className="p-3 bg-white rounded border-l-4 border-indigo-500">
                <div className="font-bold">Word Order</div>
                <div className="text-sm text-on-surface-variant">Subject-Verb-Object (like English!)</div>
              </div>
              <div className="p-3 bg-white rounded border-l-4 border-indigo-500">
                <div className="font-bold">Compound Words</div>
                <div className="text-sm text-on-surface-variant">German combines words creatively</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Essential Vocabulary */}
      <section className="flex flex-col gap-6">
        <h2 className="text-4xl font-bold">Essential Vocabulary (Sample)</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vocabulary.map((v, idx) => (
            <div
              key={idx}
              className="rounded-xl p-4 bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="font-bold text-lg text-indigo-900">{v.word}</div>
                  <div className="text-xs text-indigo-700 italic mb-2">{v.pronunciation}</div>
                  <div className="text-sm text-on-surface">{v.meaning}</div>
                </div>
                <Mic className="w-5 h-5 text-indigo-600 shrink-0 hover:scale-110 transition-transform cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8 Labs */}
      <section className="flex flex-col gap-6">
        <h2 className="text-4xl font-bold">8 Hands-On Labs</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: 1, title: 'Pronounce 10 Words', icon: '🔊' },
            { num: 2, title: 'Build Vocabulary', icon: '📚' },
            { num: 3, title: '3 Conversations', icon: '💬' },
            { num: 4, title: 'Read German Text', icon: '📖' },
            { num: 5, title: 'Cultural Facts', icon: '🌍' },
            { num: 6, title: 'Common Phrases', icon: '💬' },
            { num: 7, title: 'Listen & Repeat', icon: '🎧' },
            { num: 8, title: 'Final Project', icon: '🎬' },
          ].map((lab) => (
            <div
              key={lab.num}
              className="rounded-xl p-6 bg-gradient-to-br from-indigo-50 to-blue-50 border-2 border-indigo-200 hover:shadow-lg transition-all"
            >
              <div className="text-3xl mb-3">{lab.icon}</div>
              <div className="text-xs font-bold text-indigo-700 uppercase mb-1">Lab {lab.num}</div>
              <h4 className="font-bold">{lab.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Key Learning Outcomes */}
      <section className="flex flex-col gap-6">
        <h2 className="text-4xl font-bold">What You'll Achieve</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-700" />
              Reading & Writing
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Perfect German pronunciation</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Recognize 50+ German words</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Read simple German stories</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Understand basic grammar</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Mic className="w-5 h-5 text-indigo-700" />
              Speaking & Listening
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Speak with correct accent</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Have 3 real conversations</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Introduce yourself confidently</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Handle basic conversations</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-indigo-700" />
              Practical Skills
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Order food at restaurant</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Buy train tickets</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Ask for directions</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Ready for Germany trip!</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-700" />
              Cultural Knowledge
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Understand German culture</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Know 20+ fun German facts</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Appreciate German language logic</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-1" />
                <span>Confident in German-speaking countries</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Free Resources */}
      <section className="rounded-xl p-8 bg-indigo-50 border-2 border-indigo-200">
        <h2 className="text-2xl font-bold mb-4 text-indigo-900">Free Learning Resources</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <h4 className="font-bold text-indigo-900 mb-2">YouTube Channels</h4>
            <ul className="text-sm text-on-surface-variant space-y-1">
              <li>• Easy German</li>
              <li>• Learn German with Masha</li>
              <li>• Deutsch Learning</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-indigo-900 mb-2">Apps (Free Tier)</h4>
            <ul className="text-sm text-on-surface-variant space-y-1">
              <li>• Duolingo German</li>
              <li>• Memrise German</li>
              <li>• Deutsche Welle</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-indigo-900 mb-2">Websites</h4>
            <ul className="text-sm text-on-surface-variant space-y-1">
              <li>• Langenscheidt (Dictionary)</li>
              <li>• Lingoni German</li>
              <li>• Forvo (Pronunciation)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interesting Facts */}
      <section className="rounded-xl p-8 bg-blue-50 border-2 border-blue-200">
        <h2 className="text-2xl font-bold mb-4 text-blue-900">Fun German Facts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded border-l-4 border-blue-500">
            <div className="font-bold text-blue-900 mb-1">Longest Word</div>
            <div className="text-sm">"Donaudampfschifffahrtsgesellschaftskapitän" (79 letters!) means Danube steamship company captain</div>
          </div>
          <div className="p-4 bg-white rounded border-l-4 border-blue-500">
            <div className="font-bold text-blue-900 mb-1">Compound Words</div>
            <div className="text-sm">Germans combine words creatively: Schule (school) + Arbeit (work) = Schultag (school day)</div>
          </div>
          <div className="p-4 bg-white rounded border-l-4 border-blue-500">
            <div className="font-bold text-blue-900 mb-1">Expressions</div>
            <div className="text-sm">"Ich habe Schmetterlinge im Bauch" = "I have butterflies in my stomach" (nervous)</div>
          </div>
          <div className="p-4 bg-white rounded border-l-4 border-blue-500">
            <div className="font-bold text-blue-900 mb-1">Formal vs Informal</div>
            <div className="text-sm">Use "Sie" (formal) with elders/bosses, "Du" (informal) with friends/peers</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-700 p-8 md:p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Learn German?</h2>
        <p className="text-white/90 mb-8 max-w-2xl mx-auto">
          7 days to basic conversational German. Start anytime, parallels your SAP and language learning.
        </p>
        <button
          onClick={() => navigate('resources')}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-indigo-700 font-bold hover:shadow-xl transition-all hover:scale-105"
        >
          <ArrowRight className="w-5 h-5" />
          Start Now
        </button>
      </section>
    </div>
  );
}
