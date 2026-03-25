import { Chapter } from '../data/book';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

interface DeepDiveProps {
  chapter: Chapter;
  onQuiz: () => void;
  onBack: () => void;
}

export default function DeepDive({ chapter, onQuiz, onBack }: DeepDiveProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="h-full flex flex-col bg-surface"
    >
      <div className="sticky top-0 z-10 bg-glass px-6 py-4 flex items-center">
        <button onClick={onBack} className="p-2 -ml-2 text-outline-variant hover:text-primary transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="ml-2 font-serif font-medium text-lg tracking-tight text-on-surface">Deep Dive</span>
      </div>

      <div className="flex-grow overflow-y-auto px-8 py-12 pb-32">
        <article className="max-w-none">
          <header className="mb-12">
            <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase mb-3 block">
              Chapter {chapter.number}
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold leading-tight mb-6 text-on-surface">
              {chapter.title}
            </h1>
            <div className="w-12 h-1 bg-primary/30 rounded-full" />
          </header>
          
          <div className="text-lg md:text-xl leading-loose text-on-surface space-y-8 font-serif">
            {chapter.deepDive.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </article>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-surface via-surface/90 to-transparent flex justify-center pointer-events-none">
        <button 
          onClick={onQuiz}
          className="w-full max-w-sm py-4 px-6 rounded-full bg-primary-gradient text-white font-bold shadow-editorial hover:shadow-xl hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center pointer-events-auto"
        >
          <CheckCircle2 className="w-5 h-5 mr-2" />
          이해도 점검 퀴즈 풀기
        </button>
      </div>
    </motion.div>
  );
}
