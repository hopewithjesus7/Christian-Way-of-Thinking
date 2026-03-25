import { useState } from 'react';
import { Chapter, Card } from '../data/book';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronRight, ChevronLeft, BookOpen, CheckCircle2 } from 'lucide-react';

interface ChapterViewProps {
  chapter: Chapter;
  onDeepDive: () => void;
  onQuiz: () => void;
  onBack: () => void;
}

const LavenderSprig = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-10 absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 pointer-events-none text-primary">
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

export default function ChapterView({ chapter, onDeepDive, onQuiz, onBack }: ChapterViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const cards = chapter.cards;
  const isLastCard = currentIndex === cards.length - 1;

  const nextCard = () => {
    if (currentIndex < cards.length - 1) {
      setDirection(1);
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(prev => prev - 1);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
  };

  const renderCardContent = (card: Card) => {
    switch (card.type) {
      case 'summary':
        return (
          <div className="flex flex-col h-full p-10 overflow-y-auto relative z-10">
            <div className="my-auto text-center">
              <span className="text-xs font-bold tracking-[0.2em] text-outline-variant uppercase mb-8 block">
                핵심 요약
              </span>
              <p className="text-2xl md:text-3xl font-serif leading-relaxed text-on-surface">
                {card.content}
              </p>
            </div>
          </div>
        );
      case 'quote':
        return (
          <div className="flex flex-col h-full p-10 relative overflow-y-auto z-10">
            <div className="my-auto">
              <span className="text-7xl font-serif text-primary/20 absolute top-4 left-4">"</span>
              <blockquote className="text-2xl md:text-3xl font-serif leading-loose text-on-surface z-10 italic relative">
                {card.content}
              </blockquote>
              {card.reference && (
                <cite className="mt-10 text-right text-sm font-medium text-outline-variant block">
                  — {card.reference}
                </cite>
              )}
            </div>
          </div>
        );
      case 'insight':
        return (
          <div className="flex flex-col h-full p-10 overflow-y-auto relative z-10">
            <div className="my-auto">
              <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase mb-8 block">
                인사이트
              </span>
              <p className="text-xl md:text-2xl font-serif leading-relaxed text-on-surface">
                {card.content}
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-full bg-surface">
      <div className="px-6 py-4 flex items-center justify-between shrink-0">
        <button onClick={onBack} className="p-2 -ml-2 text-outline-variant hover:text-primary transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex space-x-2">
          {cards.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex 
                  ? 'w-8 bg-primary' 
                  : idx < currentIndex 
                    ? 'w-2 bg-primary/40'
                    : 'w-2 bg-outline-variant/30'
              }`}
            />
          ))}
        </div>
        <div className="w-10" /> {/* Spacer for centering */}
      </div>

      <div className="flex-grow relative overflow-hidden flex items-center justify-center px-6 py-4">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = offset.x;
              if (swipe < -50) {
                nextCard();
              } else if (swipe > 50) {
                prevCard();
              }
            }}
            className="w-full max-w-md h-full max-h-[550px] min-h-[350px] bg-surface-lowest rounded-[2rem] shadow-editorial overflow-hidden cursor-grab active:cursor-grabbing flex flex-col"
          >
            <LavenderSprig />
            {renderCardContent(cards[currentIndex])}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="w-full p-8 bg-surface flex justify-center items-center space-x-6 z-10 shrink-0">
        <button 
          onClick={prevCard} 
          disabled={currentIndex === 0}
          className={`p-4 rounded-full bg-surface-lowest shadow-editorial transition-all ${
            currentIndex === 0 ? 'opacity-50 cursor-not-allowed text-outline-variant' : 'hover:scale-105 active:scale-95 text-on-surface'
          }`}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        {isLastCard ? (
          <div className="flex space-x-4">
            <button 
              onClick={onDeepDive}
              className="px-6 py-4 rounded-full bg-surface-lowest text-on-surface font-medium shadow-editorial hover:scale-105 active:scale-95 transition-all flex items-center ghost-border"
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Deep Dive
            </button>
            <button 
              onClick={onQuiz}
              className="px-6 py-4 rounded-full bg-primary-gradient text-white font-medium shadow-editorial hover:scale-105 active:scale-95 transition-all flex items-center"
            >
              <CheckCircle2 className="w-5 h-5 mr-2" />
              퀴즈 풀기
            </button>
          </div>
        ) : (
          <button 
            onClick={nextCard}
            className="p-4 rounded-full bg-primary-gradient text-white shadow-editorial hover:scale-105 active:scale-95 transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  );
}
