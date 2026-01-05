import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
const TimerBanner = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 4,
    minutes: 23,
    seconds: 43
  });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let {
          hours,
          minutes,
          seconds
        } = prev;
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        return {
          hours,
          minutes,
          seconds
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="bg-accent text-accent-foreground py-3 px-4 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-accent/90 to-accent animate-pulse"></div>
      <div className="relative flex items-center justify-center gap-2 text-sm md:text-base font-semibold">
        <Clock className="w-4 h-4 animate-pulse" />
        <span>⚠️ HURRY! Only {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s left to claim!</span>
        <Clock className="w-4 h-4 animate-pulse" />
      </div>
    </div>
  );
};
export default TimerBanner;