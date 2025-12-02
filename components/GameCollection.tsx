import React, { useState, useEffect, useRef } from 'react';

// === SUB-GAMES ===

// 1. NET SERPENT (Snake)
const NetSerpent: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const GRID_SIZE = 20;
  const SPEED = 100;
  const [snake, setSnake] = useState<{x: number, y: number}[]>([{x: 10, y: 10}]);
  const [food, setFood] = useState<{x: number, y: number}>({x: 15, y: 5});
  const [dir, setDir] = useState<{x: number, y: number}>({x: 0, y: -1});
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  // Consolidated direction change logic to prevent 180-degree turns
  const changeDirection = (newDir: {x: number, y: number}) => {
    setDir(prev => {
        // Prevent reversing direction directly
        if (newDir.x === 1 && prev.x === -1) return prev;
        if (newDir.x === -1 && prev.x === 1) return prev;
        if (newDir.y === 1 && prev.y === -1) return prev;
        if (newDir.y === -1 && prev.y === 1) return prev;
        return newDir;
    });
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') changeDirection({x: 0, y: -1});
      if (e.key === 'ArrowDown') changeDirection({x: 0, y: 1});
      if (e.key === 'ArrowLeft') changeDirection({x: -1, y: 0});
      if (e.key === 'ArrowRight') changeDirection({x: 1, y: 0});
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setSnake(prev => {
        const head = { ...prev[0] };
        head.x += dir.x;
        head.y += dir.y;

        // Collision Wall
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          setGameOver(true);
          return prev;
        }
        // Collision Self
        if (prev.some(s => s.x === head.x && s.y === head.y)) {
          setGameOver(true);
          return prev;
        }

        const newSnake = [head, ...prev];
        if (head.x === food.x && head.y === food.y) {
          setScore(s => s + 10);
          setFood({
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE)
          });
        } else {
          newSnake.pop();
        }
        return newSnake;
      });
    }, SPEED);
    return () => clearInterval(interval);
  }, [dir, food, gameOver]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full">
      <div className="flex justify-between w-full max-w-[300px] mb-4 text-wb-cyan font-mono text-xs uppercase tracking-widest">
        <span>Skor: {score}</span>
        <span>NET_SERPENT_V1</span>
      </div>
      
      {/* Game Board */}
      <div className="relative bg-black border border-wb-cyan/30 shadow-[0_0_15px_rgba(0,240,255,0.1)]" style={{ width: 300, height: 300 }}>
        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-10 backdrop-blur-sm">
            <h2 className="text-wb-red text-xl font-bold mb-2 tracking-widest">DIHENTIKAN</h2>
            <button onClick={onExit} className="border border-wb-red text-wb-red px-6 py-2 text-xs uppercase hover:bg-wb-red hover:text-black transition-colors">KELUAR</button>
          </div>
        )}
        {snake.map((s, i) => (
          <div key={i} className="absolute bg-wb-cyan" style={{
            left: s.x * 15, top: s.y * 15, width: 14, height: 14,
            opacity: 1 - (i / (snake.length + 5)) // Gradient tail
          }} />
        ))}
        <div className="absolute bg-wb-pink animate-pulse shadow-[0_0_10px_#FF0080]" style={{
            left: food.x * 15, top: food.y * 15, width: 14, height: 14, borderRadius: '2px'
        }} />
      </div>

      {/* PC Instructions */}
      <div className="hidden md:block mt-4 text-[10px] text-neutral-500">GUNAKAN TOMBOL PANAH UNTUK NAVIGASI</div>

      {/* Mobile Controls (D-Pad) */}
      <div className="md:hidden grid grid-cols-3 gap-2 mt-6">
         <div />
         <button 
            onPointerDown={(e) => { e.preventDefault(); changeDirection({x: 0, y: -1}); }}
            className="w-14 h-14 bg-neutral-900 border border-neutral-700 active:bg-wb-cyan/20 active:border-wb-cyan text-wb-cyan flex items-center justify-center text-xl rounded"
         >▲</button>
         <div />
         <button 
            onPointerDown={(e) => { e.preventDefault(); changeDirection({x: -1, y: 0}); }}
            className="w-14 h-14 bg-neutral-900 border border-neutral-700 active:bg-wb-cyan/20 active:border-wb-cyan text-wb-cyan flex items-center justify-center text-xl rounded"
         >◄</button>
         <button 
            onPointerDown={(e) => { e.preventDefault(); changeDirection({x: 0, y: 1}); }}
            className="w-14 h-14 bg-neutral-900 border border-neutral-700 active:bg-wb-cyan/20 active:border-wb-cyan text-wb-cyan flex items-center justify-center text-xl rounded"
         >▼</button>
         <button 
            onPointerDown={(e) => { e.preventDefault(); changeDirection({x: 1, y: 0}); }}
            className="w-14 h-14 bg-neutral-900 border border-neutral-700 active:bg-wb-cyan/20 active:border-wb-cyan text-wb-cyan flex items-center justify-center text-xl rounded"
         >►</button>
      </div>
    </div>
  );
};

