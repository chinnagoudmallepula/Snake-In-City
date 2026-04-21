import React from 'react';
import { motion } from 'motion/react';
import { useMusic } from '../context/MusicContext';

export default function MusicPlayer() {
  const { playlist, currentTrackIndex, selectTrack } = useMusic();

  return (
    <div className="flex flex-col gap-2">
      {playlist.map((track, index) => {
        const isActive = index === currentTrackIndex;
        return (
          <motion.div
            key={track.id}
            onClick={() => selectTrack(index)}
            className={`
              cursor-pointer p-4 rounded-lg transition-all 
              ${isActive 
                ? 'glass neon-border opacity-100 scale-[1.02]' 
                : 'glass opacity-40 hover:opacity-100'
              }
            `}
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex justify-between items-start mb-1">
              <div className={`text-[10px] mono-font ${isActive ? 'text-neon' : 'text-white/40'}`}>
                {isActive ? 'NOW PLAYING' : `TRACK 0${track.id}`}
              </div>
              {isActive && (
                <div className="flex gap-1 h-3 items-end">
                   {[1,2,3].map(i => (
                     <motion.div 
                       key={i}
                       animate={{ height: [4, 12, 4] }}
                       transition={{ repeat: Infinity, duration: 0.5 + i/10 }}
                       className="w-0.5 bg-neon" 
                     />
                   ))}
                </div>
              )}
            </div>
            <div className="font-bold text-lg leading-tight truncate">{track.title}</div>
            <div className={`text-xs mono-font uppercase tracking-tighter ${isActive ? 'text-neon/60' : 'opacity-40'}`}>
              AI_GEN // {track.artist}
            </div>
          </motion.div>
        );
      })}
      
      {/* Decorative Buffer Bars */}
      <div className="mt-4 flex flex-col gap-2 opacity-10 pointer-events-none">
        <div className="h-1 bg-white w-full" />
        <div className="h-1 bg-white w-2/3" />
        <div className="h-1 bg-white w-1/2" />
      </div>
    </div>
  );
}
