import { TrendingUp, Shield, Users } from 'lucide-react';

const StatsBar = () => {
  return (
    <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 border border-border/50">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5 text-accent" />
          <span className="text-sm font-medium text-muted-foreground">Rewards Claimed</span>
        </div>
        <div className="text-2xl font-bold text-card-foreground">847,623</div>
        <div className="text-xs text-muted-foreground">/ 1,000,000</div>
      </div>
      
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Shield className="w-5 h-5 text-accent" />
          <span className="text-sm font-medium text-muted-foreground">Trustpilot verified</span>
        </div>
        <div className="text-xl font-bold text-accent">100% Secure</div>
      </div>
      
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Users className="w-5 h-5 text-accent" />
          <span className="text-sm font-medium text-muted-foreground">Active Members</span>
        </div>
        <div className="text-xl font-bold text-card-foreground">12,847+</div>
      </div>
    </div>
  );
};

export default StatsBar;