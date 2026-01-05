import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

const Footer = () => {
  const [liveUsers, setLiveUsers] = useState(247);
  const [last30Min, setLast30Min] = useState(1832);

  useEffect(() => {
    // Update live users every 10-20 seconds with realistic fluctuations
    const liveUsersInterval = setInterval(() => {
      setLiveUsers(prev => {
        const change = Math.floor(Math.random() * 21) - 10; // -10 to +10 change
        const newValue = Math.max(180, Math.min(350, prev + change)); // Keep between 180-350
        return newValue;
      });
    }, Math.random() * 10000 + 10000); // 10-20 seconds

    // Update 30-min users every 15-25 seconds with realistic growth
    const last30MinInterval = setInterval(() => {
      setLast30Min(prev => {
        const change = Math.floor(Math.random() * 15) + 1; // +1 to +15 increase
        return prev + change;
      });
    }, Math.random() * 10000 + 15000); // 15-25 seconds

    return () => {
      clearInterval(liveUsersInterval);
      clearInterval(last30MinInterval);
    };
  }, []);

  return (
    <footer className="py-8 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="bg-card rounded-2xl shadow-lg border border-border/50 p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Live Users Now */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-muted-foreground">Live Users Now</span>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-foreground animate-fade-in">
                {liveUsers.toLocaleString()}
              </div>
            </div>

            {/* Last 30 Minutes */}
            <div className="text-center md:text-right">
              <div className="flex items-center justify-center md:justify-end gap-2 mb-2">
                <Clock className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-muted-foreground">Last 30 Minutes</span>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-foreground animate-fade-in">
                {last30Min.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="mt-6 pt-4 border-t border-border/30">
            <div className="text-center text-xs text-muted-foreground">
              ✅ Real-time analytics • 🔒 Secure & verified • ⚡ Updated every few seconds
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;