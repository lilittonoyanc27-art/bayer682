import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Globe, 
  BookOpenCheck,
  AlertCircle,
  Lightbulb,
  Award,
  ChevronDown,
  ChevronUp,
  Sparkle,
  Gamepad2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GRAMMAR_LESSONS, INTERACTIVE_EXERCISES } from './data';
import { TopicId, SortingItem, Question, AccentItem } from './types';
import { InteractiveGames } from './InteractiveGames';

export default function App() {
  // Navigation & Tabs
  const [appTab, setAppTab] = useState<'lessons' | 'games'>('lessons');
  const [activeTopic, setActiveTopic] = useState<TopicId>('gender');
  const [subTab, setSubTab] = useState<'theory' | 'practice'>('theory');
  const [expandedSubtopic, setExpandedSubtopic] = useState<number | null>(0);
  const [largeFont, setLargeFont] = useState<boolean>(true);

  // Score states for local progress indicators
  const [progress, setProgress] = useState<Record<TopicId, { completed: boolean; score: number }>>({
    gender: { completed: false, score: 0 },
    agreement: { completed: false, score: 0 },
    articles: { completed: false, score: 0 },
    accents: { completed: false, score: 0 },
    exceptions: { completed: false, score: 0 }
  });

  // GENDER SORTING GAME STATE
  const [sortingItems, setSortingItems] = useState<SortingItem[]>([]);
  const [currentSortingIndex, setCurrentSortingIndex] = useState<number>(0);
  const [sortingCompleted, setSortingCompleted] = useState<boolean>(false);
  const [sortingScore, setSortingScore] = useState<number>(0);
  const [sortingFeedback, setSortingFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);

  // QUIZ STATE
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [showQuizExplanation, setShowQuizExplanation] = useState<boolean>(false);

  // ACCENTS GAME STATE
  const [accentItems, setAccentItems] = useState<AccentItem[]>([]);
  const [currentAccentIndex, setCurrentAccentIndex] = useState<number>(0);
  const [selectedSyllable, setSelectedSyllable] = useState<number | null>(null);
  const [selectedNeedsTilde, setSelectedNeedsTilde] = useState<boolean | null>(null);
  const [accentFeedback, setAccentFeedback] = useState<{
    isCorrect: boolean;
    hasChecked: boolean;
    explanation: string;
  } | null>(null);
  const [accentScore, setAccentScore] = useState<number>(0);
  const [accentCompleted, setAccentCompleted] = useState<boolean>(false);

  // Initializing game data on tab change
  useEffect(() => {
    resetExercises();
  }, [activeTopic]);

  const resetExercises = () => {
    const data = INTERACTIVE_EXERCISES[activeTopic];
    
    // Reset Sorting Game
    if (data.sorting) {
      // Shuffle sorting items
      const shuffled = [...data.sorting].sort(() => Math.random() - 0.5);
      setSortingItems(shuffled);
    } else {
      setSortingItems([]);
    }
    setCurrentSortingIndex(0);
    setSortingCompleted(false);
    setSortingScore(0);
    setSortingFeedback(null);

    // Reset Quiz
    if (data.questions) {
      setCurrentQuestions(data.questions);
    } else {
      setCurrentQuestions([]);
    }
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setQuizCompleted(false);
    setQuizScore(0);
    setShowQuizExplanation(false);

    // Reset Accents
    if (data.accents) {
      const shuffledAcc = [...data.accents].sort(() => Math.random() - 0.5);
      setAccentItems(shuffledAcc);
    } else {
      setAccentItems([]);
    }
    setCurrentAccentIndex(0);
    setSelectedSyllable(null);
    setSelectedNeedsTilde(null);
    setAccentFeedback(null);
    setAccentScore(0);
    setAccentCompleted(false);
  };

  // HANDLERS FOR GENDER SORTING
  const handleSort = (choice: 'masculine' | 'feminine') => {
    if (sortingFeedback) return; // Prevent double clicking

    const currentItem = sortingItems[currentSortingIndex];
    const isCorrect = currentItem.category === choice;
    
    if (isCorrect) {
      setSortingScore(prev => prev + 1);
    }

    setSortingFeedback({
      isCorrect,
      text: isCorrect 
        ? `¡Excelente! Լիովին ճիշտ է։ ${currentItem.explanation}`
        : `¡Ojo! Այնքան էլ այդպես չէ։ ${currentItem.explanation}`
    });
  };

  const nextSortingItem = () => {
    setSortingFeedback(null);
    if (currentSortingIndex + 1 < sortingItems.length) {
      setCurrentSortingIndex(prev => prev + 1);
    } else {
      setSortingCompleted(true);
      // Update overall progress
      const finalScore = Math.round((sortingScore / sortingItems.length) * 100);
      setProgress(prev => ({
        ...prev,
        [activeTopic]: { completed: true, score: Math.max(prev[activeTopic].score, finalScore) }
      }));
    }
  };

  // HANDLERS FOR QUIZ
  const handleAnswerSelect = (option: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(option);
    const isCorrect = option === currentQuestions[currentQuestionIndex].correctAnswer;
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }
    setShowQuizExplanation(true);
  };

  const nextQuizQuestion = () => {
    setSelectedAnswer(null);
    setShowQuizExplanation(false);
    if (currentQuestionIndex + 1 < currentQuestions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setQuizCompleted(true);
      const finalScore = Math.round((quizScore / currentQuestions.length) * 100);
      setProgress(prev => ({
        ...prev,
        [activeTopic]: { completed: true, score: Math.max(prev[activeTopic].score, finalScore) }
      }));
    }
  };

  // HANDLERS FOR ACCENTS
  const handleAccentSyllableClick = (idx: number) => {
    if (accentFeedback?.hasChecked) return;
    setSelectedSyllable(idx);
  };

  const handleAccentNeedsTildeClick = (val: boolean) => {
    if (accentFeedback?.hasChecked) return;
    setSelectedNeedsTilde(val);
  };

  const handleAccentSubmit = () => {
    if (selectedSyllable === null || selectedNeedsTilde === null) return;
    
    const currentItem = accentItems[currentAccentIndex];
    const isSyllableCorrect = selectedSyllable === currentItem.stressedSyllableIndex;
    const isTildeCorrect = selectedNeedsTilde === currentItem.needsTilde;
    const isCorrect = isSyllableCorrect && isTildeCorrect;

    if (isCorrect) {
      setAccentScore(prev => prev + 1);
    }

    let feedbackText = '';
    if (isCorrect) {
      feedbackText = `¡Perfecto! Դուք բացարձակապես ճիշտ որոշեցիք ամեն ինչ։ «${currentItem.word}» բառը պատկանում է ${currentItem.classification} տիպին։ ${currentItem.explanation}`;
    } else {
      feedbackText = `Այնքան էլ ճիշտ չէ։ Ճիշտ պատասխանը՝ `;
      if (!isSyllableCorrect && !isTildeCorrect) {
        feedbackText += `շեշտն ընկնում է «${currentItem.syllables[currentItem.stressedSyllableIndex]}» վանկի վրա և գրաֆիկական շեշտադրումը (tilde) ${currentItem.needsTilde ? 'ԱՆՀՐԱԺԵՇՏ Է' : 'ԱՆՀՐԱԺԵՇՏ ՉԷ'}։`;
      } else if (!isSyllableCorrect) {
        feedbackText += `շեշտն ընկնում է «${currentItem.syllables[currentItem.stressedSyllableIndex]}» վանկի վրա։`;
      } else {
        feedbackText += `գրաֆիկական շեշտադրումը (tilde) այս բառում ${currentItem.needsTilde ? 'ԱՆՀՐԱԺԵՇՏ Է' : 'ԱՆՀՐԱԺԵՇՏ ՉԷ'}։`;
      }
      feedbackText += ` Բառը հանդիսանում է ${currentItem.classification}։ ${currentItem.explanation}`;
    }

    setAccentFeedback({
      isCorrect,
      hasChecked: true,
      explanation: feedbackText
    });
  };

  const nextAccentItem = () => {
    setSelectedSyllable(null);
    setSelectedNeedsTilde(null);
    setAccentFeedback(null);
    if (currentAccentIndex + 1 < accentItems.length) {
      setCurrentAccentIndex(prev => prev + 1);
    } else {
      setAccentCompleted(true);
      const finalScore = Math.round((accentScore / accentItems.length) * 100);
      setProgress(prev => ({
        ...prev,
        [activeTopic]: { completed: true, score: Math.max(prev[activeTopic].score, finalScore) }
      }));
    }
  };

  const currentLesson = GRAMMAR_LESSONS[activeTopic];

  return (
    <div className={`min-h-screen text-slate-100 selection:bg-blue-500/30 flex flex-col transition-all duration-300 relative overflow-x-hidden ${largeFont ? 'text-lg [&_p]:text-base [&_span]:text-base [&_button]:text-base [&_h3]:text-xl [&_h4]:text-lg [&_span.text-xs]:text-sm [&_p.text-xs]:text-sm [&_p.text-sm]:text-base [&_div.text-xs]:text-sm [&_button.text-xs]:text-sm [&_button.text-sm]:text-base [&_span.text-sm]:text-base [&_li]:text-base' : 'text-sm'}`}>
      {/* Background radial glows from Design HTML */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-600/15 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-900/25 via-transparent to-transparent pointer-events-none" />
      
      {/* HEADER NAVBAR */}
      <header id="app_header" className="sticky top-0 z-40 bg-white/5 backdrop-blur-md border-b border-white/10 px-4 py-3 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-yellow-400 to-red-500 rounded-xl shadow-lg flex items-center justify-center font-bold text-slate-900">
              <span className="font-display font-bold text-xl tracking-tighter">Á</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-bold text-xl tracking-tight text-white">Acento</h1>
              </div>
              <p className="text-xs text-slate-400">Իսպաներենի կառուցվածքի և տրամաբանության ըմբռնում</p>
            </div>
          </div>

          {/* Primary Navigation Tabs */}
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 backdrop-blur-md" id="primary_app_tabs">
            <button
              id="nav_lessons_btn"
              onClick={() => setAppTab('lessons')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                appTab === 'lessons' 
                  ? 'bg-blue-600 text-white border border-blue-500/30 shadow-lg' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Քերականության դասընթաց</span>
            </button>
            <button
              id="nav_games_btn"
              onClick={() => setAppTab('games')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                appTab === 'games' 
                  ? 'bg-purple-600 text-white border border-purple-500/30 shadow-lg' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>3 Ինտերակտիվ խաղեր</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {/* Font Size Toggle Button */}
            <button
              id="font_size_toggle_btn"
              onClick={() => setLargeFont(prev => !prev)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-slate-200 cursor-pointer transition-all active:scale-95"
              title="Փոխել տառաչափը / Change Font Size"
            >
              <span className="font-bold text-sm">A<span className="text-[10px] ml-0.5">A</span></span>
              <span>Տառաչափ՝ {largeFont ? 'Խոշոր' : 'Ստանդարտ'}</span>
            </button>

            {/* Quick stats / Progress summary */}
            <div className="flex items-center gap-2 bg-white/5 backdrop-blur-md rounded-xl p-1.5 border border-white/10">
              <div className="px-2.5 py-1 text-xs font-medium text-slate-300 flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                <span>Դասընթացի առաջընթացը՝</span>
                <span className="font-semibold text-blue-400">
                  {Object.keys(progress).filter(key => progress[key as TopicId].completed).length} / 5 թեմա
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* DASHBOARD GRID */}
      {appTab === 'lessons' && (
        <section id="topic_selector_section" className="relative z-10 bg-white/5 backdrop-blur-md border-b border-white/10 py-6 px-4 sm:px-6 md:px-8">
          <div className="max-w-7xl mx-auto">
            <div>
              <h2 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-4">Ընտրեք թեմա խորացված ուսումնասիրության համար՝</h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
                {(Object.keys(GRAMMAR_LESSONS) as TopicId[]).map((topicId) => {
                  const lesson = GRAMMAR_LESSONS[topicId];
                  const isActive = activeTopic === topicId;
                  const isDone = progress[topicId].completed;
                  const score = progress[topicId].score;

                  return (
                    <button
                      id={`topic_btn_${topicId}`}
                      key={topicId}
                      onClick={() => {
                        setActiveTopic(topicId);
                        setSubTab('theory');
                      }}
                      className={`relative flex flex-col p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                        isActive 
                          ? 'bg-blue-600/20 border-blue-500/70 shadow-lg shadow-blue-500/10 ring-1 ring-blue-500/30' 
                          : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      {isDone && (
                        <div className="absolute top-3 right-3 flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 bg-slate-900 rounded-full" />
                        </div>
                      )}
                      
                      <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 mb-1">
                        Բաժին {topicId === 'gender' ? 'I' : topicId === 'agreement' ? 'II' : topicId === 'articles' ? 'III' : topicId === 'accents' ? 'IV' : 'V'}
                      </span>
                      
                      <h3 className="font-display font-bold text-white leading-tight text-sm sm:text-base line-clamp-1">
                        {topicId === 'gender' ? 'El Género' : 
                         topicId === 'agreement' ? 'La Concordancia' : 
                         topicId === 'articles' ? 'Artículos' : 
                         topicId === 'accents' ? 'Acentuación' : 'Tildes / Excepciones'}
                      </h3>
                      
                      <p className="text-xs text-slate-400 line-clamp-1 mt-1 font-medium">
                        {lesson.title}
                      </p>

                      {isDone && (
                        <div className="mt-3 flex items-center gap-1.5">
                          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                            <div 
                              className="bg-emerald-400 h-full shadow-[0_0_8px_rgba(52,211,153,0.5)]" 
                              style={{ width: `${score}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-bold text-emerald-400">{score}%</span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 py-8 relative z-10">
        <AnimatePresence mode="wait">
          {appTab === 'lessons' ? (
            <motion.div
              key="lessons-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
            {/* TOP TITLE info */}
            <div className="lg:col-span-12 flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/10 pb-4 gap-4">
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white flex items-center gap-2.5">
                  {currentLesson.title}
                </h2>
                <p className="text-slate-400 text-sm sm:text-base max-w-3xl mt-1">
                  {currentLesson.description}
                </p>
              </div>

              {/* Sub Tab buttons */}
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start sm:self-auto backdrop-blur-md">
                <button
                  id="tab_theory_btn"
                  onClick={() => setSubTab('theory')}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    subTab === 'theory' 
                      ? 'bg-white/15 text-white border border-white/10 shadow-lg backdrop-blur-sm' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Տեսություն և տրամաբանություն</span>
                </button>
                <button
                  id="tab_practice_btn"
                  onClick={() => setSubTab('practice')}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    subTab === 'practice' 
                      ? 'bg-white/15 text-white border border-white/10 shadow-lg backdrop-blur-sm' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <BookOpenCheck className="w-3.5 h-3.5" />
                  <span>Ինտերակտիվ պրակտիկա</span>
                </button>
              </div>
            </div>

            {/* MAIN ACTIVE CONTENT */}
            <div className="lg:col-span-12">
              <AnimatePresence mode="wait">
                {subTab === 'theory' ? (
                  <motion.div 
                    key="theory-tab"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                  >
                    
                    {/* Sub-theory content left side */}
                    <div className="lg:col-span-8 space-y-6">
                      
                      {/* Logic overview card */}
                      <div className="bg-gradient-to-br from-blue-600/10 to-indigo-600/10 backdrop-blur-lg rounded-3xl p-6 sm:p-8 border border-white/10 shadow-xl">
                        <h3 className="font-display font-bold text-lg text-blue-300 flex items-center gap-2 mb-3">
                          <Lightbulb className="w-5 h-5 text-blue-400" />
                          <span>Բաժնի խորքային տրամաբանությունը</span>
                        </h3>
                        <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                          {currentLesson.logicOverview}
                        </p>
                      </div>

                      {/* Accordion / Subtopics sections */}
                      <div className="space-y-4">
                        <h3 className="font-display font-semibold text-lg text-slate-200 px-1">Քերականական կանոնները մանրամասնորեն՝</h3>
                        {currentLesson.subtopics.map((sub, sIdx) => {
                          const isExpanded = expandedSubtopic === sIdx;
                          return (
                            <div key={sIdx} className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-lg transition-all hover:bg-white/[0.07]">
                              <button
                                id={`subtopic_header_${sIdx}`}
                                onClick={() => setExpandedSubtopic(isExpanded ? null : sIdx)}
                                className="w-full flex items-center justify-between p-5 text-left font-display font-bold text-base text-white hover:bg-white/5 transition-all cursor-pointer"
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-xs font-semibold text-slate-300 border border-white/10">
                                    {sIdx + 1}
                                  </div>
                                  <span>{sub.title}</span>
                                </div>
                                {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                              </button>

                              <AnimatePresence initial={false}>
                                {isExpanded && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                  >
                                    <div className="p-5 border-t border-white/5 bg-white/[0.02] space-y-4">
                                      <p className="text-slate-300 text-sm leading-relaxed">
                                        {sub.description}
                                      </p>

                                      {/* Examples block */}
                                      <div className="space-y-3 pt-2">
                                        <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Օրինակներ կիրառման տրամաբանությամբ՝</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                          {sub.examples.map((ex) => (
                                            <div key={ex.id} className="bg-slate-950/40 backdrop-blur-sm rounded-xl p-4 border border-white/5 flex flex-col justify-between hover:border-white/10 transition-all">
                                              <div>
                                                <div className="flex items-center justify-between gap-2">
                                                  <span className="font-mono text-sm font-semibold text-yellow-500 select-all">{ex.spanish}</span>
                                                  <span className="text-xs text-slate-400">— {ex.translation}</span>
                                                </div>
                                                <p className="text-xs text-slate-300 mt-2.5 pt-2 border-t border-white/5 leading-relaxed italic">
                                                  {ex.logic}
                                                </p>
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>

                    </div>

                    {/* Right sidebar - typical errors / mistakes */}
                    <div className="lg:col-span-4 space-y-6">
                      
                      {/* Common mistakes panel */}
                      <div className="bg-red-500/10 backdrop-blur-md text-slate-200 rounded-3xl p-6 shadow-xl border border-red-500/20">
                        <h3 className="font-display font-bold text-lg text-red-300 flex items-center gap-2 mb-4">
                          <AlertCircle className="w-5 h-5 text-red-400" />
                          <span>Ուսանողների տիպիկ սխալները</span>
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed mb-6">
                          Այս սխալները թույլ են տալիս ուսանողների 90%-ը։ Եկեք մեկընդմիշտ վերլուծենք դրանց տրամաբանական սխալ լինելը։
                        </p>

                        <div className="space-y-5">
                          {currentLesson.commonMistakes.map((mistake) => (
                            <div key={mistake.id} className="space-y-2 border-b border-white/5 pb-4 last:border-b-0 last:pb-0">
                              <div className="flex items-start gap-2 text-rose-400">
                                <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
                                <div className="text-xs font-mono">
                                  <span className="text-slate-500 select-none">Սխալ է՝ </span>
                                  <span className="line-through">{mistake.incorrect}</span>
                                </div>
                              </div>
                              <div className="flex items-start gap-2 text-emerald-400">
                                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                                <div className="text-xs font-mono">
                                  <span className="text-slate-500 select-none">Ճիշտ է՝ </span>
                                  <span className="font-semibold">{mistake.correct}</span>
                                </div>
                              </div>
                              <p className="text-xs text-slate-300 leading-relaxed pl-6 pt-1">
                                {mistake.explanation}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Interactive prompt to practice card */}
                      <div className="bg-gradient-to-tr from-indigo-600/40 to-blue-600/40 backdrop-blur-md text-white rounded-3xl p-6 shadow-xl flex flex-col justify-between h-[200px] border border-white/10">
                        <div>
                          <div className="flex items-center justify-between">
                            <Sparkle className="w-5 h-5 text-amber-400" />
                            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300">Ամրապնդել գիտելիքները</span>
                          </div>
                          <h4 className="font-display font-bold text-base mt-3 leading-tight">
                            Պատրա՞ստ եք ինքներդ ձեզ ստուգել գործնականում։
                          </h4>
                          <p className="text-xs text-slate-300 mt-2">
                            Անցեք ինտերակտիվ վարժությունները, որոնք ստեղծված են հատուկ այս բաժնի տրամաբանությունն ամրապնդելու համար։
                          </p>
                        </div>
                        
                        <button
                          id="switch_to_practice_bottom_btn"
                          onClick={() => setSubTab('practice')}
                          className="flex items-center justify-center gap-2 w-full py-2.5 bg-white hover:bg-blue-50 text-slate-950 font-bold text-xs rounded-xl tracking-wider transition-all cursor-pointer mt-4 shadow-lg shadow-black/20"
                        >
                          <span>Սկսել մարզումը</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>

                  </motion.div>

                ) : (
                  <motion.div 
                    key="practice-tab"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="max-w-4xl mx-auto"
                  >
                    
                    {/* RENDER SPECIFIC EXERCISE DEPENDING ON TOPIC */}

                    {/* SECTION 1: GENDER SORTING GAME */}
                    {activeTopic === 'gender' && sortingItems.length > 0 && (
                      <div className="space-y-6">
                        
                        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl text-center relative overflow-hidden">
                          <div className="absolute top-4 left-4 text-xs font-mono font-semibold text-slate-400">
                            Քարտ {currentSortingIndex + 1} -ից {sortingItems.length}
                          </div>
                          <div className="absolute top-4 right-4 text-xs font-mono font-semibold text-emerald-400 flex items-center gap-1">
                            <Award className="w-3.5 h-3.5" />
                            <span>Միավորներ՝ {sortingScore}</span>
                          </div>

                          {!sortingCompleted ? (
                            <div className="py-8 space-y-6">
                              <span className="text-[10px] uppercase font-extrabold tracking-widest text-blue-400 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                                Որոշեք գոյականի սեռը
                              </span>
                              
                              <div className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight text-white pt-4">
                                {sortingItems[currentSortingIndex]?.word}
                              </div>
                              
                              <p className="text-sm text-slate-300 max-w-md mx-auto">
                                Հուշում՝ {sortingItems[currentSortingIndex]?.hint}
                              </p>

                              {/* Action Buttons */}
                              <div className="flex items-center justify-center gap-4 pt-4 max-w-sm mx-auto">
                                <button
                                  id="sort_masculine_btn"
                                  onClick={() => handleSort('masculine')}
                                  disabled={!!sortingFeedback}
                                  className={`flex-1 py-3 px-5 rounded-2xl font-bold tracking-wide transition-all border text-sm cursor-pointer ${
                                    sortingFeedback?.isCorrect === false && sortingItems[currentSortingIndex]?.category === 'masculine'
                                      ? 'bg-rose-500/20 border-rose-500/50 text-rose-200'
                                      : sortingFeedback?.isCorrect === true && sortingItems[currentSortingIndex]?.category === 'masculine'
                                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200'
                                      : 'bg-blue-600/20 border-blue-500/30 hover:bg-blue-600/30 text-blue-300'
                                  }`}
                                >
                                  El (Արական սեռ)
                                </button>
                                <button
                                  id="sort_feminine_btn"
                                  onClick={() => handleSort('feminine')}
                                  disabled={!!sortingFeedback}
                                  className={`flex-1 py-3 px-5 rounded-2xl font-bold tracking-wide transition-all border text-sm cursor-pointer ${
                                    sortingFeedback?.isCorrect === false && sortingItems[currentSortingIndex]?.category === 'feminine'
                                      ? 'bg-rose-500/20 border-rose-500/50 text-rose-200'
                                      : sortingFeedback?.isCorrect === true && sortingItems[currentSortingIndex]?.category === 'feminine'
                                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200'
                                      : 'bg-pink-600/20 border-pink-500/30 hover:bg-pink-600/30 text-pink-300'
                                  }`}
                                >
                                  La (Իգական սեռ)
                                </button>
                              </div>

                              {/* Sorting explanation card */}
                              <AnimatePresence>
                                {sortingFeedback && (
                                  <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`mt-8 p-5 rounded-2xl text-left border text-xs sm:text-sm leading-relaxed ${
                                      sortingFeedback.isCorrect 
                                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200' 
                                        : 'bg-rose-500/10 border-rose-500/20 text-rose-200'
                                    }`}
                                  >
                                    <div className="flex items-start gap-2">
                                      {sortingFeedback.isCorrect ? (
                                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                                      ) : (
                                        <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                                      )}
                                      <div>
                                        <p className="font-bold mb-1 text-white">
                                          {sortingFeedback.isCorrect ? '¡Excelente!' : '¡Ojo! Ուշադրություն դարձրեք'}
                                        </p>
                                        <p>{sortingFeedback.text}</p>
                                      </div>
                                    </div>

                                    <div className="mt-4 flex justify-end">
                                      <button
                                        id="sort_next_btn"
                                        onClick={nextSortingItem}
                                        className="flex items-center gap-1.5 py-1.5 px-4 bg-white hover:bg-slate-100 text-slate-900 rounded-lg text-xs font-semibold cursor-pointer"
                                      >
                                        <span>Հաջորդը</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ) : (
                            <div className="py-12 space-y-6">
                              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto text-3xl shadow-inner">
                                ✓
                              </div>
                              <h3 className="font-display font-extrabold text-2xl text-white">Դուք ավարտեցիք մարզումը։</h3>
                              <p className="text-slate-300 text-sm max-w-sm mx-auto">
                                Դուք ճիշտ որոշեցիք սեռը {sortingScore}-ից {sortingItems.length} գոյականների համար։
                              </p>
                              <div className="font-mono text-xs text-slate-500">
                                Հաջողության տոկոսը՝ {Math.round((sortingScore / sortingItems.length) * 100)}%
                              </div>
                              <button
                                id="reset_sorting_btn"
                                onClick={resetExercises}
                                className="mx-auto flex items-center gap-2 py-2 px-5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-xl border border-white/10 transition-all cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>Անցնել նորից</span>
                              </button>
                            </div>
                          )}
                        </div>

                      </div>
                    )}

                    {/* SECTION 2: ACCENTS SYLLABLE CLICKER GAME */}
                    {activeTopic === 'accents' && accentItems.length > 0 && (
                      <div className="space-y-6">
                        
                        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl text-center relative overflow-hidden">
                          <div className="absolute top-4 left-4 text-xs font-mono font-semibold text-slate-400">
                            Քարտ {currentAccentIndex + 1} -ից {accentItems.length}
                          </div>
                          <div className="absolute top-4 right-4 text-xs font-mono font-semibold text-emerald-400 flex items-center gap-1">
                            <Award className="w-3.5 h-3.5" />
                            <span>Միավորներ՝ {accentScore}</span>
                          </div>

                          {!accentCompleted ? (
                            <div className="py-6 space-y-6">
                              <span className="text-[10px] uppercase font-extrabold tracking-widest text-blue-400 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                                Շեշտադրության և tilde-ի մարզիչ
                              </span>
                              
                              <p className="text-sm text-slate-300 max-w-md mx-auto pt-2">
                                1. Սեղմեք այն վանկի վրա, որի վրա ընկնում է շեշտը բառում՝
                              </p>

                              {/* Syllable Clicker Area */}
                              <div className="flex items-center justify-center gap-2 flex-wrap py-4">
                                {accentItems[currentAccentIndex]?.syllables.map((syl, idx) => {
                                  // Remove accent mark for game play if we are showing unaccented version
                                  const rawSyl = syl.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                                  const isSelected = selectedSyllable === idx;

                                  return (
                                    <button
                                      id={`syllable_btn_${idx}`}
                                      key={idx}
                                      onClick={() => handleAccentSyllableClick(idx)}
                                      disabled={!!accentFeedback?.hasChecked}
                                      className={`px-5 py-3 rounded-xl font-display font-extrabold text-lg tracking-wide transition-all border cursor-pointer ${
                                        isSelected 
                                          ? 'bg-blue-600 border-blue-500 text-white scale-105 shadow-lg shadow-blue-500/25' 
                                          : 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-200'
                                      }`}
                                    >
                                      {rawSyl}
                                    </button>
                                  );
                                })}
                              </div>

                              <div className="space-y-3 pt-4">
                                <p className="text-sm text-stone-500">
                                  2. Արդյո՞ք այս բառում անհրաժեշտ է գրաֆիկական tilde (´):
                                </p>
                                <div className="flex items-center justify-center gap-3">
                                  <button
                                    id="tilde_yes_btn"
                                    onClick={() => handleAccentNeedsTildeClick(true)}
                                    disabled={!!accentFeedback?.hasChecked}
                                    className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                                      selectedNeedsTilde === true
                                        ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                                    }`}
                                  >
                                    Այո, անհրաժեշտ է (´)
                                  </button>
                                  <button
                                    id="tilde_no_btn"
                                    onClick={() => handleAccentNeedsTildeClick(false)}
                                    disabled={!!accentFeedback?.hasChecked}
                                    className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                                      selectedNeedsTilde === false
                                        ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                                    }`}
                                  >
                                    Ոչ, անհրաժեշտ չէ
                                  </button>
                                </div>
                              </div>

                              {/* Submit button */}
                              {selectedSyllable !== null && selectedNeedsTilde !== null && !accentFeedback && (
                                <div className="pt-4">
                                  <button
                                    id="submit_accent_btn"
                                    onClick={handleAccentSubmit}
                                    className="py-2.5 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl tracking-wider shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
                                  >
                                    Ստուգել պատասխանը
                                  </button>
                                </div>
                              )}

                              {/* Accent feedback block */}
                              <AnimatePresence>
                                {accentFeedback && (
                                  <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`mt-6 p-5 rounded-2xl text-left border text-xs sm:text-sm leading-relaxed ${
                                      accentFeedback.isCorrect 
                                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200' 
                                        : 'bg-rose-500/10 border-rose-500/20 text-rose-200'
                                    }`}
                                  >
                                    <div className="flex items-start gap-2">
                                      {accentFeedback.isCorrect ? (
                                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                                      ) : (
                                        <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                                      )}
                                      <div>
                                        <p className="font-bold mb-1 text-white">
                                          {accentFeedback.isCorrect ? '¡Perfecto!' : 'Տրամաբանության վերլուծություն'}
                                        </p>
                                        <p>{accentFeedback.explanation}</p>
                                      </div>
                                    </div>

                                    <div className="mt-4 flex justify-end">
                                      <button
                                        id="accent_next_btn"
                                        onClick={nextAccentItem}
                                        className="flex items-center gap-1.5 py-1.5 px-4 bg-white hover:bg-slate-100 text-slate-900 rounded-lg text-xs font-semibold cursor-pointer"
                                      >
                                        <span>Հաջորդը</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ) : (
                            <div className="py-12 space-y-6">
                              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto text-3xl shadow-inner">
                                ✓
                              </div>
                              <h3 className="font-display font-extrabold text-2xl text-white">Հաջողությամբ ավարտվեց։</h3>
                              <p className="text-slate-300 text-sm max-w-sm mx-auto">
                                Դուք ճիշտ որոշեցիք շեշտի տրամաբանությունը {accentScore}-ից {accentItems.length} բառերի համար։
                              </p>
                              <div className="font-mono text-xs text-slate-500">
                                Հաջողության տոկոսը՝ {Math.round((accentScore / accentItems.length) * 100)}%
                              </div>
                              <button
                                id="reset_accent_btn"
                                onClick={resetExercises}
                                className="mx-auto flex items-center gap-2 py-2 px-5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-xl border border-white/10 transition-all cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>Անցնել նորից</span>
                              </button>
                            </div>
                          )}
                        </div>

                      </div>
                    )}

                    {/* SECTION 3: MULTIPLE CHOICE TESTS */}
                    {activeTopic !== 'gender' && activeTopic !== 'accents' && currentQuestions.length > 0 && (
                      <div className="space-y-6">
                        
                        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl relative overflow-hidden">
                          
                          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                            <div className="text-xs font-mono font-semibold text-slate-500">
                              📚 Թեստ • Հարց {currentQuestionIndex + 1} -ից {currentQuestions.length}
                            </div>
                            <div className="text-xs font-mono font-semibold text-emerald-400 flex items-center gap-1">
                              <Award className="w-3.5 h-3.5" />
                              <span>Ճիշտ է՝ {quizScore}</span>
                            </div>
                          </div>

                          {!quizCompleted ? (
                            <div className="space-y-6">
                              <h3 className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
                                {currentQuestions[currentQuestionIndex]?.question}
                              </h3>

                              <div className="grid grid-cols-1 gap-3 pt-2">
                                {currentQuestions[currentQuestionIndex]?.options.map((opt, oIdx) => {
                                  const isSelected = selectedAnswer === opt;
                                  const isCorrectOpt = opt === currentQuestions[currentQuestionIndex].correctAnswer;
                                  
                                  let btnStyle = 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-200';
                                  if (selectedAnswer !== null) {
                                    if (isCorrectOpt) {
                                      btnStyle = 'bg-emerald-500/15 border-emerald-500/30 text-emerald-200 font-medium ring-1 ring-emerald-500/50';
                                    } else if (isSelected) {
                                      btnStyle = 'bg-rose-500/15 border-rose-500/30 text-rose-200 ring-1 ring-rose-500/50';
                                    } else {
                                      btnStyle = 'opacity-40 bg-white/5 border-white/10 text-slate-400';
                                    }
                                  }

                                  return (
                                    <button
                                      id={`quiz_opt_btn_${oIdx}`}
                                      key={oIdx}
                                      onClick={() => handleAnswerSelect(opt)}
                                      disabled={selectedAnswer !== null}
                                      className={`w-full text-left p-4 rounded-xl border text-sm sm:text-base tracking-wide transition-all flex items-center justify-between cursor-pointer ${btnStyle}`}
                                    >
                                      <span>{opt}</span>
                                      {selectedAnswer !== null && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                                      {selectedAnswer !== null && isSelected && !isCorrectOpt && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                                    </button>
                                  );
                                })}
                              </div>

                              {/* Explanation of quiz answer */}
                              <AnimatePresence>
                                {showQuizExplanation && (
                                  <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-blue-500/10 border border-blue-500/20 p-5 rounded-2xl text-xs sm:text-sm leading-relaxed mt-6 space-y-3"
                                  >
                                    <div className="flex items-start gap-2">
                                      <Lightbulb className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                                      <div>
                                        <p className="font-bold text-white mb-1">Լեզվաբանական տրամաբանության վերլուծություն՝</p>
                                        <p className="text-slate-300">{currentQuestions[currentQuestionIndex].explanation}</p>
                                      </div>
                                    </div>

                                    <div className="flex justify-end pt-2">
                                      <button
                                        id="quiz_next_btn"
                                        onClick={nextQuizQuestion}
                                        className="flex items-center gap-1.5 py-1.5 px-4 bg-white hover:bg-slate-100 text-slate-900 rounded-lg text-xs font-semibold cursor-pointer"
                                      >
                                        <span>{currentQuestionIndex + 1 === currentQuestions.length ? 'Ավարտել' : 'Հաջորդը'}</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ) : (
                            <div className="py-12 text-center space-y-6">
                              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto text-3xl shadow-inner">
                                ✓
                              </div>
                              <h3 className="font-display font-extrabold text-2xl text-white">Թեստը ավարտվեց։</h3>
                              <p className="text-slate-300 text-sm max-w-sm mx-auto">
                                Դուք ճիշտ պատասխանեցիք {quizScore}-ին {currentQuestions.length} հարցերից։
                              </p>
                              <div className="font-mono text-xs text-slate-500">
                                Հաջողության տոկոսը՝ {Math.round((quizScore / currentQuestions.length) * 100)}%
                              </div>
                              <div className="flex items-center justify-center gap-3">
                                <button
                                  id="reset_quiz_btn"
                                  onClick={resetExercises}
                                  className="flex items-center gap-2 py-2 px-5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-xl border border-white/10 transition-all cursor-pointer"
                                >
                                  <RotateCcw className="w-3.5 h-3.5" />
                                  <span>Անցնել թեստը նորից</span>
                                </button>
                              </div>
                            </div>
                          )}
                        </div>

                      </div>
                    )}

                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            </motion.div>
          ) : (
            <motion.div
              key="games-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full"
            >
              <InteractiveGames largeFont={largeFont} />
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-transparent py-6 text-center text-xs text-slate-400 mt-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Acento • Իսպաներենի քերականության ինտերակտիվ խորացված դասընթաց</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-600">|</span>
            <span className="text-slate-500 font-medium flex items-center gap-1 select-none">
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>Español Avanzado</span>
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
