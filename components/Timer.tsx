import React, { useState, useEffect, useRef } from 'react';

export const Timer: React.FC = () => {
  const [minutes, setMinutes] = useState(15);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const initialTime = useRef(minutes * 60 + seconds);

  useEffect(() => {
    let interval: number | undefined;

    if (isActive && (minutes > 0 || seconds > 0)) {
      interval = window.setInterval(() => {
        if (seconds === 0) {
          if (minutes > 0) {
            setMinutes(m => m - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(s => s - 1);
        }
      }, 1000);
    } else if (minutes === 0 && seconds === 0 && isActive) {
      setIsActive(false);
      // Optional: Play a sound
    }

    return () => clearInterval(interval);
  }, [isActive, seconds, minutes]);
  
  const handleSetTime = (mins: number) => {
    setIsActive(false);
    setMinutes(mins);
    setSeconds(0);
    initialTime.current = mins * 60;
    setIsEditing(false);
  };
  
  const resetTimer = () => {
    setIsActive(false);
    setMinutes(Math.floor(initialTime.current / 60));
    setSeconds(initialTime.current % 60);
  }

  const formatTime = (time: number) => time.toString().padStart(2, '0');

  const progress = ((minutes * 60 + seconds) / initialTime.current) * 100;

  return (
    <div className="relative flex items-center gap-2 text-slate-700">
      <div className="flex items-center gap-1 font-mono text-lg font-semibold bg-slate-100 px-3 py-1.5 rounded-md">
        <span>{formatTime(minutes)}</span>
        <span>:</span>
        <span>{formatTime(seconds)}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <button 
            onClick={() => setIsActive(!isActive)}
            className={`px-3 py-1.5 text-sm font-semibold rounded-md transition-colors ${isActive ? 'bg-amber-500 text-white hover:bg-amber-600' : 'bg-green-500 text-white hover:bg-green-600'}`}
        >
            {isActive ? 'Pausa' : 'Starta'}
        </button>
        <button onClick={resetTimer} className="px-3 py-1.5 text-sm font-semibold bg-slate-200 text-slate-700 rounded-md hover:bg-slate-300 transition-colors">
            Återställ
        </button>
        <div className="relative">
            <button onClick={() => setIsEditing(!isEditing)} className="p-1.5 text-sm font-semibold bg-slate-200 text-slate-700 rounded-md hover:bg-slate-300 transition-colors">
                ⚙️
            </button>
            {isEditing && (
                <div className="absolute top-full right-0 mt-2 bg-white shadow-lg rounded-md p-2 z-20 w-32 border">
                    <p className="text-xs font-semibold mb-1 text-slate-500">Ställ in tid:</p>
                    <button onClick={() => handleSetTime(5)} className="w-full text-left text-sm p-1 hover:bg-slate-100 rounded">5 min</button>
                    <button onClick={() => handleSetTime(15)} className="w-full text-left text-sm p-1 hover:bg-slate-100 rounded">15 min</button>
                    <button onClick={() => handleSetTime(30)} className="w-full text-left text-sm p-1 hover:bg-slate-100 rounded">30 min</button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};
