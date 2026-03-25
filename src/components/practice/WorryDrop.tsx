import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Archive, Wind, CheckCircle2 } from 'lucide-react';

interface WorryDropProps {
  onBack: () => void;
}

const PEACE_VERSES = [
  "너희 염려를 다 주께 맡기라 이는 그가 너희를 돌보심이라 (벧전 5:7)",
  "수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라 (마 11:28)",
  "평안을 너희에게 끼치노니 곧 나의 평안을 너희에게 주노라 (요 14:27)",
  "여호와는 나의 목자시니 내게 부족함이 없으리로다 (시 23:1)",
  "나의 영혼아 잠잠히 하나님만 바라라 무릇 나의 소망이 그로부터 나오는도다 (시 62:5)"
];

export default function WorryDrop({ onBack }: WorryDropProps) {
  const [worry, setWorry] = useState('');
  const [isDropped, setIsDropped] = useState(false);
  const [verse, setVerse] = useState('');

  const handleDrop = () => {
    if (!worry.trim()) return;
    
    // Select a random verse
    const randomVerse = PEACE_VERSES[Math.floor(Math.random() * PEACE_VERSES.length)];
    setVerse(randomVerse);
    setIsDropped(true);
  };

  const handleReset = () => {
    setWorry('');
    setIsDropped(false);
    setVerse('');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-surface">
      <div className="px-6 py-4 flex items-center justify-between shrink-0 bg-glass border-b border-outline-variant/20">
        <button onClick={onBack} className="p-2 -ml-2 text-outline-variant hover:text-primary transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="font-bold text-lg font-serif text-on-surface">염려 맡기기</span>
        <div className="w-10" />
      </div>

      <div className="flex-grow flex flex-col items-center justify-center px-6 py-8 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {!isDropped ? (
            <motion.div 
              key="input"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.5 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-sm flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Archive className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-serif font-bold mb-3 text-center text-on-surface">어떤 염려가 있나요?</h2>
              <p className="text-outline-variant text-sm mb-8 text-center font-serif italic">
                통제할 수 없는 걱정과 두려움을 적고<br/>하나님께 온전히 맡겨보세요.
              </p>
              
              <textarea 
                value={worry}
                onChange={(e) => setWorry(e.target.value)}
                placeholder="나의 염려는..."
                className="w-full p-5 rounded-3xl bg-surface-lowest border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none h-40 mb-6 shadow-sm text-on-surface transition-all"
              />
              
              <button 
                onClick={handleDrop}
                disabled={!worry.trim()}
                className="w-full py-4 rounded-full bg-primary-gradient text-white font-bold disabled:opacity-50 shadow-editorial hover:opacity-90 transition-opacity active:scale-95"
              >
                하나님께 맡기기
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="w-full max-w-sm flex flex-col items-center text-center"
            >
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.5 }}
                className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8"
              >
                <Wind className="w-12 h-12 text-primary" />
              </motion.div>
              
              <h2 className="text-3xl font-serif font-bold mb-6 text-on-surface">
                염려가 맡겨졌습니다
              </h2>
              
              <div className="bg-surface-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-editorial mb-10 w-full relative">
                <span className="absolute -top-3 left-6 bg-primary/10 text-primary text-xs font-bold px-4 py-1.5 rounded-full tracking-[0.1em]">
                  하나님의 평안
                </span>
                <p className="text-lg font-serif leading-relaxed text-primary mt-4">
                  "{verse}"
                </p>
              </div>
              
              <button 
                onClick={handleReset}
                className="py-4 px-8 rounded-full bg-surface-lowest border border-outline-variant/30 text-on-surface font-bold shadow-sm hover:bg-surface-low transition-colors"
              >
                다른 염려 맡기기
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
