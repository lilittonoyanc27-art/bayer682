import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Trophy, 
  Play, 
  RotateCcw, 
  Sparkles, 
  Briefcase, 
  GlassWater, 
  Home, 
  CheckCircle, 
  XCircle, 
  HelpCircle, 
  ChevronRight, 
  ChevronLeft
} from 'lucide-react';
import { INTERACTIVE_GAMES, InteractiveGame, InteractiveGameStep } from './data_interactive_games';

interface InteractiveGamesProps {
  largeFont: boolean;
}

export const InteractiveGames: React.FC<InteractiveGamesProps> = ({ largeFont }) => {
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [gameCompleted, setGameCompleted] = useState<boolean>(false);
  
  const activeGame = INTERACTIVE_GAMES.find(g => g.id === selectedGameId);

  const getGameIcon = (id: string) => {
    switch (id) {
      case 'interview':
        return <Briefcase className="w-6 h-6 text-sky-400" />;
      case 'rent':
        return <Home className="w-6 h-6 text-amber-400" />;
      case 'wine':
        return <GlassWater className="w-6 h-6 text-purple-400" />;
      default:
        return <Gamepad2 className="w-6 h-6 text-blue-400" />;
    }
  };

  const startNewGame = (gameId: string) => {
    setSelectedGameId(gameId);
    setCurrentStepIdx(0);
    setScore(0);
    setSelectedOptionId(null);
    setHasSubmitted(false);
    setGameCompleted(false);
  };

  const handleOptionSelect = (optionId: string) => {
    if (hasSubmitted) return;
    setSelectedOptionId(optionId);
  };

  const handleOptionSubmit = () => {
    if (!activeGame || !selectedOptionId || hasSubmitted) return;
    
    const currentStep = activeGame.steps[currentStepIdx];
    const selectedOption = currentStep.options.find(o => o.id === selectedOptionId);
    if (selectedOption) {
      setScore(prev => prev + selectedOption.points);
    }
    setHasSubmitted(true);
  };

  const handleNextStep = () => {
    if (!activeGame) return;
    
    if (currentStepIdx + 1 < activeGame.steps.length) {
      setCurrentStepIdx(prev => prev + 1);
      setSelectedOptionId(null);
      setHasSubmitted(false);
    } else {
      setGameCompleted(true);
    }
  };

  const resetAll = () => {
    setSelectedGameId(null);
    setCurrentStepIdx(0);
    setScore(0);
    setSelectedOptionId(null);
    setHasSubmitted(false);
    setGameCompleted(false);
  };

  const maxPossibleScore = activeGame ? activeGame.steps.length * 10 : 0;
  const scorePercentage = maxPossibleScore > 0 ? (score / maxPossibleScore) * 100 : 0;

  const getPerformanceFeedback = (percentage: number) => {
    if (percentage >= 90) {
      return {
        title: 'Բացարձակ Մաստեր / Maestro Absoluto',
        desc: 'Դուք իսպաներենով տիրապետում եք հաղորդակցության ամենաբարձր և նուրբ մակարդակներին։ Ձեր քերականությունը, համաձայնեցումը և սոցիալական էթիկետը կատարյալ են։ Իսպանախոսները կհիանան ձեզնով։',
        color: 'text-yellow-400',
        bg: 'from-yellow-500/10 to-amber-500/10 border-yellow-500/20'
      };
    } else if (percentage >= 60) {
      return {
        title: 'Լավ պրակտիկ / Buen Practicante',
        desc: 'Դուք հիանալի կերպով կարողանում եք հասնել ձեր նպատակին, թեև երբեմն թույլ եք տալիս փոքրիկ սխալներ կամ օգտագործում եք մի փոքր պարզունակ ձևակերպումներ։ Փոքրիկ պրակտիկան ձեզ կհասցնի կատարելության։',
        color: 'text-blue-400',
        bg: 'from-blue-500/10 to-indigo-500/10 border-blue-500/20'
      };
    } else {
      return {
        title: 'Սկսնակ / Principiante con Potencial',
        desc: 'Ձեր պատասխանները կա՛մ չափազանց կոպիտ էին, կա՛մ պարունակում էին լուրջ քերականական սխալներ (օրինակ՝ գոյականների սեռի կամ համաձայնեցման սխալներ)։ Խորհուրդ ենք տալիս կրկին անցնել տեսական բաժինները և փորձել նորից։',
        color: 'text-red-400',
        bg: 'from-red-500/10 to-rose-500/10 border-red-500/20'
      };
    }
  };

  return (
    <div className={`space-y-6 ${largeFont ? 'text-lg' : 'text-sm'}`} id="interactive_games_root">
      
      {/* HEADER CARD */}
      {!selectedGameId && (
        <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900/40 rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden" id="interactive_games_intro">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full border border-pink-500/30 text-xs font-semibold text-pink-300">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Ինտերակտիվ Սիմուլյատորներ / Simuladores de Rol</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                3 Ինտերակտիվ Խաղեր
              </h2>
              <p className="text-slate-300 max-w-3xl leading-relaxed">
                Այստեղ դուք կհայտնվեք իրական և բարդ կենսական իրավիճակներում, որտեղ ճիշտ բառերի ընտրությունը, սեռերի համաձայնեցումը և էլեգանտությունը որոշում են ձեր հաջողությունը։ Յուրաքանչյուր խաղ ունի իր սյուժեն, դերերը և եզակի պարգևները։
              </p>
            </div>
            
            <div className="flex items-center justify-center p-4 bg-white/5 rounded-2xl border border-white/10 shrink-0 w-full md:w-auto">
              <div className="text-center">
                <span className="block text-3xl font-bold text-yellow-400">3</span>
                <span className="text-xs text-slate-400 uppercase font-bold tracking-widest block mt-1">Սցենարներ</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GAME SELECTION LIST */}
      <AnimatePresence mode="wait">
        {!selectedGameId ? (
          <motion.div 
            key="game-list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            id="games_selection_grid"
          >
            {INTERACTIVE_GAMES.map((game, idx) => (
              <div 
                key={game.id}
                id={`game_card_${game.id}`}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 flex flex-col justify-between shadow-lg relative group overflow-hidden"
              >
                {/* Decorative border glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-transparent to-purple-500/0 group-hover:from-indigo-500/5 group-hover:to-purple-500/5 transition-all duration-500" />
                
                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                      {getGameIcon(game.id)}
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                      Խաղ {idx + 1}
                    </span>
                  </div>
                  
                  <div>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-blue-300 transition-colors">
                      {game.title}
                    </h3>
                    <p className="text-[11px] font-mono text-slate-400 italic mt-0.5">
                      {game.spanishTitle}
                    </p>
                  </div>
                  
                  <p className="text-slate-300 text-xs leading-relaxed line-clamp-3">
                    {game.description}
                  </p>
                </div>
                
                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between relative z-10">
                  <div className="text-xs text-slate-400">
                    Պարգև՝ <span className="font-semibold text-yellow-400">{game.badge}</span>
                  </div>
                  <button
                    onClick={() => startNewGame(game.id)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600/80 hover:bg-blue-600 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-600/15 cursor-pointer transition-all active:scale-95"
                    id={`play_btn_${game.id}`}
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Սկսել</span>
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          /* ACTIVE GAME CONTAINER */
          <motion.div 
            key="active-game"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="bg-slate-950/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative"
            id="active_game_board"
          >
            {/* Top exit & state bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <button
                onClick={resetAll}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                id="back_to_games_btn"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Բոլոր խաղերը</span>
              </button>
              
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400 font-mono">
                  Քայլ {currentStepIdx + 1} / {activeGame.steps.length}
                </span>
                <div className="w-24 bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-500 h-full transition-all duration-300"
                    style={{ width: `${((currentStepIdx + (hasSubmitted ? 1 : 0)) / activeGame.steps.length) * 100}%` }}
                  />
                </div>
                <div className="flex items-center gap-1 px-2.5 py-0.5 bg-yellow-500/10 border border-yellow-500/20 rounded-md text-xs font-bold text-yellow-400 font-mono">
                  <Trophy className="w-3 h-3" />
                  <span>{score} միավոր</span>
                </div>
              </div>
            </div>

            {/* GAME SCREEN */}
            {!gameCompleted ? (
              <div className="space-y-6" id="active_game_step_view">
                
                {/* SCENARIO (ONLY AT STEP 1) */}
                {currentStepIdx === 0 && !hasSubmitted && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-5 space-y-3"
                  >
                    <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Իրավիճակի Նկարագրություն / El Escenario</span>
                    </h4>
                    <p className="text-slate-200 text-sm leading-relaxed">
                      {activeGame.scenario}
                    </p>
                    <p className="text-slate-400 text-xs italic">
                      "{activeGame.scenarioSpanish}"
                    </p>
                  </motion.div>
                )}

                {/* INTERLOCUTOR STATEMENT (THE SPEAKER) */}
                <div className="bg-white/5 border border-white/5 rounded-2xl p-5 flex gap-4 items-start shadow-inner">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shrink-0 shadow-lg font-bold text-white text-lg">
                    {activeGame.title.charAt(3) || 'E'}
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-blue-400">Իսպանախոս զրուցակից / Interlocutor</span>
                    <p className="text-white font-mono text-base font-semibold leading-relaxed select-all">
                      {activeGame.steps[currentStepIdx].interlocutorText}
                    </p>
                    <p className="text-slate-400 text-xs leading-relaxed italic">
                      — {activeGame.steps[currentStepIdx].interlocutorTranslation}
                    </p>
                  </div>
                </div>

                {/* OPTIONS SELECTION */}
                <div className="space-y-3" id="game_options_list">
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">Ինչպե՞ս կպատասխանեք դուք.</h4>
                  
                  {activeGame.steps[currentStepIdx].options.map((opt) => {
                    const isSelected = selectedOptionId === opt.id;
                    const isBest = opt.points === 10;
                    
                    let cardStyle = 'bg-white/5 border-white/10 hover:bg-white/10';
                    if (isSelected) {
                      cardStyle = 'bg-blue-600/10 border-blue-500/60 ring-1 ring-blue-500/20';
                    }
                    
                    if (hasSubmitted) {
                      if (isSelected) {
                        cardStyle = isBest 
                          ? 'bg-emerald-500/10 border-emerald-500/50 ring-1 ring-emerald-500/20' 
                          : opt.points >= 5 
                            ? 'bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/20' 
                            : 'bg-red-500/10 border-red-500/50 ring-1 ring-red-500/20';
                      } else {
                        cardStyle = 'opacity-40 bg-white/5 border-white/5';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleOptionSelect(opt.id)}
                        disabled={hasSubmitted}
                        className={`w-full text-left p-4 rounded-xl border flex gap-3 transition-all cursor-pointer ${cardStyle}`}
                        id={`option_btn_${opt.id}`}
                      >
                        <div className="w-5 h-5 rounded-full border border-slate-500 shrink-0 flex items-center justify-center text-xs font-bold text-slate-400">
                          {opt.id.charAt(opt.id.length - 1).toUpperCase()}
                        </div>
                        <div className="space-y-1.5">
                          <p className="text-slate-100 font-mono text-sm leading-relaxed font-medium">
                            {opt.text}
                          </p>
                          <p className="text-slate-400 text-xs leading-relaxed">
                            {opt.translation}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* ACTION SUBMIT / NEXT BUTTONS */}
                <div className="pt-4 flex items-center justify-end gap-3">
                  {!hasSubmitted ? (
                    <button
                      onClick={handleOptionSubmit}
                      disabled={!selectedOptionId}
                      className={`px-5 py-2.5 rounded-xl font-bold text-xs tracking-wide uppercase cursor-pointer transition-all active:scale-95 flex items-center gap-2 ${
                        selectedOptionId 
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/20' 
                          : 'bg-white/5 text-slate-500 border border-white/10 cursor-not-allowed'
                      }`}
                      id="game_submit_option_btn"
                    >
                      <span>Պատասխանել</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={handleNextStep}
                      className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold text-xs tracking-wide uppercase shadow-lg shadow-blue-500/20 cursor-pointer transition-all active:scale-95 flex items-center gap-2"
                      id="game_next_step_btn"
                    >
                      <span>
                        {currentStepIdx + 1 === activeGame.steps.length ? 'Տեսնել արդյունքը' : 'Հաջորդ քայլը'}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* DETAILED LOGICAL FEEDBACK CARD */}
                {hasSubmitted && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-2xl p-5 border shadow-xl ${
                      (() => {
                        const selOpt = activeGame.steps[currentStepIdx].options.find(o => o.id === selectedOptionId);
                        if (!selOpt) return 'bg-white/5 border-white/10';
                        if (selOpt.points === 10) return 'bg-emerald-500/10 border-emerald-500/20 text-slate-200';
                        if (selOpt.points >= 5) return 'bg-amber-500/10 border-amber-500/20 text-slate-200';
                        return 'bg-red-500/10 border-red-500/20 text-slate-200';
                      })()
                    }`}
                    id="game_step_feedback_card"
                  >
                    <div className="flex items-start gap-3">
                      {(() => {
                        const selOpt = activeGame.steps[currentStepIdx].options.find(o => o.id === selectedOptionId);
                        if (!selOpt) return null;
                        if (selOpt.points === 10) {
                          return <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />;
                        } else if (selOpt.points >= 5) {
                          return <HelpCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />;
                        } else {
                          return <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />;
                        }
                      })()}
                      
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm">
                            {(() => {
                              const selOpt = activeGame.steps[currentStepIdx].options.find(o => o.id === selectedOptionId);
                              if (!selOpt) return '';
                              if (selOpt.points === 10) return 'Կատարյալ / Excelente (+10 միավոր)';
                              if (selOpt.points >= 5) return 'Միջին պատասխան / Pasable (+5 միավոր)';
                              return 'Կոպիտ սխալ / Incorrecto (+2-3 միավոր)';
                            })()}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                          {activeGame.steps[currentStepIdx].options.find(o => o.id === selectedOptionId)?.explanation}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

              </div>
            ) : (
              /* GAME COMPLETED SCREEN */
              <div className="text-center py-8 space-y-6 max-w-2xl mx-auto" id="game_completion_screen">
                <div className="inline-flex p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-yellow-400 mb-2 animate-bounce">
                  <Trophy className="w-12 h-12" />
                </div>
                
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase block">Խաղն Ավարտվեց / Juego Completado</span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                    {activeGame.title}
                  </h3>
                  <p className="text-sm text-slate-400 italic">"{activeGame.spanishTitle}"</p>
                </div>

                {/* Score calculation & visual circle */}
                <div className="py-6 flex flex-col items-center justify-center">
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    {/* SVG Progress Circle */}
                    <svg className="absolute w-full h-full transform -rotate-90">
                      <circle
                        cx="72"
                        cy="72"
                        r="60"
                        className="stroke-white/5"
                        strokeWidth="10"
                        fill="transparent"
                      />
                      <circle
                        cx="72"
                        cy="72"
                        r="60"
                        className="stroke-yellow-500"
                        strokeWidth="10"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 60}
                        strokeDashoffset={2 * Math.PI * 60 * (1 - scorePercentage / 100)}
                        strokeLinecap="round"
                      />
                    </svg>
                    
                    <div className="text-center z-10">
                      <span className="text-4xl font-extrabold text-white block">{score}</span>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block mt-0.5">միավոր</span>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 mt-3 block">
                    Հնարավոր առավելագույնը՝ {maxPossibleScore} միավոր
                  </span>
                </div>

                {/* Performance Evaluation & Badge */}
                <div className={`p-6 rounded-2xl border bg-gradient-to-br ${getPerformanceFeedback(scorePercentage).bg} text-left space-y-3`}>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-400" />
                    <h4 className={`font-display font-bold text-base ${getPerformanceFeedback(scorePercentage).color}`}>
                      {getPerformanceFeedback(scorePercentage).title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {getPerformanceFeedback(scorePercentage).desc}
                  </p>
                  
                  {scorePercentage >= 60 && (
                    <div className="pt-3 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-mono block">Ստացված պարգև / Medalla</span>
                        <span className="font-display font-bold text-sm text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 px-3 py-1 rounded-xl block mt-1">
                          🎖️ {activeGame.badge}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 max-w-xs leading-normal">
                        Շնորհավորո՛ւմ ենք։ Դուք բացահայտեցիք ձեր մեջ իսպաներենով բանակցելու կամ մասնագիտական զրույց վարելու տաղանդը։
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Buttons */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={() => startNewGame(activeGame.id)}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-white transition-all active:scale-95 cursor-pointer"
                    id="retry_active_game_btn"
                  >
                    <RotateCcw className="w-4 h-4 text-slate-400" />
                    <span>Փորձել նորից</span>
                  </button>
                  
                  <button
                    onClick={resetAll}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-600/15 transition-all active:scale-95 cursor-pointer"
                    id="finish_game_back_btn"
                  >
                    <span>Այլ սցենարներ</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