// 2. CEREBRAL LOCK (Memory)
const CerebralLock: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerSeq, setPlayerSeq] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [flash, setFlash] = useState<number | null>(null);
  const [round, setRound] = useState(0);
  const [status, setStatus] = useState("TEKAN MULAI");

  const addToSequence = () => {
    const next = Math.floor(Math.random() * 9);
    setSequence(prev => [...prev, next]);
    setPlayerSeq([]);
    setRound(r => r + 1);
    setIsPlaying(true); // Machine turn
  };

  useEffect(() => {
    if (isPlaying && sequence.length > 0) {
      let i = 0;
      const interval = setInterval(() => {
        setFlash(sequence[i]);
        setTimeout(() => setFlash(null), 300);
        i++;
        if (i >= sequence.length) {
          clearInterval(interval);
          setIsPlaying(false); // Player turn
          setStatus("GILIRAN ANDA");
        }
      }, 600);
      return () => clearInterval(interval);
    }
  }, [sequence, isPlaying]);

  const handlePress = (idx: number) => {
    if (isPlaying) return;
    setFlash(idx);
    setTimeout(() => setFlash(null), 100);
    
    const newPlayerSeq = [...playerSeq, idx];
    setPlayerSeq(newPlayerSeq);

    // Check correctness
    if (newPlayerSeq[newPlayerSeq.length - 1] !== sequence[newPlayerSeq.length - 1]) {
      setStatus("GAGAL - URUTAN DIRESET");
      setSequence([]);
      setRound(0);
      setPlayerSeq([]);
      return;
    }

    if (newPlayerSeq.length === sequence.length) {
      setStatus("SUKSES - MENGUPLOAD BERIKUTNYA...");
      setTimeout(addToSequence, 1000);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full select-none">
      <h2 className="text-wb-purple text-xs uppercase tracking-widest mb-6 font-bold">Kunci Serebral // Lvl {round}</h2>
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[0,1,2,3,4,5,6,7,8].map(i => (
          <button
            key={i}
            onClick={() => handlePress(i)}
            className={`w-20 h-20 md:w-24 md:h-24 border border-neutral-800 transition-all duration-100 touch-manipulation
              ${flash === i ? 'bg-wb-purple shadow-[0_0_20px_#BD00FF] border-white' : 'bg-neutral-900 active:bg-neutral-800'}`}
          />
        ))}
      </div>
      <div className="text-xs font-mono text-neutral-400 mb-6 h-4 text-center">{status}</div>
      {sequence.length === 0 && (
         <button onClick={addToSequence} className="border border-wb-purple text-wb-purple px-8 py-3 text-xs uppercase hover:bg-wb-purple hover:text-black transition-colors mb-2">Inisialisasi</button>
      )}
      <button onClick={onExit} className="text-neutral-600 text-[10px] hover:text-white uppercase mt-4">Keluar Modul</button>
    </div>
  );
};

