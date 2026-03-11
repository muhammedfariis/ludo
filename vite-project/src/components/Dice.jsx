import React, { useState } from 'react';

const Dice = ({ value, onClick, disabled, isCurrentPlayer }) => {
  const [isRolling, setIsRolling] = useState(false);

  const rotations = {
    1: 'rotateX(0deg) rotateY(0deg)',
    2: 'rotateX(-90deg) rotateY(0deg)',
    3: 'rotateX(0deg) rotateY(-90deg)',
    4: 'rotateX(0deg) rotateY(90deg)',
    5: 'rotateX(90deg) rotateY(0deg)',
    6: 'rotateX(180deg) rotateY(0deg)',
  };

  const handleRoll = () => {
    if (disabled || !isCurrentPlayer || isRolling) return;
    setIsRolling(true);
    onClick();
    setTimeout(() => setIsRolling(false), 800);
  };

  // Physical Dice Dot Patterns
  const renderDots = (count) => {
    const dot = <div className="w-4 h-4 bg-[#1a1a1a] rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]" />;
    const empty = <div className="w-4 h-4" />;

    // Using a 3x3 grid to match real-world dice layouts
    const patterns = {
      1: [empty, empty, empty, empty, dot, empty, empty, empty, empty],
      2: [dot, empty, empty, empty, empty, empty, empty, empty, dot],
      3: [dot, empty, empty, empty, dot, empty, empty, empty, dot],
      4: [dot, empty, dot, empty, empty, empty, dot, empty, dot],
      5: [dot, empty, dot, empty, dot, empty, dot, empty, dot],
      6: [dot, empty, dot, dot, empty, dot, dot, empty, dot],
    };

    return (
      <div className="grid grid-cols-3 grid-rows-3 gap-2 p-3 w-full h-full place-items-center">
        {patterns[count].map((item, i) => <React.Fragment key={i}>{item}</React.Fragment>)}
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center gap-12">
      <div 
        onClick={handleRoll}
        className={`relative w-28 h-28 perspective-1000 ${!disabled && isCurrentPlayer ? 'cursor-pointer' : 'opacity-60'}`}
      >
        {/* Shadow */}
        <div className={`absolute top-[120%] left-1/2 -translate-x-1/2 w-20 h-4 bg-black/30 blur-xl rounded-full transition-all duration-500 ${isRolling ? 'scale-x-50 opacity-10' : 'scale-x-100'}`} />

        {/* CUBE */}
        <div 
          className="relative w-full h-full transition-transform duration-[800ms] ease-[cubic-bezier(0.17,0.67,0.83,0.67)]"
          style={{ 
            transformStyle: 'preserve-3d',
            transform: isRolling 
              ? `rotateX(${Math.random() * 320}deg) rotateY(${Math.random() * 320}deg)` 
              : rotations[value] || rotations[1]
          }}
        >
          {[1, 2, 3, 4, 5, 6].map((face) => (
            <div 
              key={face} 
              className={`cube-face face-${face} absolute inset-0 bg-white rounded-[1.2rem] border border-gray-300 shadow-[inset_0_0_15px_rgba(0,0,0,0.1)] flex items-center justify-center`}
              style={{ backfaceVisibility: 'hidden' }}
            >
              {/* Glossy coat */}
              <div className="absolute inset-1 bg-gradient-to-br from-white via-transparent to-transparent opacity-50 rounded-[1rem]" />
              {renderDots(face)}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 { perspective: 1200px; }
        
        .face-1 { transform: rotateY(0deg) translateZ(56px); }
        .face-2 { transform: rotateX(90deg) translateZ(56px); }
        .face-3 { transform: rotateY(90deg) translateZ(56px); }
        .face-4 { transform: rotateY(-90deg) translateZ(56px); }
        .face-5 { transform: rotateX(-90deg) translateZ(56px); }
        .face-6 { transform: rotateY(180deg) translateZ(56px); }

        .cube-face {
            width: 112px;
            height: 112px;
        }
      `}</style>
    </div>
  );
};

export default Dice;