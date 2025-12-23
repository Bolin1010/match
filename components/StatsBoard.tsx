
import React from 'react';

interface StatsBoardProps {
  moves: number;
  matches: number;
  totalPairs: number;
  timer: number;
}

const StatsBoard: React.FC<StatsBoardProps> = ({ moves, matches, totalPairs, timer }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-8">
      <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-amber-100 flex flex-col items-center min-w-[100px]">
        <span className="text-xs uppercase font-bold text-amber-600 tracking-wider">Time</span>
        <span className="text-2xl font-mono font-bold text-slate-700">{formatTime(timer)}</span>
      </div>
      <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-amber-100 flex flex-col items-center min-w-[100px]">
        <span className="text-xs uppercase font-bold text-amber-600 tracking-wider">Moves</span>
        <span className="text-2xl font-mono font-bold text-slate-700">{moves}</span>
      </div>
      <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-amber-100 flex flex-col items-center min-w-[100px]">
        <span className="text-xs uppercase font-bold text-amber-600 tracking-wider">Matches</span>
        <span className="text-2xl font-mono font-bold text-slate-700">{matches} / {totalPairs}</span>
      </div>
    </div>
  );
};

export default StatsBoard;
