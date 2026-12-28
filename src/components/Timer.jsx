import { useEffect, useState } from 'react';
import { TimerDisplay } from './TimerDisplay';
import { TimerControls } from './TimerControls';

const STEP_SECONDS = 5;

export function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning]);

  const handleToggle = () => {
    setIsRunning((prev) => !prev);
  };

  const handleBack = () => {
    setSeconds((s) => Math.max(0, s - STEP_SECONDS));
  };

  const handleForward = () => {
    setSeconds((s) => s + STEP_SECONDS);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <section className="block">
      <h2>Задача 4. Таймер</h2>
      <div className="timer-box">
        <TimerDisplay seconds={seconds} />
        <TimerControls
          isRunning={isRunning}
          onToggle={handleToggle}
          onBack={handleBack}
          onForward={handleForward}
          onReset={handleReset}
        />
      </div>
    </section>
  );
}
