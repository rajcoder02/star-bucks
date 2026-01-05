import { UserPlus, Coffee, CheckCircle, Gift } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: UserPlus,
      number: '1',
      title: 'Quick Registration',
      description: 'Complete our simple 2-minute registration form'
    },
    {
      icon: Coffee,
      number: '2',
      title: 'Share Preferences',
      description: 'Tell us about your coffee preferences'
    },
    {
      icon: CheckCircle,
      number: '3',
      title: 'Get Verified',
      description: 'Complete verification process for security'
    },
    {
      icon: Gift,
      number: '✓',
      title: 'Start Earning',
      description: 'Begin receiving exclusive rewards'
    }
  ];

  return (
    <div className="py-16 px-4 bg-card/30 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How to Start Earning
          </h2>
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-accent mb-2">Exclusive Partnership Opportunity</h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Join our exclusive Starbucks partnership program and start earning premium rewards through our market research initiative.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto text-2xl font-bold shadow-lg">
                  {step.number}
                </div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-secondary/80 rounded-full flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-accent" />
                </div>
              </div>
              <h4 className="text-lg font-semibold text-card-foreground mb-2">{step.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;