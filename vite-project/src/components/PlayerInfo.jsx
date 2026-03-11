import React, { useState, useRef } from 'react';
import { User, Bot, Crown, Timer, Activity } from 'lucide-react';

const PlayerInfo = ({ player, isCurrentTurn, isWinner }) => {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  // 3D Parallax Effect Calculation
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const multiplier = 10; // Degree of tilt
    const xRotation = -((y - rect.height / 2) / rect.height) * multiplier;
    const yRotation = ((x - rect.width / 2) / rect.width) * multiplier;
    setRotate({ x: xRotation, y: yRotation });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  const theme = {
    red: 'from-red-500/20 via-red-600/40 to-black border-red-500/50 shadow-red-500/20',
    green: 'from-green-500/20 via-green-600/40 to-black border-green-500/50 shadow-green-500/20',
    yellow: 'from-yellow-400/20 via-yellow-500/40 to-black border-yellow-400/50 shadow-yellow-500/20',
    blue: 'from-blue-500/20 via-blue-600/40 to-black border-blue-500/50 shadow-blue-500/20'
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: isCurrentTurn ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out'
      }}
      className={`
        relative w-72 overflow-hidden rounded-3xl border backdrop-blur-xl
        bg-gradient-to-br ${theme[player.color]}
        transition-all duration-300
        ${isCurrentTurn ? 'ring-2 ring-white/50 shadow-[0_20px_50px_rgba(0,0,0,0.5)] scale-105' : 'opacity-80 scale-95'}
        ${isWinner ? 'border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.4)]' : ''}
      `}
    >
      {/* Animated Mesh Gradient Background */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.2),transparent)]" />
      
      {/* Glossy Scanning Line (Current Turn only) */}
      {isCurrentTurn && (
        <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full animate-scan" />
      )}

      <div className="relative p-5 z-10">
        {/* Header: Identity Section */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={`
              relative p-3 rounded-2xl bg-black/40 border border-white/10
              ${isCurrentTurn ? 'shadow-[0_0_15px_rgba(255,255,255,0.3)]' : ''}
            `}>
              {player.isHuman ? (
                <User className="w-6 h-6 text-white" />
              ) : (
                <Bot className="w-6 h-6 text-cyan-400 animate-pulse" />
              )}
              {isCurrentTurn && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-black animate-ping" />
              )}
            </div>
            <div>
              <h3 className="text-white font-bold tracking-wide flex items-center gap-2">
                {player.name}
                {!player.isHuman && (
                  <span className="text-[10px] bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded-md uppercase tracking-tighter">Nexus AI</span>
                )}
              </h3>
              <div className="flex items-center gap-1.5 opacity-60">
                <Activity className="w-3 h-3 text-white" />
                <span className="text-[10px] text-white uppercase font-medium">{player.color} Division</span>
              </div>
            </div>
          </div>
          {isWinner && <Crown className="w-8 h-8 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]" />}
        </div>

        {/* Coin Progress: Sleek Indicators */}
        <div className="space-y-3">
          <div className="flex justify-between text-[10px] text-white/40 uppercase font-bold tracking-[0.2em]">
            <span>Asset Status</span>
            <span>{player.coins.filter(c => c.finished).length} / 4</span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {player.coins.map((coin, index) => (
              <div
                key={index}
                className={`
                  h-10 rounded-xl flex items-center justify-center transition-all duration-500
                  ${coin.finished 
                    ? 'bg-gradient-to-t from-green-500 to-green-300 shadow-[0_0_15px_rgba(34,197,94,0.4)]' 
                    : 'bg-white/5 border border-white/10'
                  }
                `}
              >
                {coin.finished ? (
                  <Crown className="w-5 h-5 text-green-900" />
                ) : (
                  <span className="text-sm font-black text-white/20">{index + 1}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer: Turn Status */}
        {isCurrentTurn && (
          <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-center gap-2">
            <Timer className="w-4 h-4 text-white/60 animate-spin-slow" />
            <span className="text-xs text-white/80 font-bold uppercase tracking-widest animate-pulse">
              Awaiting Input...
            </span>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default PlayerInfo;