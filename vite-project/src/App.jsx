import React, { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import HomePage from './components/HomePage';
import GameBoard from './components/GameBoard';
import Dice from './components/Dice';
import PlayerInfo from './components/PlayerInfo';
import { useGameLogic } from './hooks/useGameLogic';
import { Trophy, Home, Info, Cpu } from 'lucide-react';

function App() {
  const [showHome, setShowHome] = useState(true);
  const { gameState, showConfetti, initializePlayers, rollDice, moveCoinByIndex } = useGameLogic();

  // Prevent default right-click on game board
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    document.addEventListener('contextmenu', handleContextMenu);
    return () => document.removeEventListener('contextmenu', handleContextMenu);
  }, []);

  const handleStartGame = (selectedColors, gameMode) => {
    initializePlayers(selectedColors, gameMode);
    setShowHome(false);
  };

  const handleCoinClick = (playerColor, coinId) => {
    moveCoinByIndex(playerColor, coinId);
  };

  const handleRollDice = () => {
    rollDice();
  };

  const handleBackToHome = (e) => {
    e.preventDefault();
    setShowHome(true);
  };

  if (showHome) return <HomePage onStartGame={handleStartGame} />;

  const currentPlayer = gameState.players[gameState.currentTurn];
  const winner = gameState.winner ? gameState.players[gameState.winner] : null;

  return (
    <div 
      className="min-h-screen bg-[#0a0a0c] bg-[radial-gradient(circle_at_top_right,#1e1b4b,transparent),radial-gradient(circle_at_bottom_left,#431407,transparent)] p-4 lg:p-8 font-sans text-slate-200 overflow-x-hidden"
      onContextMenu={(e) => e.preventDefault()}
    >
      {showConfetti && <Confetti opacity={0.6} gravity={0.1} />}
      
      {/* HUD Header */}
      <div className="max-w-[1600px] mx-auto mb-8 flex items-center justify-between">
        <button
          onClick={handleBackToHome}
          className="group flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:bg-white/10 transition-all"
        >
          <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="font-medium tracking-wide">Exit to Nexus</span>
        </button>

        {winner && (
          <div className="flex items-center gap-4 px-10 py-4 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-2xl shadow-[0_0_40px_rgba(234,179,8,0.3)] animate-bounce">
            <Trophy className="w-8 h-8 text-white fill-current" />
            <h2 className="text-2xl font-black uppercase italic">{winner.name} Victorious</h2>
          </div>
        )}
      </div>

      <div className="max-w-[1600px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* Left Wing: Player Roster */}
        <div className="xl:col-span-3 space-y-4">
          <div className="flex items-center gap-2 mb-4 px-2">
            <Info className="w-4 h-4 text-blue-400" />
            <span className="text-xs uppercase tracking-[0.3em] font-bold opacity-50">Squadron Status</span>
          </div>
          {Object.values(gameState.players).map((player) => (
            <PlayerInfo
              key={player.color}
              player={player}
              isCurrentTurn={gameState.currentTurn === player.color}
              isWinner={gameState.winner === player.color}
            />
          ))}
        </div>

        {/* Center Wing: Battleground */}
        <div className="xl:col-span-6 flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-black rounded-[2rem] p-4 border border-white/5 shadow-2xl">
              <GameBoard
                gameState={gameState.players}
                onCoinClick={handleCoinClick}
                currentPlayer={gameState.currentTurn}
              />
            </div>
          </div>
        </div>

        {/* Right Wing: Command Deck */}
        <div className="xl:col-span-3 space-y-6">
          <div className="bg-white/5 backdrop-blur-2xl rounded-[2.5rem] p-8 border border-white/10 shadow-inner">
             <div className="text-center mb-8">
                <p className="text-[10px] uppercase tracking-[0.4em] mb-2 opacity-40 font-black">Transmission</p>
                <h3 className="text-xl font-bold flex items-center justify-center gap-3">
                  {currentPlayer?.isHuman ? 'COMMANDER READY' : 'AI CALCULATING...'}
                  {!currentPlayer?.isHuman && <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />}
                </h3>
             </div>

             <div className="flex flex-col items-center justify-center py-4">
                <Dice
                  value={gameState.diceValue}
                  onClick={handleRollDice}
                  disabled={!currentPlayer?.isHuman || gameState.winner || gameState.hasRolled}
                  isCurrentPlayer={currentPlayer?.isHuman}
                />
             </div>

             {gameState.diceValue === 6 && !gameState.winner && (
               <div className="mt-6 text-center animate-pulse">
                 <span className="px-4 py-1 rounded-full bg-yellow-500/10 text-yellow-500 text-xs font-bold border border-yellow-500/20">
                   + EXTRA TURN GRANTED
                 </span>
               </div>
             )}

             {gameState.hasRolled && !gameState.winner && !gameState.extraTurn && (
               <div className="mt-4 text-center text-xs opacity-50">
                 Click a glowing coin to move
               </div>
             )}
          </div>

          {/* Activity Log */}
          <div className="bg-black/40 backdrop-blur-md rounded-3xl p-6 border border-white/5">
            <h4 className="text-xs font-black uppercase tracking-widest text-white/40 mb-4">Tactical Log</h4>
            <div className="space-y-4 text-sm font-medium">
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="opacity-50">Current Phase</span>
                <span className="text-blue-400 capitalize">{gameState.currentTurn} Turn</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="opacity-50">Active Assets</span>
                <span>{gameState.gameMode} Units</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="opacity-50">Last Roll</span>
                <span className="text-2xl font-bold">{gameState.diceValue || '⚀'}</span>
              </div>
              {gameState.moveHistory && gameState.moveHistory.length > 0 && (
                <div className="flex justify-between py-2">
                  <span className="opacity-50">Last Move</span>
                  <span className="text-xs">
                    {gameState.moveHistory[gameState.moveHistory.length - 1].killed && '💀 Kill! '}
                    {gameState.diceValue}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;