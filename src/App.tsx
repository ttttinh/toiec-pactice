import React, { useState, useEffect } from 'react';
import { FileUpload } from './components/FileUpload';
import { TestInterface } from './components/TestInterface';
import { ResultSummary } from './components/ResultSummary';
import { HistoryDashboard } from './components/HistoryDashboard';
import { Test, TestAttempt } from './types';
import { GraduationCap, Plus, History as HistoryIcon, LayoutDashboard, LogOut, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, db, signInWithGoogle, onAuthStateChanged, collection, query, where, onSnapshot, doc, setDoc, User, or } from './firebase';

type View = 'dashboard' | 'upload' | 'test' | 'result';

const ADMIN_EMAIL = 'ttttinh.work@gmail.com';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  // In a real app, you might show a toast or error boundary here
}

export default function App() {
  const [view, setView] = useState<View>('dashboard');
  const [tests, setTests] = useState<Test[]>([]);
  const [attempts, setAttempts] = useState<TestAttempt[]>([]);
  const [currentTest, setCurrentTest] = useState<Test | null>(null);
  const [currentAttempt, setCurrentAttempt] = useState<TestAttempt | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (currentUser) {
        // Sync user profile to Firestore
        const userRef = doc(db, 'users', currentUser.uid);
        setDoc(userRef, {
          uid: currentUser.uid,
          email: currentUser.email,
          displayName: currentUser.displayName,
          photoURL: currentUser.photoURL,
          updatedAt: Date.now()
        }, { merge: true }).catch(err => handleFirestoreError(err, OperationType.WRITE, `users/${currentUser.uid}`));
      }
    });
    return () => unsubscribe();
  }, []);

  // Firestore listeners for tests and attempts
  useEffect(() => {
    if (!user) {
      setTests([]);
      setAttempts([]);
      return;
    }

    const testsQuery = query(
      collection(db, 'tests'), 
      or(
        where('userId', '==', user.uid),
        where('isPublic', '==', true)
      )
    );
    const unsubscribeTests = onSnapshot(testsQuery, (snapshot) => {
      const testsData = snapshot.docs.map(doc => doc.data() as Test);
      setTests(testsData);
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'tests'));

    const attemptsQuery = query(collection(db, 'attempts'), where('userId', '==', user.uid));
    const unsubscribeAttempts = onSnapshot(attemptsQuery, (snapshot) => {
      const attemptsData = snapshot.docs.map(doc => doc.data() as TestAttempt);
      setAttempts(attemptsData);
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'attempts'));

    return () => {
      unsubscribeTests();
      unsubscribeAttempts();
    };
  }, [user]);

  const handleTestParsed = async (test: Test) => {
    if (!user) return;
    const isPublic = user.email === ADMIN_EMAIL;
    const testWithUser = { ...test, userId: user.uid, isPublic };
    try {
      await setDoc(doc(db, 'tests', test.id), testWithUser);
      setView('dashboard');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `tests/${test.id}`);
    }
  };

  const handleStartTest = (test: Test) => {
    setCurrentTest(test);
    setView('test');
  };

  const handleTestComplete = async (answers: { [key: string]: string }, timeSpent: number) => {
    if (!currentTest || !user) return;

    let score = 0;
    currentTest.questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    const attempt: TestAttempt = {
      id: Date.now().toString(),
      testId: currentTest.id,
      userId: user.uid,
      score,
      totalQuestions: currentTest.questions.length,
      timeSpent,
      answers,
      feedback: '', // Will be generated by AI in ResultSummary
      completedAt: Date.now(),
    };

    try {
      await setDoc(doc(db, 'attempts', attempt.id), attempt);
      setCurrentAttempt(attempt);
      setView('result');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `attempts/${attempt.id}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-900"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white p-12 rounded-3xl shadow-xl border border-zinc-200 text-center"
        >
          <div className="inline-block p-4 bg-zinc-900 text-white rounded-2xl mb-8">
            <GraduationCap className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-serif italic font-bold text-zinc-900 mb-4">TOEIC Master</h1>
          <p className="text-zinc-500 mb-12">Sign in to start practicing and track your progress across all devices.</p>
          <button
            onClick={signInWithGoogle}
            className="w-full flex items-center justify-center space-x-3 px-6 py-4 bg-zinc-900 text-white rounded-xl font-semibold hover:bg-zinc-800 transition-all active:scale-95 shadow-lg"
          >
            <LogIn className="w-5 h-5" />
            <span>Sign in with Google</span>
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => setView('dashboard')}
          >
            <div className="p-2 bg-zinc-900 text-white rounded-lg group-hover:scale-110 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-serif italic font-bold tracking-tight">TOEIC Master</h1>
          </div>

          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setView('dashboard')}
              className={`flex items-center space-x-2 text-sm font-mono uppercase tracking-widest transition-colors ${view === 'dashboard' ? 'text-zinc-900 font-bold' : 'text-zinc-400 hover:text-zinc-600'}`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
            <button 
              onClick={() => setView('upload')}
              className={`flex items-center space-x-2 text-sm font-mono uppercase tracking-widest transition-colors ${view === 'upload' ? 'text-zinc-900 font-bold' : 'text-zinc-400 hover:text-zinc-600'}`}
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Test</span>
            </button>
            <button 
              onClick={() => auth.signOut()}
              className="flex items-center space-x-2 text-sm font-mono uppercase tracking-widest text-zinc-400 hover:text-red-600 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {view === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
                  <div>
                    <h2 className="text-5xl font-serif italic text-zinc-900 mb-2">Welcome Back, {user.displayName?.split(' ')[0]}.</h2>
                    <p className="text-zinc-500 font-mono text-xs uppercase tracking-[0.2em]">Your Progress & Available Tests</p>
                  </div>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to remove all tests? This will clear your dashboard completely.')) {
                          // In Firestore, we'd need to delete each doc. For now, let's just clear the local state if needed, 
                          // but the listener will bring them back unless deleted from DB.
                          // For a real "Clear All", we'd loop through and delete.
                          alert('To delete tests, please remove them individually or contact support.');
                        }
                      }}
                      className="px-6 py-3 border border-zinc-200 text-zinc-400 rounded-md font-semibold hover:text-red-600 hover:border-red-200 transition-all"
                    >
                      Clear All Tests
                    </button>
                    <button
                      onClick={() => setView('upload')}
                      className="flex items-center px-6 py-3 bg-zinc-900 text-white rounded-md font-semibold hover:bg-zinc-800 transition-all shadow-lg hover:shadow-xl active:scale-95"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Upload New Test
                    </button>
                  </div>
                </div>

              {tests.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-6 bg-white border border-zinc-200 rounded-3xl shadow-sm">
                  <div className="p-6 bg-zinc-100 rounded-full">
                    <HistoryIcon className="w-12 h-12 text-zinc-300" />
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-serif italic text-zinc-900">No tests uploaded yet.</p>
                    <p className="text-sm text-zinc-400 mt-1">Upload a PDF or DOCX to start practicing.</p>
                  </div>
                  <button
                    onClick={() => setView('upload')}
                    className="px-8 py-3 bg-zinc-900 text-white rounded-md font-semibold hover:bg-zinc-800 transition-colors"
                  >
                    Get Started
                  </button>
                </div>
              ) : (
                <HistoryDashboard 
                  tests={tests} 
                  attempts={attempts} 
                  onSelectTest={handleStartTest} 
                />
              )}
            </motion.div>
          )}

          {view === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl font-serif italic text-zinc-900 mb-4">Add New Exam Paper</h2>
                <p className="text-zinc-500 italic max-w-md mx-auto">
                  Upload your TOEIC Reading test file. Our AI will extract questions and prepare an interactive test environment for you.
                </p>
              </div>
              <FileUpload onTestParsed={handleTestParsed} />
              <button
                onClick={() => setView('dashboard')}
                className="mt-8 text-zinc-400 hover:text-zinc-900 transition-colors text-sm font-mono uppercase tracking-widest flex items-center justify-center w-full"
              >
                Cancel and Return
              </button>
            </motion.div>
          )}

          {view === 'test' && currentTest && (
            <motion.div
              key="test"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <TestInterface 
                test={currentTest} 
                onComplete={handleTestComplete} 
              />
            </motion.div>
          )}

          {view === 'result' && currentAttempt && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <ResultSummary 
                attempt={currentAttempt} 
                onRetry={() => setView('test')} 
                onBackToDashboard={() => setView('dashboard')} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-zinc-200">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 opacity-50">
            <GraduationCap className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-widest">TOEIC Master AI</span>
          </div>
          <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
            Expert English Exam Preparation System &copy; 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
