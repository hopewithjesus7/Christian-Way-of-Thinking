import { Book, Chapter } from '../data/book';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight } from 'lucide-react';

interface HomeProps {
  book: Book;
  completedChapters: string[];
  onChapterSelect: (chapter: Chapter) => void;
}

const LavenderSprig = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-20 absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 pointer-events-none">
    <path d="M12 22C12 22 11 16 15 12C16.5 10.5 19 9 19 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 22C12 22 13 16 9 12C7.5 10.5 5 9 5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 22V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="12" cy="8" r="1.5" fill="currentColor"/>
    <circle cx="15" cy="10" r="1" fill="currentColor"/>
    <circle cx="9" cy="10" r="1" fill="currentColor"/>
    <circle cx="17" cy="7" r="1" fill="currentColor"/>
    <circle cx="7" cy="7" r="1" fill="currentColor"/>
  </svg>
);

export default function Home({ book, completedChapters, onChapterSelect }: HomeProps) {
  const totalChapters = book.parts.reduce((acc, part) => acc + part.chapters.length, 0);
  const progress = Math.round((completedChapters.length / totalChapters) * 100);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="h-full overflow-y-auto pb-32 px-6 pt-12"
    >
      <div className="mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 tracking-tight text-on-surface">{book.title}</h1>
        <p className="text-outline-variant text-lg md:text-xl mb-8 font-serif italic">{book.subtitle}</p>
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
          {book.author}
        </p>
      </div>

      <div className="bg-surface-lowest rounded-3xl p-8 shadow-editorial mb-16 relative overflow-hidden">
        <LavenderSprig />
        <div className="flex justify-between items-end mb-6 relative z-10">
          <div>
            <h2 className="text-xl font-serif font-bold mb-2 text-on-surface">나의 학습 진도</h2>
            <p className="text-sm text-outline-variant">
              {completedChapters.length} / {totalChapters} 챕터 완료
            </p>
          </div>
          <span className="text-4xl font-light font-serif text-primary">{progress}%</span>
        </div>
        <div className="w-full bg-surface-low rounded-full h-2 overflow-hidden relative z-10">
          <motion.div 
            className="bg-primary h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      <div className="space-y-16">
        {book.parts.map((part) => (
          <div key={part.id}>
            <div className="mb-8 pl-3 border-l-2 border-primary/20">
              <span className="text-xs font-bold tracking-[0.15em] text-primary uppercase mb-2 block">
                Part {part.number}
              </span>
              <h2 className="text-2xl font-serif font-bold text-on-surface">{part.title}</h2>
              <p className="text-sm text-outline-variant mt-2 font-serif italic">{part.subtitle}</p>
            </div>
            
            <div className="space-y-5">
              {part.chapters.map((chapter) => {
                const isCompleted = completedChapters.includes(chapter.id);
                return (
                  <button
                    key={chapter.id}
                    onClick={() => onChapterSelect(chapter)}
                    className="w-full text-left bg-surface-lowest p-6 rounded-3xl transition-all group flex items-center shadow-editorial hover:-translate-y-1 relative overflow-hidden"
                  >
                    <LavenderSprig />
                    <div className="flex-shrink-0 mr-5 relative z-10">
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      ) : (
                        <div className="w-6 h-6 rounded-full border border-outline-variant flex items-center justify-center">
                          <span className="text-[10px] font-medium text-outline-variant">{chapter.number}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-grow pr-4 relative z-10">
                      <h3 className={`font-medium leading-relaxed ${isCompleted ? 'text-outline-variant' : 'text-on-surface'}`}>
                        {chapter.title}
                      </h3>
                    </div>
                    <ChevronRight className="w-5 h-5 text-outline-variant/50 group-hover:text-primary transition-colors relative z-10" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