// 3. SYNAPSE SNAP (Reflex Clicker)
const SynapseSnap: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [target, setTarget] = useState<{top: number, left: number} | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (active && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setActive(false);
      setTarget(null);
    }
  }, [active, timeLeft]);

  const spawnTarget = () => {
    // Keeping inside 10-80% range to avoid edge clipping
    setTarget({
      top: Math.random() * 70 + 10,
      left: Math.random() * 70 + 10
    });
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(15);
    setActive(true);
    spawnTarget();
  };

  const handleClick = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault(); // Prevent double firing on touch devices
    setScore(s => s + 1);
    spawnTarget();
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full relative overflow-hidden bg-black touch-none">
      {!active && timeLeft === 15 && (
        <div className="text-center z-10">
          <h2 className="text-wb-green mb-4 text-xl font-bold uppercase">Tes Refleks</h2>
          <button onClick={startGame} className="border border-wb-green text-wb-green px-8 py-3 text-xs uppercase hover:bg-wb-green hover:text-black transition-colors">Mulai Sinkronisasi</button>
        </div>
      )}
      
      {!active && timeLeft === 0 && (
         <div className="text-center z-10">
           <h2 className="text-white mb-2 text-2xl font-bold">{score} OPS</h2>
           <p className="text-neutral-500 text-xs mb-6">PEMROSESAN SELESAI</p>
           <div className="flex gap-4 justify-center">
             <button onClick={startGame} className="border border-white text-white px-6 py-2 text-xs uppercase hover:bg-white hover:text-black transition-colors">Coba Lagi</button>
             <button onClick={onExit} className="text-neutral-500 text-xs hover:text-white uppercase px-2">Keluar</button>
           </div>
         </div>
      )}

      {active && (
        <>
          <div className="absolute top-4 left-4 text-wb-green font-mono text-xl border-b border-wb-green">{score}</div>
          <div className="absolute top-4 right-4 text-wb-red font-mono text-xl">{timeLeft}s</div>
          {target && (
            <button
              onMouseDown={handleClick}
              onTouchStart={handleClick}
              className="absolute w-16 h-16 bg-wb-green border-2 border-white rounded-full active:scale-95 transition-transform shadow-[0_0_15px_#00FF41]"
              style={{ top: `${target.top}%`, left: `${target.left}%` }}
            />
          )}
        </>
      )}
    </div>
  );
};

// 4. DATA DODGE (Fall)
const DataDodge: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [playerX, setPlayerX] = useState(50);
  const [drops, setDrops] = useState<{x: number, y: number, id: number}[]>([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const gameRef = useRef<HTMLDivElement>(null);

  // Mouse Move Handler
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
        if (!gameRef.current || gameOver) return;
        const rect = gameRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        setPlayerX(Math.max(0, Math.min(100, x)));
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [gameOver]);

  // Touch Move Handler (For Mobile)
  useEffect(() => {
      const node = gameRef.current;
      if (!node) return;

      const handleTouch = (e: TouchEvent) => {
          if (gameOver) return;
          // Important: prevent scrolling while playing
          if (e.cancelable) e.preventDefault();
          
          const rect = node.getBoundingClientRect();
          const touch = e.touches[0];
          const x = ((touch.clientX - rect.left) / rect.width) * 100;
          setPlayerX(Math.max(0, Math.min(100, x)));
      };

      // Passive: false is required to prevent scrolling
      node.addEventListener('touchmove', handleTouch, { passive: false });
      return () => node.removeEventListener('touchmove', handleTouch);
  }, [gameOver]);

  useEffect(() => {
    if (gameOver) return;
    const spawner = setInterval(() => {
      setDrops(prev => [...prev, { x: Math.random() * 90 + 5, y: -10, id: Date.now() }]);
    }, 500); // Spawn rate
    return () => clearInterval(spawner);
  }, [gameOver]);

  useEffect(() => {
    if (gameOver) return;
    const mover = setInterval(() => {
        setScore(s => s + 1);
        setDrops(prev => {
            return prev
                .map(d => ({ ...d, y: d.y + 1.5 })) // Fall speed
                .filter(d => {
                    // Collision
                    if (d.y > 90 && d.y < 95 && Math.abs(d.x - playerX) < 10) {
                        setGameOver(true);
                        return true;
                    }
                    return d.y < 100;
                });
        });
    }, 20);
    return () => clearInterval(mover);
  }, [playerX, gameOver]);

  return (
    <div ref={gameRef} className="relative w-full h-[400px] border border-neutral-800 bg-neutral-900/50 overflow-hidden cursor-none touch-none">
        {gameOver ? (
             <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black/90 backdrop-blur-sm">
                <h2 className="text-wb-red text-2xl font-bold mb-2 tracking-widest">KORUPSI DATA</h2>
                <p className="text-neutral-400 font-mono mb-6">SKOR: {score}</p>
                <div className="flex gap-4">
                    <button onClick={() => {setDrops([]); setScore(0); setGameOver(false);}} className="border border-white px-6 py-2 text-xs uppercase hover:bg-white hover:text-black transition-colors">REBOOT</button>
                    <button onClick={onExit} className="text-neutral-500 text-xs hover:text-white uppercase px-2">KELUAR</button>
                </div>
             </div>
        ) : (
            <>
                <div className="absolute top-2 right-2 text-xs font-mono text-neutral-500">{score} BYTES</div>
                {/* Player */}
                <div className="absolute bottom-2 w-10 h-3 bg-wb-cyan shadow-[0_0_15px_#00F0FF] -translate-x-1/2" style={{ left: `${playerX}%` }}>
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white"></div>
                </div>
                {/* Drops */}
                {drops.map(d => (
                    <div key={d.id} className="absolute text-[10px] text-wb-red font-bold animate-pulse" style={{ top: `${d.y}%`, left: `${d.x}%` }}>
                        101
                    </div>
                ))}
                
                {/* Mobile Hint */}
                <div className="md:hidden absolute top-2 left-2 text-[8px] text-neutral-600 uppercase">
                    Geser untuk bergerak
                </div>
            </>
        )}
    </div>
  );
};


