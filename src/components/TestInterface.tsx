import React, { useState, useEffect } from 'react';
import { Test, Question } from '../types';
import { Timer, CheckCircle2, XCircle, ChevronRight, ChevronLeft, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TestInterfaceProps {
  test: Test;
  onComplete: (answers: { [key: string]: string }, timeSpent: number) => void;
}

export const TestInterface: React.FC<TestInterfaceProps> = ({ test, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [timeSpent, setTimeSpent] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQuestion = test.questions[currentQuestionIndex];
  const isAnswered = !!answers[currentQuestion.id];

  const handleAnswer = (option: string) => {
    if (showExplanation) return;
    setAnswers({ ...answers, [currentQuestion.id]: option });
  };

  const handleSubmit = () => {
    onComplete(answers, timeSpent);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 flex flex-col lg:flex-row gap-8">
      {/* Main Content */}
      <div className="flex-1 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
          <div>
            <h2 className="text-2xl font-serif italic text-zinc-900">{test.title}</h2>
            <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
              Question {currentQuestionIndex + 1} of {test.questions.length}
            </p>
          </div>
          <div className="flex items-center space-x-2 px-4 py-2 bg-zinc-900 text-zinc-100 rounded-md font-mono text-sm">
            <Timer className="w-4 h-4" />
            <span>{formatTime(timeSpent)}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-zinc-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-zinc-900 transition-all duration-300" 
            style={{ width: `${((currentQuestionIndex + 1) / test.questions.length) * 100}%` }}
          />
        </div>

        {/* Question Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Passage for Part 6 & 7 */}
            {(currentQuestion.passage || currentQuestion.passageImage) && (
              <div className="p-8 bg-zinc-50 border border-zinc-200 rounded-xl shadow-inner max-h-[400px] overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400">Reading Passage</h3>
                  {showExplanation && currentQuestion.translatedPassage && (
                    <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Translation Available</span>
                  )}
                </div>
                {currentQuestion.passageImage && (
                  <img 
                    src={currentQuestion.passageImage} 
                    alt="Reading Passage" 
                    className="w-full rounded-lg mb-4"
                    referrerPolicy="no-referrer"
                  />
                )}
                {currentQuestion.passage && (
                  <div className="space-y-4">
                    <div className="text-zinc-800 leading-relaxed whitespace-pre-wrap font-serif">
                      {currentQuestion.passage}
                    </div>
                    {showExplanation && currentQuestion.translatedPassage && (
                      <div className="pt-4 border-t border-zinc-200 text-zinc-600 leading-relaxed whitespace-pre-wrap font-serif italic bg-zinc-100/50 p-4 rounded-lg">
                        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-2">Bản dịch tiếng Việt</p>
                        {currentQuestion.translatedPassage}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="p-8 bg-white border border-zinc-200 rounded-xl shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-block px-2 py-1 text-[10px] font-mono bg-zinc-100 text-zinc-600 rounded uppercase">
                  {currentQuestion.category}
                </span>
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                  Part {currentQuestion.part}
                </span>
              </div>
              <div className="space-y-4">
                <p className="text-xl text-zinc-800 leading-relaxed font-medium">
                  {currentQuestion.text}
                </p>
                {showExplanation && currentQuestion.translatedText && (
                  <p className="text-lg text-zinc-500 leading-relaxed italic border-l-4 border-zinc-200 pl-4">
                    {currentQuestion.translatedText}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(currentQuestion.options).map(([key, value]) => {
                const isSelected = answers[currentQuestion.id] === key;
                const isCorrect = key === currentQuestion.correctAnswer;
                const showResult = showExplanation;
                const translatedValue = currentQuestion.translatedOptions?.[key];

                return (
                  <button
                    key={key}
                    onClick={() => handleAnswer(key)}
                    disabled={showExplanation}
                    className={`
                      flex flex-col p-5 text-left border rounded-xl transition-all duration-200
                      ${isSelected ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-200 bg-white hover:border-zinc-400'}
                      ${showResult && isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500' : ''}
                      ${showResult && isSelected && !isCorrect ? 'border-rose-500 bg-rose-50 text-rose-900 ring-2 ring-rose-500' : ''}
                    `}
                  >
                    <div className="flex items-center w-full">
                      <span className={`
                        w-8 h-8 flex items-center justify-center rounded-full mr-4 font-mono text-sm shrink-0
                        ${isSelected ? 'bg-white text-zinc-900' : 'bg-zinc-100 text-zinc-500'}
                      `}>
                        {key}
                      </span>
                      <span className="flex-1">{value}</span>
                      {showResult && isCorrect && <CheckCircle2 className="w-5 h-5 ml-2 text-emerald-500" />}
                      {showResult && isSelected && !isCorrect && <XCircle className="w-5 h-5 ml-2 text-rose-500" />}
                    </div>
                    {showResult && translatedValue && (
                      <div className={`mt-2 ml-12 text-sm italic ${isSelected ? 'text-zinc-300' : 'text-zinc-500'}`}>
                        {translatedValue}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Explanation Area */}
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-zinc-50 border border-zinc-200 rounded-xl space-y-4"
          >
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2">Expert Explanation</h4>
              <p className="text-zinc-700 leading-relaxed italic">{currentQuestion.explanation}</p>
            </div>
            {currentQuestion.translatedExplanation && (
              <div className="pt-4 border-t border-zinc-200">
                <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2">Giải thích tiếng Việt</h4>
                <p className="text-zinc-600 leading-relaxed">{currentQuestion.translatedExplanation}</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Controls */}
        <div className="flex items-center justify-between pt-8 border-t border-zinc-200">
          <div className="flex space-x-4">
            <button
              onClick={() => {
                setCurrentQuestionIndex((prev) => Math.max(0, prev - 1));
                setShowExplanation(false);
              }}
              disabled={currentQuestionIndex === 0}
              className="flex items-center px-4 py-2 text-zinc-600 hover:text-zinc-900 disabled:opacity-30"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Previous
            </button>
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="px-6 py-2 border border-zinc-900 rounded-md text-sm font-medium hover:bg-zinc-900 hover:text-white transition-colors"
            >
              {showExplanation ? 'Hide Explanation' : 'Check Answer'}
            </button>
          </div>

          {currentQuestionIndex === test.questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="flex items-center px-8 py-3 bg-zinc-900 text-white rounded-md font-semibold hover:bg-zinc-800 transition-colors shadow-lg"
            >
              Submit Test
              <Send className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button
              onClick={() => {
                setCurrentQuestionIndex((prev) => Math.min(test.questions.length - 1, prev + 1));
                setShowExplanation(false);
              }}
              className="flex items-center px-6 py-2 bg-zinc-900 text-white rounded-md font-medium hover:bg-zinc-800 transition-colors"
            >
              Next
              <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          )}
        </div>
      </div>

      {/* Sidebar Navigation Grid */}
      <div className="w-full lg:w-64 space-y-6">
        <div className="p-6 bg-white border border-zinc-200 rounded-2xl shadow-sm">
          <h3 className="text-sm font-mono uppercase tracking-widest text-zinc-400 mb-4">Question Navigator</h3>
          <div className="grid grid-cols-5 gap-2">
            {test.questions.map((q, idx) => {
              const isCurrent = currentQuestionIndex === idx;
              const isAnswered = !!answers[q.id];
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentQuestionIndex(idx);
                    setShowExplanation(false);
                  }}
                  className={`
                    w-full aspect-square flex items-center justify-center rounded-md text-[10px] font-mono transition-all
                    ${isCurrent ? 'bg-zinc-900 text-white ring-2 ring-zinc-900 ring-offset-2' : 
                      isAnswered ? 'bg-zinc-200 text-zinc-900' : 'bg-zinc-50 text-zinc-400 hover:bg-zinc-100'}
                  `}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6 bg-zinc-900 text-white rounded-2xl shadow-lg">
          <h3 className="text-sm font-mono uppercase tracking-widest text-zinc-400 mb-2">Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-500">Answered</span>
              <span className="font-mono">{Object.keys(answers).length} / {test.questions.length}</span>
            </div>
            <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-300" 
                style={{ width: `${(Object.keys(answers).length / test.questions.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
