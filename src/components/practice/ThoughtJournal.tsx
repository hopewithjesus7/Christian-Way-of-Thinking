import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, ChevronRight, Plus, PenTool } from 'lucide-react';

interface JournalEntry {
  id: string;
  date: string;
  thought: string;
  trigger: string;
  category: string;
  emotion: string;
  intensity: number;
  truthScore: number;
  biblicalPerspective: string;
  reframedThought: string;
}

interface ThoughtJournalProps {
  onBack: () => void;
}

const CATEGORIES = ['불안', '주의 산만', '분노', '쾌락/유혹', '절망/낙심', '기타'];

const SUGGESTED_VERSES = [
  "아무 것도 염려하지 말고 다만 모든 일에 기도와 간구로... (빌 4:6)",
  "두려워하지 말라 내가 너와 함께 함이라... (사 41:10)",
  "수고하고 무거운 짐 진 자들아 다 내게로 오라... (마 11:28)",
  "우리가 알거니와 하나님을 사랑하는 자... 합력하여 선을 이루느니라 (롬 8:28)",
  "평안을 너희에게 끼치노니 곧 나의 평안을 너희에게 주노라 (요 14:27)"
];

export default function ThoughtJournal({ onBack }: ThoughtJournalProps) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isWriting, setIsWriting] = useState(false);
  const [step, setStep] = useState(1);

  // Form State
  const [thought, setThought] = useState('');
  const [trigger, setTrigger] = useState('');
  const [category, setCategory] = useState('');
  const [emotion, setEmotion] = useState('');
  const [intensity, setIntensity] = useState(5);
  const [truthScore, setTruthScore] = useState(5);
  const [biblicalPerspective, setBiblicalPerspective] = useState('');
  const [reframedThought, setReframedThought] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('thought_journals');
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  const handleSave = () => {
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      thought,
      trigger,
      category,
      emotion,
      intensity,
      truthScore,
      biblicalPerspective,
      reframedThought
    };
    const updated = [newEntry, ...entries];
    setEntries(updated);
    localStorage.setItem('thought_journals', JSON.stringify(updated));
    setIsWriting(false);
    resetForm();
  };

  const resetForm = () => {
    setStep(1);
    setThought('');
    setTrigger('');
    setCategory('');
    setEmotion('');
    setIntensity(5);
    setTruthScore(5);
    setBiblicalPerspective('');
    setReframedThought('');
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-3 text-on-surface">1단계: 생각 포착하기</h3>
              <p className="text-outline-variant text-sm mb-8 font-serif italic">머릿속을 맴도는 부정적이거나 도움이 되지 않는 생각을 적어보세요.</p>
              <label className="block text-sm font-bold tracking-wide mb-3 text-on-surface">어떤 생각이 들었나요?</label>
              <textarea 
                value={thought} onChange={(e) => setThought(e.target.value)}
                className="w-full p-5 rounded-2xl bg-surface-lowest border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none h-32 text-on-surface shadow-sm transition-all"
                placeholder="예: 오늘 해야 할 일이 너무 많아서 다 못 끝낼 것 같아."
              />
            </div>
            <div>
              <label className="block text-sm font-bold tracking-wide mb-3 text-on-surface">이 생각을 유발한 상황(트리거)은 무엇인가요?</label>
              <input 
                type="text" value={trigger} onChange={(e) => setTrigger(e.target.value)}
                className="w-full p-5 rounded-2xl bg-surface-lowest border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-on-surface shadow-sm transition-all"
                placeholder="예: 아침에 일정 알림을 보았을 때"
              />
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-3 text-on-surface">2단계: 생각 분류하기</h3>
              <p className="text-outline-variant text-sm mb-8 font-serif italic">이 생각은 어떤 패턴에 속하나요?</p>
              <div className="grid grid-cols-2 gap-4">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`p-5 rounded-2xl border text-sm font-bold transition-all shadow-sm ${category === cat ? 'bg-primary text-white border-primary' : 'bg-surface-lowest border-outline-variant/30 text-outline-variant hover:border-primary/50'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-3 text-on-surface">3단계: 감정 연결하기</h3>
              <p className="text-outline-variant text-sm mb-8 font-serif italic">이 생각은 어떤 감정을 불러일으키나요?</p>
              <label className="block text-sm font-bold tracking-wide mb-3 text-on-surface">감정 이름 (예: 불안, 짜증, 우울)</label>
              <input 
                type="text" value={emotion} onChange={(e) => setEmotion(e.target.value)}
                className="w-full p-5 rounded-2xl bg-surface-lowest border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none mb-8 text-on-surface shadow-sm transition-all"
                placeholder="감정을 적어주세요"
              />
              <label className="block text-sm font-bold tracking-wide mb-3 text-on-surface">감정의 강도 (1-10)</label>
              <div className="flex items-center space-x-6 bg-surface-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
                <span className="text-outline-variant font-medium">1</span>
                <input 
                  type="range" min="1" max="10" value={intensity} onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <span className="font-bold text-primary text-xl">{intensity}</span>
              </div>
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-3 text-on-surface">4단계: 생각 점검하기</h3>
              <p className="text-outline-variant text-sm mb-8 font-serif italic">이 생각이 정말 진실인지, 성경적 관점은 무엇인지 점검합니다.</p>
              
              <label className="block text-sm font-bold tracking-wide mb-3 text-on-surface">이 생각은 어느 정도로 진실한가요? (1-10)</label>
              <div className="flex items-center space-x-6 bg-surface-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-sm mb-8">
                <span className="text-outline-variant font-medium">1</span>
                <input 
                  type="range" min="1" max="10" value={truthScore} onChange={(e) => setTruthScore(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <span className="font-bold text-primary text-xl">{truthScore}</span>
              </div>

              <label className="block text-sm font-bold tracking-wide mb-3 text-on-surface">이 생각에 대한 성경적 관점이나 떠오르는 말씀은?</label>
              <textarea 
                value={biblicalPerspective} onChange={(e) => setBiblicalPerspective(e.target.value)}
                className="w-full p-5 rounded-2xl bg-surface-lowest border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none h-28 mb-6 text-on-surface shadow-sm transition-all"
                placeholder="예: 너희 염려를 다 주께 맡기라 (벧전 5:7)"
              />
              
              <div>
                <p className="text-xs font-bold tracking-[0.1em] text-primary mb-3">💡 추천 말씀 (탭하여 추가)</p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_VERSES.map((verse, idx) => (
                    <button
                      key={idx}
                      onClick={() => setBiblicalPerspective(prev => prev ? `${prev}\n${verse}` : verse)}
                      className="text-left text-xs bg-surface-low text-outline-variant p-3 rounded-xl hover:bg-primary/10 hover:text-primary transition-colors border border-outline-variant/20"
                    >
                      {verse}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 5:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-3 text-on-surface">5단계: 생각 전환하기</h3>
              <p className="text-outline-variant text-sm mb-8 font-serif italic">의도적이고 새로워진 방식으로 생각을 재구성하세요.</p>
              
              <div className="p-6 bg-surface-low rounded-2xl mb-8 border border-outline-variant/20">
                <p className="text-xs font-bold tracking-[0.1em] text-outline-variant mb-2 uppercase">기존 생각</p>
                <p className="text-base font-medium text-on-surface leading-relaxed">{thought}</p>
              </div>

              <label className="block text-sm font-bold tracking-wide mb-3 text-primary">새로운 생각 (진리 선포)</label>
              <textarea 
                value={reframedThought} onChange={(e) => setReframedThought(e.target.value)}
                className="w-full p-5 rounded-2xl bg-surface-lowest border border-primary/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none h-40 text-on-surface shadow-sm transition-all"
                placeholder="예: 오늘 해야 할 일이 많지만 하나님이 다 아시고, 필요한 힘과 은혜를 주실 것이다."
              />
            </div>
          </motion.div>
        );
    }
  };

  if (isWriting) {
    return (
      <div className="h-full flex flex-col bg-surface">
        <div className="px-6 py-4 flex items-center justify-between border-b border-outline-variant/20 shrink-0 bg-glass">
          <button onClick={() => setIsWriting(false)} className="p-2 -ml-2 text-outline-variant hover:text-primary transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <span className="font-bold text-sm tracking-widest text-on-surface">생각 일기 작성 ({step}/5)</span>
          <div className="w-10" />
        </div>

        <div className="flex-grow overflow-y-auto px-6 py-10">
          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>
        </div>

        <div className="p-6 border-t border-outline-variant/20 shrink-0 flex space-x-4 bg-surface-lowest">
          {step > 1 && (
            <button 
              onClick={() => setStep(s => s - 1)}
              className="px-8 py-4 rounded-full bg-surface-low text-on-surface font-bold hover:bg-outline-variant/20 transition-colors"
            >
              이전
            </button>
          )}
          {step < 5 ? (
            <button 
              onClick={() => setStep(s => s + 1)}
              disabled={step === 1 && !thought}
              className="flex-grow py-4 rounded-full bg-primary-gradient text-white font-bold disabled:opacity-50 shadow-editorial hover:opacity-90 transition-opacity"
            >
              다음 단계
            </button>
          ) : (
            <button 
              onClick={handleSave}
              disabled={!reframedThought}
              className="flex-grow py-4 rounded-full bg-primary-gradient text-white font-bold disabled:opacity-50 flex items-center justify-center shadow-editorial hover:opacity-90 transition-opacity"
            >
              <CheckCircle2 className="w-5 h-5 mr-2" />
              저장하기
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-surface">
      <div className="px-6 py-4 flex items-center justify-between shrink-0 bg-glass border-b border-outline-variant/20">
        <button onClick={onBack} className="p-2 -ml-2 text-outline-variant hover:text-primary transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="font-bold text-lg font-serif text-on-surface">생각 일기</span>
        <button onClick={() => setIsWriting(true)} className="p-2 -mr-2 text-primary hover:opacity-80 transition-opacity">
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-grow overflow-y-auto px-6 py-8 space-y-6">
        {entries.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-outline-variant">
            <PenTool className="w-16 h-16 mb-6 opacity-20" />
            <p className="font-serif text-lg">아직 작성된 생각 일기가 없습니다.</p>
            <p className="text-sm mt-2">우측 상단의 + 버튼을 눌러 시작해보세요.</p>
          </div>
        ) : (
          entries.map(entry => (
            <div key={entry.id} className="bg-surface-lowest p-6 rounded-3xl border border-outline-variant/20 shadow-editorial">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold tracking-wider px-3 py-1.5 bg-surface-low rounded-full text-outline-variant">
                  {entry.category}
                </span>
                <span className="text-xs text-outline-variant/60 font-medium">
                  {new Date(entry.date).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-outline-variant line-through mb-4 leading-relaxed">{entry.thought}</p>
              <p className="text-lg font-serif font-medium text-primary leading-relaxed">
                "{entry.reframedThought}"
              </p>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}
