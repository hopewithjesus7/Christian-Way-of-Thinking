import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sunrise, CheckCircle2 } from 'lucide-react';

interface MorningResetProps {
  onBack: () => void;
}

const TRUTHS = [
  "하나님의 긍휼은 무궁하시며 아침마다 새롭다. (애 3:22-23)",
  "하나님은 나의 기업이시니 내가 그를 바라리라. (애 3:24)",
  "나는 하나님의 걸작품이며 선한 일을 위해 지음 받았다. (엡 2:10)",
  "내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있다. (빌 4:13)",
  "하나님이 나를 위하시면 누가 나를 대적하리요. (롬 8:31)"
];

export default function MorningReset({ onBack }: MorningResetProps) {
  const [gratitude1, setGratitude1] = useState('');
  const [gratitude2, setGratitude2] = useState('');
  const [gratitude3, setGratitude3] = useState('');
  const [selectedTruth, setSelectedTruth] = useState(TRUTHS[0]);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const today = new Date().toDateString();
    const saved = localStorage.getItem(`morning_reset_${today}`);
    if (saved) {
      setIsCompleted(true);
    }
  }, []);

  const handleComplete = () => {
    const today = new Date().toDateString();
    localStorage.setItem(`morning_reset_${today}`, 'true');
    setIsCompleted(true);
  };

  if (isCompleted) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col bg-surface items-center justify-center p-8 text-center">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8">
          <Sunrise className="w-12 h-12 text-primary" />
        </div>
        <h2 className="text-3xl font-serif font-bold mb-4 text-on-surface">오늘의 아침을 주도했습니다</h2>
        <p className="text-outline-variant mb-10 leading-relaxed font-serif italic text-lg">
          하나님의 진리와 감사로 하루의 방향을 정했습니다.<br/>
          오늘 하루도 평안 가운데 승리하세요.
        </p>
        <button 
          onClick={onBack}
          className="py-4 px-10 rounded-full bg-primary-gradient text-white font-bold shadow-editorial hover:opacity-90 transition-opacity"
        >
          돌아가기
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-surface">
      <div className="px-6 py-4 flex items-center justify-between shrink-0 bg-glass border-b border-outline-variant/20">
        <button onClick={onBack} className="p-2 -ml-2 text-outline-variant hover:text-primary transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="font-bold text-lg font-serif text-on-surface">아침 주도하기</span>
        <div className="w-10" />
      </div>

      <div className="flex-grow overflow-y-auto px-6 py-10 space-y-12">
        <section>
          <h3 className="text-2xl font-serif font-bold mb-3 flex items-center text-on-surface">
            <span className="w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-sans flex items-center justify-center mr-3">1</span>
            오늘의 감사 3가지
          </h3>
          <p className="text-sm text-outline-variant mb-6 font-serif italic ml-11">없는 것보다 이미 가진 것에 집중하며 하루를 시작합니다.</p>
          <div className="space-y-4 ml-11">
            <input type="text" value={gratitude1} onChange={e => setGratitude1(e.target.value)} placeholder="1. 첫 번째 감사한 일" className="w-full p-5 rounded-2xl bg-surface-lowest border border-outline-variant/30 outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm transition-all text-on-surface" />
            <input type="text" value={gratitude2} onChange={e => setGratitude2(e.target.value)} placeholder="2. 두 번째 감사한 일" className="w-full p-5 rounded-2xl bg-surface-lowest border border-outline-variant/30 outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm transition-all text-on-surface" />
            <input type="text" value={gratitude3} onChange={e => setGratitude3(e.target.value)} placeholder="3. 세 번째 감사한 일" className="w-full p-5 rounded-2xl bg-surface-lowest border border-outline-variant/30 outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm transition-all text-on-surface" />
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-serif font-bold mb-3 flex items-center text-on-surface">
            <span className="w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-sans flex items-center justify-center mr-3">2</span>
            오늘의 진리 선포
          </h3>
          <p className="text-sm text-outline-variant mb-6 font-serif italic ml-11">오늘 하루 내 마음을 지켜줄 진리를 선택하세요.</p>
          <div className="space-y-3 ml-11">
            {TRUTHS.map((truth, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedTruth(truth)}
                className={`w-full text-left p-5 rounded-2xl border transition-all text-base leading-relaxed shadow-sm ${selectedTruth === truth ? 'bg-primary/10 border-primary text-primary font-bold' : 'bg-surface-lowest border-outline-variant/30 text-outline-variant hover:border-primary/50'}`}
              >
                {truth}
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="p-6 bg-surface-lowest border-t border-outline-variant/20 shrink-0">
        <button 
          onClick={handleComplete}
          disabled={!gratitude1}
          className="w-full py-4 rounded-full bg-primary-gradient text-white font-bold disabled:opacity-50 flex items-center justify-center shadow-editorial hover:opacity-90 transition-opacity"
        >
          <CheckCircle2 className="w-5 h-5 mr-2" />
          하루 시작하기
        </button>
      </div>
    </motion.div>
  );
}
