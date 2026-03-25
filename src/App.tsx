/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { bookData, Chapter } from './data/book';
import Home from './components/Home';
import ChapterView from './components/ChapterView';
import DeepDive from './components/DeepDive';
import QuizView from './components/QuizView';
import PracticeHome from './components/PracticeHome';
import ThoughtJournal from './components/practice/ThoughtJournal';
import MorningReset from './components/practice/MorningReset';
import ScriptureDeclaration from './components/practice/ScriptureDeclaration';
import WorryDrop from './components/practice/WorryDrop';
import { BookOpen, PenTool } from 'lucide-react';

export type TabState = 'study' | 'practice';
export type ViewState = 'home' | 'chapter' | 'deepdive' | 'quiz';
export type PracticeViewState = 'home' | 'journal' | 'morning' | 'declare' | 'worry';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabState>('study');
  const [view, setView] = useState<ViewState>('home');
  const [practiceView, setPracticeView] = useState<PracticeViewState>('home');
  const [currentChapter, setCurrentChapter] = useState<Chapter | null>(null);
  const [completedChapters, setCompletedChapters] = useState<string[]>([]);

  const handleChapterSelect = (chapter: Chapter) => {
    setCurrentChapter(chapter);
    setView('chapter');
  };

  const handleCompleteQuiz = (chapterId: string) => {
    if (!completedChapters.includes(chapterId)) {
      setCompletedChapters([...completedChapters, chapterId]);
    }
    setView('home');
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-sans flex flex-col relative pb-24">
      <header className="fixed top-0 w-full z-50 bg-glass">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <button 
            onClick={() => {
              setCurrentTab('study');
              setView('home');
            }}
            className="font-serif font-bold text-lg tracking-tight hover:opacity-80 transition-opacity text-primary"
          >
            {bookData.title}
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto w-full flex-grow overflow-hidden relative pt-16">
        {currentTab === 'study' ? (
          <>
            {view === 'home' && (
              <Home 
                book={bookData} 
                completedChapters={completedChapters}
                onChapterSelect={handleChapterSelect} 
              />
            )}
            {view === 'chapter' && currentChapter && (
              <ChapterView 
                chapter={currentChapter} 
                onDeepDive={() => setView('deepdive')}
                onQuiz={() => setView('quiz')}
                onBack={() => setView('home')}
              />
            )}
            {view === 'deepdive' && currentChapter && (
              <DeepDive 
                chapter={currentChapter} 
                onQuiz={() => setView('quiz')}
                onBack={() => setView('chapter')}
              />
            )}
            {view === 'quiz' && currentChapter && (
              <QuizView 
                chapter={currentChapter} 
                onComplete={() => handleCompleteQuiz(currentChapter.id)}
                onBack={() => setView('chapter')}
              />
            )}
          </>
        ) : (
          <>
            {practiceView === 'home' && <PracticeHome onSelectTool={(tool) => setPracticeView(tool)} />}
            {practiceView === 'journal' && <ThoughtJournal onBack={() => setPracticeView('home')} />}
            {practiceView === 'morning' && <MorningReset onBack={() => setPracticeView('home')} />}
            {practiceView === 'declare' && <ScriptureDeclaration onBack={() => setPracticeView('home')} />}
            {practiceView === 'worry' && <WorryDrop onBack={() => setPracticeView('home')} />}
          </>
        )}
      </main>

      {/* Floating Dock Navigation */}
      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <nav className="bg-surface-lowest shadow-editorial rounded-full px-6 py-3 flex space-x-8 pointer-events-auto ghost-border">
          <button 
            onClick={() => {
              setCurrentTab('study');
              setView('home');
            }}
            className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
              currentTab === 'study' 
                ? 'text-primary' 
                : 'text-outline-variant hover:text-primary'
            }`}
          >
            <BookOpen className={`w-5 h-5 ${currentTab === 'study' ? 'fill-primary/20' : ''}`} />
            <span className="text-[10px] font-bold tracking-wider">학습하기</span>
          </button>
          <button 
            onClick={() => {
              setCurrentTab('practice');
              setPracticeView('home');
            }}
            className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
              currentTab === 'practice' 
                ? 'text-primary' 
                : 'text-outline-variant hover:text-primary'
            }`}
          >
            <PenTool className={`w-5 h-5 ${currentTab === 'practice' ? 'fill-primary/20' : ''}`} />
            <span className="text-[10px] font-bold tracking-wider">실천하기</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
