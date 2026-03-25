import { useState } from 'react';
import { motion } from 'framer-motion';
import { PenTool, Sunrise, MessageSquareQuote, ChevronRight, ArchiveRestore } from 'lucide-react';

interface PracticeHomeProps {
  onSelectTool: (tool: 'journal' | 'morning' | 'declare' | 'worry') => void;
}

const LavenderSprig = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-20 absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 pointer-events-none text-primary">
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

export default function PracticeHome({ onSelectTool }: PracticeHomeProps) {
  const tools = [
    {
      id: 'journal',
      title: '생각 일기 (Thought Journal)',
      description: '부정적인 생각을 포착하고 진리로 전환하는 5단계 훈련',
      icon: <PenTool className="w-6 h-6 text-primary" />,
    },
    {
      id: 'morning',
      title: '아침 주도하기 (Morning Reset)',
      description: '하루의 방향을 정하고 감사와 기도로 시작하는 루틴',
      icon: <Sunrise className="w-6 h-6 text-secondary" />,
    },
    {
      id: 'declare',
      title: '말씀 선포 (Truth Declaration)',
      description: '내 안의 거짓을 깨부수는 상황별 진리 선포',
      icon: <MessageSquareQuote className="w-6 h-6 text-primary" />,
    },
    {
      id: 'worry',
      title: '염려 상자 (Cast Your Cares)',
      description: '통제할 수 없는 염려를 적고 하나님께 온전히 맡기는 훈련',
      icon: <ArchiveRestore className="w-6 h-6 text-secondary" />,
    }
  ] as const;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="h-full overflow-y-auto pb-32 px-6 pt-12"
    >
      <div className="mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 tracking-tight text-on-surface">실천하기</h1>
        <p className="text-outline-variant text-lg md:text-xl font-serif italic">
          책에서 배운 내용을 일상에 적용하고 체화하는 공간입니다.
        </p>
      </div>

      <div className="space-y-6">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => onSelectTool(tool.id)}
            className="w-full text-left p-6 rounded-3xl bg-surface-lowest shadow-editorial hover:-translate-y-1 transition-all group flex items-center relative overflow-hidden"
          >
            <LavenderSprig />
            <div className="p-4 rounded-2xl bg-surface-low mr-5 relative z-10">
              {tool.icon}
            </div>
            <div className="flex-grow pr-4 relative z-10">
              <h2 className="text-xl font-serif font-bold text-on-surface mb-2">
                {tool.title}
              </h2>
              <p className="text-sm text-outline-variant leading-relaxed font-serif italic">
                {tool.description}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-outline-variant/50 group-hover:text-primary transition-colors shrink-0 relative z-10" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}
