import { Award, Gift, Shield } from 'lucide-react';

const FeatureSection = () => {
  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Access to the finest coffee experiences, exclusive blends, and premium ingredients curated just for our members.'
    },
    {
      icon: Gift,
      title: 'Exclusive Rewards',
      description: 'Earn points on every purchase, get free drinks, food rewards, and special birthday treats throughout the year.'
    },
    {
      icon: Shield,
      title: 'Secure & Trusted',
      description: 'Your data is protected with bank-level security. Join thousands of satisfied members who trust our platform.'
    }
  ];

  return (
    <div className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose Our Program?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience premium benefits designed exclusively for Starbucks lovers like you
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 bg-card/60 backdrop-blur-sm rounded-lg border border-border/50">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureSection;