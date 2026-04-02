import React, { useEffect, useState } from 'react';
import { TestAttempt, Test, Question } from '../types';
import { Trophy, Clock, Target, TrendingUp, ChevronRight, RefreshCcw, BookOpen, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { generateFeedback } from '../lib/gemini';
import ReactMarkdown from 'react-markdown';
import { db, doc, getDoc } from '../firebase';

interface ResultSummaryProps {
  attempt: TestAttempt;
  onRetry: () => void;
  onBackToDashboard: () => void;
}

export const ResultSummary: React.FC<ResultSummaryProps> = ({ attempt, onRetry, onBackToDashboard }) => {
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [isLoadingFeedback, setIsLoadingFeedback] = useState(true);
  const [test, setTest] = useState<Test | null>(null);
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch AI Feedback
        const feedback = await generateFeedback(attempt);
        setAiFeedback(feedback);

        // Fetch Test details for review
        const testDoc = await getDoc(doc(db, 'tests', attempt.testId));
        if (testDoc.exists()) {
          setTest(testDoc.data() as Test);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoadingFeedback(false);
      }
    };
    fetchData();
  }, [attempt]);

  const scorePercentage = Math.round((attempt.score / attempt.totalQuestions) * 100);

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-12">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 bg-zinc-900 text-white rounded-2xl flex flex-col items-center justify-center space-y-4 shadow-xl"
        >
          <Trophy className="w-12 h-12 text-zinc-400" />
          <div className="text-center">
            <p className="text-4xl font-serif italic">{scorePercentage}%</p>
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">Overall Score</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-8 bg-white border border-zinc-200 rounded-2xl flex flex-col items-center justify-center space-y-4 shadow-sm"
        >
          <Target className="w-12 h-12 text-zinc-400" />
          <div className="text-center">
            <p className="text-4xl font-serif italic">{attempt.score}/{attempt.totalQuestions}</p>
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">Correct Answers</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-8 bg-white border border-zinc-200 rounded-2xl flex flex-col items-center justify-center space-y-4 shadow-sm"
        >
          <Clock className="w-12 h-12 text-zinc-400" />
          <div className="text-center">
            <p className="text-4xl font-serif italic">
              {Math.floor(attempt.timeSpent / 60)}m {attempt.timeSpent % 60}s
            </p>
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">Time Taken</p>
          </div>
        </motion.div>
      </div>

      {/* AI Feedback Section */}
      <div className="p-8 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-6">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-zinc-900" />
          <h3 className="text-sm font-mono uppercase tracking-widest text-zinc-900">Expert Analysis & Feedback</h3>
        </div>
        
        {isLoadingFeedback ? (
          <div className="flex items-center space-x-3 text-zinc-400 italic">
            <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce delay-100" />
            <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce delay-200" />
            <span>AI is analyzing your performance...</span>
          </div>
        ) : (
          <div className="prose prose-zinc max-w-none italic text-zinc-700 leading-relaxed">
            <ReactMarkdown>{aiFeedback || ''}</ReactMarkdown>
          </div>
        )}
      </div>

      {/* Review Section Toggle */}
      <div className="space-y-6">
        <button
          onClick={() => setShowReview(!showReview)}
          className="w-full flex items-center justify-between p-6 bg-white border border-zinc-200 rounded-2xl hover:border-zinc-400 transition-all group"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-zinc-100 rounded-xl group-hover:bg-zinc-900 group-hover:text-white transition-colors">
              <BookOpen className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-serif italic text-zinc-900">Review Questions</h3>
              <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest">See bilingual explanations & translations</p>
            </div>
          </div>
          <ChevronRight className={`w-6 h-6 text-zinc-300 transition-transform ${showReview ? 'rotate-90' : ''}`} />
        </button>

        <AnimatePresence>
          {showReview && test && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-8 overflow-hidden"
            >
              {test.questions.map((q, idx) => {
                const userAnswer = attempt.answers[q.id];
                const isCorrect = userAnswer === q.correctAnswer;

                return (
                  <div key={q.id} className="p-8 bg-white border border-zinc-200 rounded-2xl shadow-sm space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Question {idx + 1}</span>
                      {isCorrect ? (
                        <span className="flex items-center text-emerald-600 text-xs font-mono uppercase tracking-widest">
                          <CheckCircle2 className="w-4 h-4 mr-1" /> Correct
                        </span>
                      ) : (
                        <span className="flex items-center text-rose-600 text-xs font-mono uppercase tracking-widest">
                          <XCircle className="w-4 h-4 mr-1" /> Incorrect
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      <p className="text-lg text-zinc-800 font-medium">{q.text}</p>
                      {q.translatedText && (
                        <p className="text-sm text-zinc-500 italic border-l-2 border-zinc-100 pl-4">{q.translatedText}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {Object.entries(q.options).map(([key, value]) => {
                        const isUserChoice = userAnswer === key;
                        const isCorrectOption = key === q.correctAnswer;
                        const translatedOption = q.translatedOptions?.[key];

                        return (
                          <div 
                            key={key}
                            className={`p-4 rounded-xl border text-sm transition-all ${
                              isCorrectOption ? 'bg-emerald-50 border-emerald-200 text-emerald-900' :
                              isUserChoice ? 'bg-rose-50 border-rose-200 text-rose-900' :
                              'bg-zinc-50 border-zinc-100 text-zinc-500'
                            }`}
                          >
                            <div className="flex items-center">
                              <span className="font-mono mr-3 opacity-50">{key}.</span>
                              <span>{value}</span>
                            </div>
                            {translatedOption && (
                              <p className="mt-1 ml-7 text-xs italic opacity-70">{translatedOption}</p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="p-6 bg-zinc-50 rounded-xl space-y-4">
                      <div>
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-2">English Explanation</h4>
                        <p className="text-sm text-zinc-700 italic">{q.explanation}</p>
                      </div>
                      {q.translatedExplanation && (
                        <div className="pt-4 border-t border-zinc-200">
                          <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-2">Giải thích tiếng Việt</h4>
                          <p className="text-sm text-zinc-600">{q.translatedExplanation}</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-8">
        <button
          onClick={onRetry}
          className="flex items-center px-8 py-3 bg-white border border-zinc-900 text-zinc-900 rounded-md font-semibold hover:bg-zinc-50 transition-colors"
        >
          <RefreshCcw className="w-4 h-4 mr-2" />
          Retake Test
        </button>
        <button
          onClick={onBackToDashboard}
          className="flex items-center px-8 py-3 bg-zinc-900 text-white rounded-md font-semibold hover:bg-zinc-800 transition-colors shadow-lg"
        >
          Back to Dashboard
          <ChevronRight className="w-4 h-4 ml-2" />
        </button>
      </div>
    </div>
  );
};
