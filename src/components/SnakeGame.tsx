import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Play } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

interface SnakeGameProps {
  onScoreChange?: (score: number) => void;
  hideHeader?: boolean;
}

export default function SnakeGame({ onScoreChange, hideHeader }: SnakeGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    onScoreChange?.(score);
  }, [score, onScoreChange]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
    }
  }, [score, highScore]);

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    setFood(newFood);
  }, []);

  const moveSnake = useCallback(() => {
    if (gameOver || !gameStarted) return;

    let isGameOver = false;
    let didEat = false;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check self-collision
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        isGameOver = true;
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        didEat = true;
      } else {
        newSnake.pop();
      }

      return newSnake;
    });

    if (isGameOver) {
      setGameOver(true);
      return;
    }

    if (didEat) {
      setScore((s) => s + 10);
      generateFood();
    }
  }, [direction, food, gameOver, gameStarted, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, 150);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (subtle)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo((canvas.width / GRID_SIZE) * i, 0);
      ctx.lineTo((canvas.width / GRID_SIZE) * i, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, (canvas.height / GRID_SIZE) * i);
      ctx.lineTo(canvas.width, (canvas.height / GRID_SIZE) * i);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment) => {
      ctx.fillStyle = '#00FF9C';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#00FF9C';
      
      const padding = 1;
      ctx.fillRect(
        segment.x * (canvas.width / GRID_SIZE) + padding,
        segment.y * (canvas.height / GRID_SIZE) + padding,
        canvas.width / GRID_SIZE - padding * 2,
        canvas.height / GRID_SIZE - padding * 2
      );
      ctx.shadowBlur = 0;
    });

    // Draw food
    ctx.fillStyle = '#FF007A';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#FF007A';
    ctx.beginPath();
    ctx.arc(
      (food.x + 0.5) * (canvas.width / GRID_SIZE),
      (food.y + 0.5) * (canvas.height / GRID_SIZE),
      (canvas.width / GRID_SIZE) / 2 - 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [snake, food]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setGameStarted(true);
    onScoreChange?.(0);
  };

  return (
    <div className="relative group p-1 bg-[#1a1a1a] shadow-2xl overflow-hidden border-2 border-[#1a1a1a]">
      {!hideHeader && (
        <div className="flex justify-between items-center mb-4 px-2">
          <div className="flex flex-col">
            <span className="text-[10px] mono-font tracking-widest text-[#00FF9C] uppercase">Score</span>
            <span className="text-2xl font-bold mono-font text-white">
              {score.toString().padStart(4, '0')}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] mono-font tracking-widest text-[#FF007A] uppercase">Best</span>
            <span className="text-2xl font-bold mono-font text-white leading-none">
              {highScore.toString().padStart(4, '0')}
            </span>
          </div>
        </div>
      )}

      <div className="relative aspect-square w-full max-w-[480px] mx-auto overflow-hidden bg-[#0a0a0a]">
        <canvas
          ref={canvasRef}
          width={480}
          height={480}
          className="w-full h-full block"
        />

        <AnimatePresence>
          {!gameStarted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm p-8"
            >
              <h2 className="text-6xl display-font text-[#00FF9C] mb-8 leading-none tracking-tighter text-center">NEON<br/>SLITHER</h2>
              <button
                onClick={() => setGameStarted(true)}
                className="group relative px-10 py-5 bg-[#00FF9C] text-black font-black display-font rounded-sm transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,255,156,0.4)]"
              >
                START_INTERFACE
              </button>
              <p className="mt-8 text-white/30 text-[10px] mono-font uppercase tracking-[0.4em]">Use Arrows to Sync</p>
            </motion.div>
          )}

          {gameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-red-500/10 backdrop-blur-md border-2 border-red-500/20"
            >
              <h2 className="text-7xl display-font text-[#FF007A] mb-2 leading-none tracking-tighter">FATAL_ERROR</h2>
              <p className="text-white mono-font mb-8 text-sm uppercase opacity-60 tracking-wider">Session_Score: {score}</p>
              <button
                onClick={resetGame}
                className="px-8 py-4 bg-white text-black font-black display-font rounded-sm transition-all hover:bg-[#00FF9C] hover:scale-105"
              >
                REBOOT_GAME
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
