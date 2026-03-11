import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, User, Bot, Palette, Dice6, Crown, Sparkles,
  ArrowRight, Award, Star, Shield, Zap, Target, Layers
} from 'lucide-react';

const HomePage = ({ onStartGame }) => {
  const [gameMode, setGameMode] = useState(2);
  const [selectedColors, setSelectedColors] = useState(['red']);
  const [isStarting, setIsStarting] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // High-performance Parallax Tracking
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setMousePos({ x, y });
  };

  const gameModes = [
    { id: 1, name: 'Solo Quest', icon: <Bot />, desc: 'Elite AI Battle', color: 'from-cyan-400 to-blue-600', glow: 'shadow-blue-500/40' },
    { id: 2, name: 'Duo Duel', icon: <Users />, desc: 'Local Sovereignty', color: 'from-emerald-400 to-teal-600', glow: 'shadow-green-500/40' },
    { id: 3, name: 'Triple Threat', icon: <Target />, desc: 'Strategic Chaos', color: 'from-amber-400 to-orange-600', glow: 'shadow-orange-500/40' },
    { id: 4, name: 'Grand Arena', icon: <Crown />, desc: 'Full House Royalty', color: 'from-fuchsia-500 to-purple-700', glow: 'shadow-purple-500/40' },
  ];

  const colors = [
    { id: 'red', name: 'Ruby', gradient: 'from-red-500 to-rose-700', shadow: 'shadow-red-500/50' },
    { id: 'green', name: 'Emerald', gradient: 'from-emerald-500 to-green-700', shadow: 'shadow-green-500/50' },
    { id: 'yellow', name: 'Amber', gradient: 'from-amber-400 to-yellow-600', shadow: 'shadow-yellow-500/50' },
    { id: 'blue', name: 'Sapphire', gradient: 'from-blue-500 to-indigo-700', shadow: 'shadow-blue-500/50' },
  ];

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full overflow-hidden bg-[#050505] font-sans selection:bg-purple-500/30"
    >
      {/* LAYER 0: Deep Mesh Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/40 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/40 rounded-full blur-[120px] animation-delay-4000" />
      </div>

      {/* LAYER 1: Interactive Parallax Grid */}
      <div 
        className="absolute inset-0 z-0 opacity-20 transition-transform duration-200 ease-out"
        style={{ 
          transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)`,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      {/* LAYER 2: Floating 3D Elements */}
      <div className="absolute inset-0 pointer-events-none">
         <div 
            className="absolute top-1/4 right-10 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg rotate-12 blur-sm opacity-20 animate-float" 
            style={{ transform: `translate(${mousePos.x * -40}px, ${mousePos.y * -40}px)` }}
         />
         <div 
            className="absolute bottom-20 left-20 w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-sm opacity-20 animate-float-delayed" 
            style={{ transform: `translate(${mousePos.x * 50}px, ${mousePos.y * 50}px)` }}
         />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12 flex flex-col items-center">
        {/* HEADER: Hyper-Glow Typography */}
        <header className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-xs font-bold tracking-widest text-white/70 uppercase">v2.0 Premium Edition</span>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white">
            LUDO <span className="bg-clip-text text-transparent bg-gradient-to-t from-gray-500 to-white">PRO</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto font-light leading-relaxed">
            The ultimate strategy board game with <span className="text-white font-medium italic">real-time physics</span> and <span className="text-white font-medium">master-class AI.</span>
          </p>
        </header>

        {/* GAME MODES: Floating Card System */}
        <section className="w-full max-w-6xl mb-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {gameModes.map((mode) => (
              <div
                key={mode.id}
                onClick={() => setGameMode(mode.id)}
                className={`group relative cursor-pointer rounded-3xl p-px transition-all duration-500 ${gameMode === mode.id ? 'scale-105' : 'hover:scale-[1.02]'}`}
              >
                {/* Animated Border Gradient */}
                <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${mode.color}`} />
                
                <div className={`relative h-full w-full rounded-[23px] p-8 transition-colors duration-500 ${gameMode === mode.id ? 'bg-black/80' : 'bg-white/[0.03] hover:bg-white/[0.07]'} backdrop-blur-2xl`}>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${mode.color} ${mode.glow} shadow-lg transition-transform group-hover:-translate-y-2`}>
                    {React.cloneElement(mode.icon, { className: "w-7 h-7 text-white" })}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{mode.name}</h3>
                  <p className="text-sm text-gray-500 leading-snug">{mode.desc}</p>
                  
                  {gameMode === mode.id && (
                    <div className="absolute top-6 right-6">
                      <div className="w-3 h-3 bg-white rounded-full animate-ping" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SELECTION PANEL: Glassmorphism */}
        <section className="w-full max-w-4xl bg-white/[0.02] border border-white/10 rounded-[40px] p-10 backdrop-blur-3xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-3xl -mr-32 -mt-32 rounded-full" />
          
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <Palette className="text-purple-400" /> Choose Aesthetic
              </h2>
              <p className="text-gray-500">Select {gameMode} players to enter the arena</p>
            </div>
            
            <div className="flex -space-x-4">
              {selectedColors.map((c, i) => (
                <div key={i} className={`w-12 h-12 rounded-full border-4 border-[#050505] bg-gradient-to-br ${colors.find(col => col.id === c)?.gradient} shadow-xl animate-scale-in`} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {colors.map((color) => {
              const active = selectedColors.includes(color.id);
              return (
                <button
                  key={color.id}
                  onClick={() => {
                    if (active) setSelectedColors(prev => prev.filter(x => x !== color.id));
                    else if (selectedColors.length < gameMode) setSelectedColors(prev => [...prev, color.id]);
                  }}
                  className={`relative h-48 rounded-[32px] overflow-hidden group transition-all duration-500 ${active ? 'ring-2 ring-white ring-offset-4 ring-offset-[#050505]' : 'opacity-40 hover:opacity-100'}`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${color.gradient}`} />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2">
                    <span className="text-white font-black text-2xl tracking-widest uppercase opacity-20 group-hover:opacity-100 transition-opacity">
                      {color.name}
                    </span>
                    {active && <div className="px-3 py-1 bg-white/20 rounded-full text-[10px] text-white font-bold backdrop-blur-md">P{selectedColors.indexOf(color.id) + 1}</div>}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* CTA: Final High-Glow Button */}
        <div className="mt-16 group">
          <button
            onClick={() => onStartGame(selectedColors, gameMode)}
            disabled={selectedColors.length !== gameMode}
            className="relative px-20 py-8 rounded-full transition-all duration-500 disabled:opacity-30 disabled:grayscale hover:scale-105"
          >
            {/* Pulsating Shadow */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur-2xl opacity-50 group-hover:opacity-100 animate-pulse" />
            
            <div className="relative flex items-center gap-4 bg-white text-black px-12 py-5 rounded-full font-black text-xl overflow-hidden">
               <span className="relative z-10">IGNITE ARENA</span>
               <ArrowRight className="relative z-10 group-hover:translate-x-2 transition-transform" />
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-20px) rotate(15deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(30px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 8s ease-in-out infinite; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animate-scale-in { animation: scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
        @keyframes scaleIn {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default HomePage;