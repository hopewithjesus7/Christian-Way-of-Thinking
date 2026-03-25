import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, RefreshCw } from 'lucide-react';

interface ScriptureDeclarationProps {
  onBack: () => void;
}

const DECLARATIONS = [
  {
    category: '불안',
    lie: "이 상황은 내 통제를 벗어났고, 최악의 결과가 올 거야.",
    truth: "하나님이 모든 것을 주관하시며, 나를 향한 그분의 계획은 평안이다.",
    scripture: "아무 것도 염려하지 말고 다만 모든 일에 기도와 간구로, 너희 구할 것을 감사함으로 하나님께 아뢰라 (빌 4:6)"
  },
  {
    category: '분노',
    lie: "저 사람은 나를 무시했고, 나는 화를 낼 정당한 이유가 있어.",
    truth: "내 분노는 하나님의 의를 이루지 못하며, 나는 용서받은 자로서 용서할 수 있다.",
    scripture: "사람이 성내는 것이 하나님의 의를 이루지 못함이라 (약 1:20)"
  },
  {
    category: '절망',
    lie: "나는 결코 변하지 않을 거고, 이 상황은 나아지지 않을 거야.",
    truth: "하나님은 내 안에서 선한 일을 시작하셨고, 끝까지 이루실 것이다.",
    scripture: "너희 안에서 착한 일을 시작하신 이가 그리스도 예수의 날까지 이루실 줄을 우리는 확신하노라 (빌 1:6)"
  },
  {
    category: '쾌락/유혹',
    lie: "이것 하나쯤은 괜찮아. 지금 당장 기분이 좋아지는 게 필요해.",
    truth: "참된 만족은 하나님께만 있으며, 나는 죄의 노예가 아니다.",
    scripture: "육신의 생각은 사망이요 영의 생각은 생명과 평안이니라 (롬 8:6)"
  },
  {
    category: '주의 산만',
    lie: "이것저것 다 해야 해. 한 가지에 집중할 시간이 없어.",
    truth: "하나님이 오늘 내게 맡기신 일에 우선순위를 두고 집중할 수 있다.",
    scripture: "너희는 먼저 그의 나라와 그의 의를 구하라 그리하면 이 모든 것을 너희에게 더하시리라 (마 6:33)"
  },
  {
    category: '두려움',
    lie: "나는 결국 실패할 거고, 사람들은 나를 비웃을 거야.",
    truth: "하나님이 주신 것은 두려워하는 마음이 아니요 오직 능력과 사랑과 절제하는 마음이다.",
    scripture: "하나님이 우리에게 주신 것은 두려워하는 마음이 아니요 오직 능력과 사랑과 절제하는 마음이니 (딤후 1:7)"
  },
  {
    category: '정죄감',
    lie: "나는 또 넘어졌어. 하나님은 나를 실망스러워하실 거야.",
    truth: "그리스도 예수 안에 있는 자에게는 결코 정죄함이 없다.",
    scripture: "그러므로 이제 그리스도 예수 안에 있는 자에게는 결코 정죄함이 없나니 (롬 8:1)"
  },
  {
    category: '비교/열등감',
    lie: "나는 저 사람보다 부족하고 가치 없는 존재야.",
    truth: "나는 하나님의 기르시는 양이며, 그분의 눈에 보배롭고 존귀하다.",
    scripture: "네가 내 눈에 보배롭고 존귀하며 내가 너를 사랑하였은즉 (사 43:4)"
  },
  {
    category: '피곤/무기력',
    lie: "더 이상 아무것도 할 힘이 없어. 다 포기하고 싶어.",
    truth: "여호와를 앙망하는 자는 새 힘을 얻을 것이다.",
    scripture: "오직 여호와를 앙망하는 자는 새 힘을 얻으리니 독수리가 날개치며 올라감 같을 것이요 (사 40:31)"
  },
  {
    category: '외로움',
    lie: "아무도 나를 이해하지 못하고, 나는 철저히 혼자야.",
    truth: "하나님은 세상 끝날까지 나와 항상 함께 하신다.",
    scripture: "볼지어다 내가 세상 끝날까지 너희와 항상 함께 있으리라 하시니라 (마 28:20)"
  }
];

export default function ScriptureDeclaration({ onBack }: ScriptureDeclarationProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % DECLARATIONS.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + DECLARATIONS.length) % DECLARATIONS.length);
    }, 150);
  };

  const current = DECLARATIONS[currentIndex];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-surface">
      <div className="px-6 py-4 flex items-center justify-between shrink-0 bg-glass border-b border-outline-variant/20">
        <button onClick={onBack} className="p-2 -ml-2 text-outline-variant hover:text-primary transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="font-bold text-lg font-serif text-on-surface">말씀 선포</span>
        <div className="w-10" />
      </div>

      <div className="flex-grow flex flex-col items-center justify-center px-6 py-8 perspective-1000">
        <p className="text-sm text-outline-variant mb-8 text-center font-serif italic">
          카드를 탭하여 내 안의 거짓을 진리로 뒤집으세요.
        </p>

        <div 
          className="relative w-full max-w-sm aspect-[3/4] cursor-pointer"
          onClick={() => setIsFlipped(!isFlipped)}
          style={{ perspective: '1000px' }}
        >
          <motion.div
            className="w-full h-full relative preserve-3d"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Front (Lie) */}
            <div 
              className="absolute w-full h-full backface-hidden bg-surface-lowest rounded-[2rem] shadow-editorial border border-outline-variant/20 p-8 flex flex-col items-center justify-center text-center"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <span className="px-4 py-1.5 bg-surface-low text-outline-variant rounded-full text-xs font-bold tracking-[0.1em] mb-8">
                {current.category}의 거짓말
              </span>
              <p className="text-2xl md:text-3xl font-serif text-on-surface leading-relaxed">
                "{current.lie}"
              </p>
              <div className="absolute bottom-8 text-outline-variant/60 flex items-center text-sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                탭해서 뒤집기
              </div>
            </div>

            {/* Back (Truth) */}
            <div 
              className="absolute w-full h-full backface-hidden bg-primary/5 rounded-[2rem] shadow-editorial border border-primary/20 p-8 flex flex-col items-center justify-center text-center"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-[0.1em] mb-8">
                하나님의 진리
              </span>
              <p className="text-2xl md:text-3xl font-serif text-primary leading-relaxed mb-10">
                "{current.truth}"
              </p>
              <p className="text-sm text-primary/80 font-medium italic">
                {current.scripture}
              </p>
            </div>
          </motion.div>
        </div>

        <div className="flex justify-between w-full max-w-sm mt-12">
          <button onClick={handlePrev} className="px-8 py-4 rounded-full bg-surface-lowest text-on-surface shadow-editorial border border-outline-variant/20 font-medium hover:bg-surface-low transition-colors">
            이전
          </button>
          <button onClick={handleNext} className="px-8 py-4 rounded-full bg-primary-gradient text-white shadow-editorial font-medium hover:opacity-90 transition-opacity">
            다음 진리
          </button>
        </div>
      </div>
    </motion.div>
  );
}
