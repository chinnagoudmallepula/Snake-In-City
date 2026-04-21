/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';
import { MusicProvider, useMusic } from './context/MusicContext';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';

function AppContent() {
  const [score, setScore] = useState(0);
  const { currentTrack, isPlaying, togglePlay, nextTrack, prevTrack, progress } = useMusic();

  return (
    <div className="flex flex-col h-screen p-6 bg-[#050505] text-[#E0E0E0] select-none">
      <header className="flex justify-between items-end mb-8 relative z-10 shrink-0">
        <div className="flex flex-col">
          <div className="text-[10px] mono-font tracking-[0.4em] opacity-50 mb-1">
            PROJECT_NEON_GROOVE // V1.2.0
          </div>
          <h1 className="text-7xl display-font leading-none tracking-tighter neon-text">
            NEON RHYTHM
          </h1>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-[10px] mono-font tracking-[0.4em] opacity-50 mb-1">
            CURRENT_SCORE
          </div>
          <div className="text-5xl display-font text-white">
            {score.toLocaleString('en-US', { minimumIntegerDigits: 4 }).replace(',', '.')}
          </div>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-12 gap-8 items-start overflow-hidden relative z-10">
        {/* Left Sidebar: Audio Pipeline */}
        <section className="col-span-3 h-full flex flex-col gap-4 overflow-y-auto pr-2">
          <div className="text-[10px] mono-font tracking-[0.2em] opacity-40 uppercase">
            Audio Pipeline
          </div>
          <MusicPlayer />
        </section>

        {/* Center: Snake Game */}
        <section className="col-span-6 flex justify-center items-center h-full">
          <div className="relative">
            <SnakeGame onScoreChange={setScore} hideHeader />
            <div className="absolute -bottom-4 -left-4 glass px-4 py-2 text-[10px] mono-font text-neon uppercase">
              Status: Game_Active
            </div>
            <div className="absolute -top-4 -right-4 glass px-4 py-2 text-[10px] mono-font text-pink uppercase font-bold">
              FPS: 60.0
            </div>
          </div>
        </section>

        {/* Right Sidebar: Game Stats & Instructions */}
        <section className="col-span-3 flex flex-col gap-6 h-full">
          <div className="flex flex-col gap-2">
            <div className="text-[10px] mono-font tracking-[0.2em] opacity-40 uppercase">
              Game Stats
            </div>
            <div className="glass p-4 rounded-lg flex justify-between items-center transition-all hover:bg-white/5">
              <span className="text-xs opacity-60 uppercase mono-font">Multiplier</span>
              <span className="font-bold text-xl neon-text display-font">x4.2</span>
            </div>
            <div className="glass p-4 rounded-lg flex justify-between items-center transition-all hover:bg-white/5">
              <span className="text-xs opacity-60 uppercase mono-font">Entity Count</span>
              <span className="font-bold text-xl text-white display-font">12 Blocks</span>
            </div>
          </div>

          <div className="mt-auto glass p-5 rounded-xl border-l-2 border-neon">
            <div className="text-[10px] mono-font tracking-[0.2em] opacity-40 uppercase mb-3">
              Instructions
            </div>
            <div className="text-[11px] leading-relaxed opacity-60 mono-font">
              USE [ARROW KEYS] TO NAVIGATE THE NEON SNAKE. COLLECT DATA NODES TO INCREASE FREQUENCY. 
              SYNC YOUR MOVES WITH THE BEAT FOR BONUS MULTIPLIERS. AVOID COLLIDING WITH YOUR OWN TAIL.
            </div>
          </div>
        </section>
      </main>

      {/* Footer Player Controls */}
      <footer className="mt-8 flex items-center justify-between glass p-6 rounded-2xl shrink-0">
        <div className="flex items-center gap-6 w-1/4">
          <div className="w-12 h-12 bg-[#1a1a1a] neon-border flex items-center justify-center shrink-0">
            <div className={`w-2 h-2 bg-[#00FF9C] ${isPlaying ? 'animate-pulse' : ''}`}></div>
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold truncate">{currentTrack.title}</div>
            <div className="text-[10px] opacity-50 mono-font uppercase truncate">{currentTrack.artist}</div>
          </div>
        </div>

        <div className="flex items-center gap-8 justify-center flex-1">
          <button 
            onClick={prevTrack}
            className="opacity-50 hover:opacity-100 mono-font text-xs tracking-widest transition-opacity"
          >
            PREV
          </button>
          <button 
            onClick={togglePlay}
            className="w-14 h-14 rounded-full border-2 border-[#00FF9C] flex items-center justify-center text-[#00FF9C] hover:bg-[#00FF9C] hover:text-black transition-all group shadow-[0_0_15px_rgba(0,255,156,0.2)]"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current ml-1" />
            )}
          </button>
          <button 
            onClick={nextTrack}
            className="opacity-50 hover:opacity-100 mono-font text-xs tracking-widest transition-opacity"
          >
            NEXT
          </button>
        </div>

        <div className="flex items-center gap-4 justify-end w-1/4">
          <div className="h-[2px] bg-[#1a1a1a] flex-1 relative min-w-[100px]">
             <motion.div 
               className="absolute left-0 top-0 h-full bg-[#00FF9C] shadow-[0_0_10px_#00FF9C]" 
               animate={{ width: `${progress}%` }}
               transition={{ duration: 0.1 }}
             />
          </div>
          <div className="text-[10px] mono-font opacity-60 uppercase whitespace-nowrap">
            {Math.floor(progress)}%
          </div>
        </div>
      </footer>

      {/* Immersive Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-full bg-[radial-gradient(circle_at_center,rgba(0,255,156,0.03)_0%,transparent_70%)] opacity-50" />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MusicProvider>
      <AppContent />
    </MusicProvider>
  );
}

