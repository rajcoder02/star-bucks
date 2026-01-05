import { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';
const LiveActivityFeed = () => {
  const activities = [{
    name: 'Amanda',
    location: 'Texas',
    action: 'claimed her $100!',
    time: 'now'
  }, {
    name: 'Michael',
    location: 'California',
    action: 'completed survey',
    time: '1 min ago'
  }, {
    name: 'Jessica',
    location: 'Florida',
    action: 'claimed her $100!',
    time: '2 min ago'
  }, {
    name: 'David',
    location: 'New York',
    action: 'started offers',
    time: '3 min ago'
  }, {
    name: 'Sarah',
    location: 'Illinois',
    action: 'claimed her $100!',
    time: '4 min ago'
  }, {
    name: 'Chris',
    location: 'Georgia',
    action: 'completed verification',
    time: '5 min ago'
  }, {
    name: 'Emily',
    location: 'Ohio',
    action: 'claimed her $100!',
    time: '6 min ago'
  }, {
    name: 'Ryan',
    location: 'Michigan',
    action: 'finished deals',
    time: '7 min ago'
  }];
  const [currentActivity, setCurrentActivity] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentActivity(prev => (prev + 1) % activities.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [activities.length]);
  return (
    <div className="mt-8 bg-card/30 backdrop-blur-sm border border-border/50 rounded-xl p-4 md:p-6 max-w-md mx-auto">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span className="text-sm font-semibold text-muted-foreground">LIVE ACTIVITY</span>
      </div>
      
      <div className="space-y-3">
        {activities.slice(currentActivity, currentActivity + 3).map((activity, index) => (
          <div key={`${currentActivity}-${index}`} className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-border/30 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {activity.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {activity.name} from {activity.location}
                </p>
                <p className="text-xs text-accent font-semibold">{activity.action}</p>
              </div>
            </div>
            <span className="text-xs text-muted-foreground">{activity.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default LiveActivityFeed;