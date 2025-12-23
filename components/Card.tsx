
import React from 'react';
import { CardType } from '../types';

interface CardProps {
  card: CardType;
  onClick: (id: string) => void;
  disabled: boolean;
}

const Card: React.FC<CardProps> = ({ card, onClick, disabled }) => {
  const isVisible = card.isFlipped || card.isMatched;

  return (
    <div 
      className="aspect-square perspective-1000 cursor-pointer"
      onClick={() => !disabled && !isVisible && onClick(card.id)}
    >
      <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isVisible ? 'rotate-y-180' : ''}`}>
        {/* Front Face (Hidden initially) */}
        <div className="absolute inset-0 w-full h-full bg-white rounded-xl shadow-md flex items-center justify-center text-4xl sm:text-5xl border-2 border-amber-200 rotate-y-180 backface-hidden">
          {card.value}
        </div>
        
        {/* Back Face (Visible initially) */}
        <div className={`absolute inset-0 w-full h-full bg-amber-400 rounded-xl shadow-md flex items-center justify-center border-2 border-amber-500 backface-hidden transition-colors ${!disabled ? 'hover:bg-amber-300' : ''}`}>
          <div className="text-white text-3xl opacity-50">
            <i className="fas fa-utensils"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
