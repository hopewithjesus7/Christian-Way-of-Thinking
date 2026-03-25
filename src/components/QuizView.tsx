import { useState } from 'react';
import { Chapter } from '../data/book';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowLeft } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

interface QuizViewProps {
  chapter: Chapter;
  onComplete: () => void;
  onBack: () => void;
}

export default function QuizView({ chapter, onComplete, onBack }: QuizViewProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [shake, setShake] = useState(false);

  const handleSelect = (index: number) => {
    if (isCorrect) return; // Prevent selection after correct answer
    
    setSelectedOption(index);
    const correct = index === chapter.quiz.answerIndex;
    setIsCorrect(correct);

    if (!correct) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="h-full flex flex-col bg-surface"
    >
      <div className="px-6 py-4 flex items-center justify-between shrink-0 bg-glass border-b border-outline-variant/20">
        <button onClick={onBack} className="p-2 -ml-2 text-outline-variant hover:text-primary transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="font-bold tracking-widest text-on-surface uppercase text-xs">
          Knowledge Check
        </span>
        <div className="w-10" />
      </div>

      <div className="flex-grow overflow-y-auto w-full">
        <div className="min-h-full flex flex-col items-center justify-center px-6 py-10 pb-24 max-w-lg mx-auto w-full">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold leading-snug text-on-surface mb-4">
              {chapter.quiz.question}
            </h2>
          </div>

          <motion.div 
            className="w-full space-y-4"
            animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
            transition={{ duration: 0.4 }}
          >
            {chapter.quiz.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isAnswer = idx === chapter.quiz.answerIndex;
              
              let buttonClass = "w-full text-left p-6 rounded-3xl border transition-all font-medium text-lg flex items-center justify-between shadow-sm ";
              
              if (isSelected && isCorrect) {
                buttonClass += "bg-primary/10 border-primary text-primary font-bold";
              } else if (isSelected && !isCorrect) {
                buttonClass += "bg-red-50 border-red-500 text-red-800";
              } else if (isCorrect && isAnswer) {
                buttonClass += "bg-primary/10 border-primary text-primary font-bold";
              } else {
                buttonClass += "bg-surface-lowest border-outline-variant/30 text-on-surface hover:border-primary/50";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={isCorrect === true}
                  className={twMerge(clsx(buttonClass))}
                >
                  <span>{option}</span>
                  {isSelected && isCorrect && <CheckCircle2 className="w-6 h-6 text-primary" />}
                  {isSelected && !isCorrect && <XCircle className="w-6 h-6 text-red-500" />}
                </button>
              );
            })}
          </motion.div>

          <AnimatePresence>
            {isCorrect && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10 text-center w-full"
              >
                <div className="bg-primary/5 border border-primary/20 p-8 rounded-[2rem] mb-8 shadow-editorial">
                  <p className="text-primary font-bold mb-3 text-lg">정답입니다!</p>
                  <p className="text-primary/80 text-sm leading-relaxed font-medium">
                    {chapter.quiz.explanation}
                  </p>
                </div>
                <button
                  onClick={onComplete}
                  className="w-full py-4 px-6 rounded-full bg-primary-gradient text-white font-bold shadow-editorial hover:opacity-90 transition-opacity"
                >
                  학습 완료하기
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