// === MAIN COMPONENT ===

interface GameCollectionProps {
  onBack: () => void;
}

const GameCollection: React.FC<GameCollectionProps> = ({ onBack }) => {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const GAMES = [
    { 
      id: 'snake', 
      name: 'Net Serpent', 
      desc: 'Logika Navigasi', 
      color: 'text-wb-cyan', 
      border: 'border-wb-cyan', 
      icon: '🐍'
    },
    { 
      id: 'memory', 
      name: 'Cerebral Lock', 
      desc: 'Buffer Pola', 
      color: 'text-wb-purple', 
      border: 'border-wb-purple', 
      icon: '🧠'
    },
    { 
      id: 'clicker', 
      name: 'Synapse Snap', 
      desc: 'Sinkronisasi Refleks', 
      color: 'text-wb-green', 
      border: 'border-wb-green', 
      icon: '⚡'
    },
    { 
      id: 'dodge', 
      name: 'Data Dodge', 
      desc: 'Protokol Penghindaran', 
      color: 'text-wb-red', 
      border: 'border-wb-red', 
      icon: '☄️'
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-mono flex flex-col items-center p-4 md:p-6 overflow-y-auto">
       
       {/* Header */}
       <div className="w-full flex justify-between items-center max-w-5xl border-b border-neutral-800 pb-6 mb-8 pt-4">
        <button onClick={activeGame ? () => setActiveGame(null) : onBack} className="text-neutral-500 hover:text-white text-xs uppercase tracking-widest flex items-center gap-2 transition-colors">
          <span>&lt;</span> {activeGame ? 'Kembali ke Arcade' : 'Kembali ke Basis'}
        </button>
        <div className="text-xs uppercase tracking-[0.3em] font-bold text-wb-purple truncate ml-4">
          NEURAL ARCADE // {activeGame ? activeGame.toUpperCase() : 'PILIH MODUL'}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="w-full max-w-5xl flex-grow flex flex-col items-center justify-center">
        
        {/* Game Menu */}
        {!activeGame && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full">
                {GAMES.map(game => (
                    <button 
                        key={game.id}
                        onClick={() => setActiveGame(game.id)}
                        className={`group relative p-6 md:p-8 border ${game.border} bg-neutral-950 hover:bg-neutral-900 transition-all duration-300 text-left overflow-hidden min-h-[140px] md:min-h-[160px] flex flex-col justify-between hover:-translate-y-1 shadow-lg`}
                    >
                         {/* Colored Background Tint on Hover */}
                        <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-current ${game.color}`}></div>
                        
                        {/* Icon */}
                        <div className={`absolute top-0 right-0 p-4 opacity-50 text-5xl group-hover:scale-110 group-hover:opacity-100 transition-all duration-500 filter drop-shadow-md`}>
                            <span className={game.color}>{game.icon}</span>
                        </div>
                        
                        <div className="relative z-10">
                            <h3 className={`text-xl md:text-2xl font-black uppercase mb-2 ${game.color} drop-shadow-[0_0_5px_rgba(0,0,0,0.8)]`}>{game.name}</h3>
                            <div className="flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${game.color.replace('text-', 'bg-')} animate-pulse shadow-[0_0_8px_currentColor]`}></span>
                                <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold group-hover:text-white transition-colors">{game.desc}</p>
                            </div>
                        </div>
                        
                        {/* Progress Bar Animation */}
                        <div className={`w-full h-1 mt-6 bg-neutral-900 overflow-hidden`}>
                            <div className={`h-full w-full ${game.color.replace('text-', 'bg-')} translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out`}></div>
                        </div>
                    </button>
                ))}
            </div>
        )}

        {/* Active Game Containers */}
        {activeGame === 'snake' && <NetSerpent onExit={() => setActiveGame(null)} />}
        {activeGame === 'memory' && <CerebralLock onExit={() => setActiveGame(null)} />}
        {activeGame === 'clicker' && <SynapseSnap onExit={() => setActiveGame(null)} />}
        {activeGame === 'dodge' && <DataDodge onExit={() => setActiveGame(null)} />}

      </div>
    </div>
  );
};

export default GameCollection;