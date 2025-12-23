
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { CardType, Difficulty, GameState } from './types';
import { FOOD_EMOJIS, DIFFICULTY_CONFIG } from './constants';
import Card from './components/Card';
import StatsBoard from './components/StatsBoard';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    cards: [],
    moves: 0,
    matches: 0,
    timer: 0,
    status: 'idle',
    difficulty: 'medium',
  });

  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  // Fix: Replaced NodeJS.Timeout with ReturnType<typeof setInterval> to avoid dependency on NodeJS namespace in a browser-only environment
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const initGame = useCallback((difficulty: Difficulty = gameState.difficulty) => {
    const config = DIFFICULTY_CONFIG[difficulty];
    const selectedEmojis = FOOD_EMOJIS.slice(0, config.pairs);
    const cardValues = [...selectedEmojis, ...selectedEmojis];
    
    // Shuffle
    const shuffledCards: CardType[] = cardValues
      .sort(() => Math.random() - 0.5)
      .map((value, index) => ({
        id: `card-${index}`,
        value,
        isFlipped: false,
        isMatched: false,
      }));

    setGameState({
      cards: shuffledCards,
      moves: 0,
      matches: 0,
      timer: 0,
      status: 'playing',
      difficulty,
    });
    setFlippedIds([]);
    setIsProcessing(false);

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setGameState(prev => ({ ...prev, timer: prev.timer + 1 }));
    }, 1000);
  }, [gameState.difficulty]);

  useEffect(() => {
    initGame('medium');
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const config = DIFFICULTY_CONFIG[gameState.difficulty];
    if (gameState.matches === config.pairs && gameState.status === 'playing') {
      setGameState(prev => ({ ...prev, status: 'won' }));
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, [gameState.matches, gameState.difficulty, gameState.status]);

  const handleCardClick = (id: string) => {
    if (isProcessing || flippedIds.length >= 2) return;

    setGameState(prev => ({
      ...prev,
      cards: prev.cards.map(card => 
        card.id === id ? { ...card, isFlipped: true } : card
      )
    }));

    const newFlippedIds = [...flippedIds, id];
    setFlippedIds(newFlippedIds);

    if (newFlippedIds.length === 2) {
      checkMatch(newFlippedIds);
    }
  };

  const checkMatch = (ids: string[]) => {
    setIsProcessing(true);
    setGameState(prev => ({ ...prev, moves: prev.moves + 1 }));

    const [id1, id2] = ids;
    const card1 = gameState.cards.find(c => c.id === id1);
    const card2 = gameState.cards.find(c => c.id === id2);

    if (card1 && card2 && card1.value === card2.value) {
      // Match found
      setTimeout(() => {
        setGameState(prev => ({
          ...prev,
          cards: prev.cards.map(card => 
            card.id === id1 || card.id === id2 
              ? { ...card, isMatched: true, isFlipped: false } 
              : card
          ),
          matches: prev.matches + 1
        }));
        setFlippedIds([]);
        setIsProcessing(false);
      }, 500);
    } else {
      // No match
      setTimeout(() => {
        setGameState(prev => ({
          ...prev,
          cards: prev.cards.map(card => 
            card.id === id1 || card.id === id2 
              ? { ...card, isFlipped: false } 
              : card
          )
        }));
        setFlippedIds([]);
        setIsProcessing(false);
      }, 1000);
    }
  };

  const config = DIFFICULTY_CONFIG[gameState.difficulty];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-amber-600 mb-2 flex items-center justify-center gap-3">
          <i className="fas fa-cookie-bite"></i>
          <span>Foodie Match</span>
        </h1>
        <p className="text-slate-500 font-medium italic">How good is your food memory?</p>
      </header>

      <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-8">
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-amber-100">
          {(['easy', 'medium', 'hard'] as Difficulty[]).map((diff) => (
            <button
              key={diff}
              onClick={() => initGame(diff)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all uppercase tracking-tighter ${
                gameState.difficulty === diff 
                ? 'bg-amber-500 text-white shadow-md' 
                : 'text-slate-400 hover:text-amber-500'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
        <button 
          onClick={() => initGame()}
          className="flex items-center gap-2 bg-white px-6 py-2 rounded-xl text-amber-600 font-bold border-2 border-amber-500 hover:bg-amber-500 hover:text-white transition-all shadow-sm"
        >
          <i className="fas fa-rotate-right"></i>
          Reset Game
        </button>
      </div>

      <StatsBoard 
        moves={gameState.moves} 
        matches={gameState.matches} 
        totalPairs={config.pairs} 
        timer={gameState.timer}
      />

      <div className={`grid ${config.columns} gap-3 sm:gap-4 max-w-md md:max-w-xl mx-auto`}>
        {gameState.cards.map(card => (
          <Card 
            key={card.id} 
            card={card} 
            onClick={handleCardClick} 
            disabled={isProcessing || gameState.status === 'won'} 
          />
        ))}
      </div>

      {gameState.status === 'won' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center transform animate-in fade-in zoom-in duration-300">
            <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6 text-5xl">
              🎉
            </div>
            <h2 className="text-3xl font-black text-slate-800 mb-2">Excellent!</h2>
            <p className="text-slate-500 mb-6 font-medium">
              You matched all {config.pairs} pairs in <span className="text-amber-600 font-bold">{gameState.moves}</span> moves and <span className="text-amber-600 font-bold">{Math.floor(gameState.timer/60)}:{(gameState.timer % 60).toString().padStart(2, '0')}</span>.
            </p>
            <button 
              onClick={() => initGame()}
              className="w-full bg-amber-500 text-white py-4 rounded-2xl font-black text-lg hover:bg-amber-600 transition-colors shadow-lg shadow-amber-200"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
      
      <footer className="mt-16 text-center text-slate-400 text-sm font-medium">
        <p>Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
};

export default App;
