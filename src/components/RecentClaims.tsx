import { useState, useEffect } from 'react';
import { Users } from 'lucide-react';
const RecentClaims = () => {
  // Pool of USA names and locations
  const usaNames = [{
    name: 'Amanda',
    location: 'Texas',
    initial: 'A'
  }, {
    name: 'Sarah M.',
    location: 'Seattle, WA',
    initial: 'S'
  }, {
    name: 'Mike R.',
    location: 'New York, NY',
    initial: 'M'
  }, {
    name: 'Emma L.',
    location: 'Los Angeles, CA',
    initial: 'E'
  }, {
    name: 'James K.',
    location: 'Chicago, IL',
    initial: 'J'
  }, {
    name: 'Ashley D.',
    location: 'Miami, FL',
    initial: 'A'
  }, {
    name: 'Tyler B.',
    location: 'Austin, TX',
    initial: 'T'
  }, {
    name: 'Madison P.',
    location: 'Denver, CO',
    initial: 'M'
  }, {
    name: 'Ryan H.',
    location: 'Portland, OR',
    initial: 'R'
  }, {
    name: 'Olivia C.',
    location: 'Atlanta, GA',
    initial: 'O'
  }, {
    name: 'Brandon S.',
    location: 'Phoenix, AZ',
    initial: 'B'
  }, {
    name: 'Jessica W.',
    location: 'Boston, MA',
    initial: 'J'
  }, {
    name: 'Connor L.',
    location: 'Las Vegas, NV',
    initial: 'C'
  }, {
    name: 'Sophia T.',
    location: 'Nashville, TN',
    initial: 'S'
  }, {
    name: 'Dylan G.',
    location: 'Salt Lake City, UT',
    initial: 'D'
  }, {
    name: 'Hannah M.',
    location: 'Minneapolis, MN',
    initial: 'H'
  }, {
    name: 'Ethan J.',
    location: 'San Diego, CA',
    initial: 'E'
  }, {
    name: 'Chloe R.',
    location: 'Charlotte, NC',
    initial: 'C'
  }, {
    name: 'Mason F.',
    location: 'Orlando, FL',
    initial: 'M'
  }, {
    name: 'Ava N.',
    location: 'Pittsburgh, PA',
    initial: 'A'
  }, {
    name: 'Lucas V.',
    location: 'Richmond, VA',
    initial: 'L'
  }, {
    name: 'Grace K.',
    location: 'Detroit, MI',
    initial: 'G'
  }, {
    name: 'Noah W.',
    location: 'Memphis, TN',
    initial: 'N'
  }, {
    name: 'Zoe P.',
    location: 'Columbus, OH',
    initial: 'Z'
  }, {
    name: 'Alex T.',
    location: 'San Francisco, CA',
    initial: 'A'
  }];
  const getRandomTime = () => {
    const timeOptions = ['now', '1 min ago', '2 min ago', '3 min ago', 'just now', 'moments ago'];
    return timeOptions[Math.floor(Math.random() * timeOptions.length)];
  };
  const [currentClaim, setCurrentClaim] = useState(() => {
    const randomPerson = usaNames[Math.floor(Math.random() * usaNames.length)];
    return {
      ...randomPerson,
      amount: '$100',
      time: getRandomTime()
    };
  });
  useEffect(() => {
    const interval = setInterval(() => {
      const randomPerson = usaNames[Math.floor(Math.random() * usaNames.length)];
      setCurrentClaim({
        ...randomPerson,
        amount: '$100',
        time: getRandomTime()
      });
    }, 3000); // Update every 3 seconds for more dynamic feel

    return () => clearInterval(interval);
  }, []);
  return <div className="relative max-w-2xl mx-auto px-4 sm:px-0">
      {/* Starbucks-style header with coffee cup accent */}
      <div className="bg-card/95 backdrop-blur-sm rounded-3xl border-2 border-accent/30 shadow-2xl overflow-hidden">
        {/* Header with Starbucks green background */}
        <div className="bg-gradient-to-r from-accent via-accent to-primary px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="text-xl sm:text-2xl">☕</div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-accent-foreground">Live Reward Claims</h3>
                <p className="text-xs sm:text-sm text-accent-foreground/80">Real members earning rewards</p>
              </div>
            </div>
            <div className="flex items-center gap-1 sm:gap-2 bg-accent-foreground/20 rounded-full px-2 sm:px-3 py-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs font-bold text-accent-foreground">LIVE</span>
            </div>
          </div>
        </div>
        
        {/* Main claim display with enhanced animation */}
        <div className="p-4 sm:p-6 bg-gradient-to-br from-card to-card/80">
          <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-4 sm:p-5 border border-accent/20 shadow-lg transform transition-all duration-500 hover:scale-[1.02] animate-fade-in">
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Starbucks-style avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-accent-foreground font-bold text-lg sm:text-xl border-3 border-white shadow-lg">
                  {currentClaim.initial}
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              </div>
              
              {/* Claim details */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-1">
                  <span className="font-bold text-foreground text-base sm:text-lg">{currentClaim.name}</span>
                  <span className="text-muted-foreground text-sm sm:text-base">from</span>
                  <span className="font-semibold text-accent text-sm sm:text-base">{currentClaim.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-sm sm:text-base">just claimed</span>
                  <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent font-bold text-lg sm:text-xl">
                    {currentClaim.amount}
                  </span>
                  <span className="text-xl sm:text-2xl animate-bounce">🎉</span>
                </div>
              </div>
              
              {/* Time stamp */}
              <div className="text-center flex-shrink-0">
                <div className="text-green-600 font-bold text-xs sm:text-sm bg-green-100 dark:bg-green-900/30 rounded-lg px-2 sm:px-3 py-1">
                  {currentClaim.time}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Verified
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Enhanced stats grid with Starbucks styling */}
        <div className="px-4 sm:px-6 pb-4 sm:pb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-3">
            <div className="bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center border border-accent/30 hover:border-accent/50 transition-all duration-300 hover:shadow-lg">
              <div className="text-lg sm:text-2xl font-bold text-accent mb-1">2,847</div>
              <div className="text-xs text-muted-foreground font-medium">Total Claims</div>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center border border-primary/30 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
              <div className="text-lg sm:text-2xl font-bold text-primary mb-1">156</div>
              <div className="text-xs text-muted-foreground font-medium">Today</div>
            </div>
            <div className="bg-gradient-to-br from-green-500/20 to-green-500/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center border border-green-500/30 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg">
              <div className="text-base sm:text-xl font-bold text-green-600 mb-1">$284K</div>
              <div className="text-xs text-muted-foreground font-medium">Paid Out</div>
            </div>
            {/* <div className="bg-gradient-to-br from-orange-500/20 to-orange-500/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center border border-orange-500/30 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg">
              <div className="text-lg sm:text-2xl font-bold text-orange-600 mb-1">23</div>
              <div className="text-xs text-muted-foreground font-medium">Spots Left</div>
            </div> */}
          </div>
        </div>
      </div>
      
      {/* Floating coffee beans decoration */}
      <div className="absolute -top-2 -left-2 text-2xl animate-float">☕</div>
      <div className="absolute -top-1 -right-3 text-lg animate-float" style={{animationDelay: '0.5s'}}>✨</div>
      <div className="absolute -bottom-2 left-4 text-xl animate-float" style={{animationDelay: '1s'}}>💰</div>
    </div>;
};
export default RecentClaims;