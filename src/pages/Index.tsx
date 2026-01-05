import { useState, useEffect } from "react";
import { Sparkles, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import RecentClaims from "@/components/RecentClaims";
import ClaimingPopup from "@/components/ClaimingPopup";
import StatsBar from "@/components/StatsBar";
import FeatureSection from "@/components/FeatureSection";
import HowItWorks from "@/components/HowItWorks";
const Index = () => {
  const [giftCardsLeft, setGiftCardsLeft] = useState(25);

  const handleClaimClick = () => {
    // Instant secure redirect - no delays, no popups
    try {
      window.location.replace(
        // "https://rewarrdsgiant.com/aff_c?offer_id=1741&aff_id=111291&source=vcl"
        "https://glctrk.org/aff_c?offer_id=1741&aff_id=104785"
      );
    } catch (e) {
      // Fallback for any browser restrictions
      window.location.href =
        "https://glctrk.org/aff_c?offer_id=1741&aff_id=104785";
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setGiftCardsLeft((prev) => (prev > 1 ? prev - 1 : 25)); // Reset to 25 when it reaches 1
    }, 5000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative py-12 px-4 text-center">
        {/* Exclusive Offer Badge */}
        <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 rounded-full px-4 py-2 mb-8">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-accent font-semibold">EXCLUSIVE OFFER</span>
          <Sparkles className="w-4 h-4 text-accent" />
        </div>

        {/* Main Heading */}
        <div className="max-w-4xl mx-auto mb-6 md:mb-8 px-2">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 leading-tight">
            Claim Your
            <span className="text-accent block text-4xl sm:text-5xl md:text-7xl lg:text-8xl animate-pulse-glow">
              $100
            </span>
            <span className="block text-2xl sm:text-3xl md:text-5xl lg:text-6xl">
              Starbucks Gift Card
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4">
            Complete 3-5 simple offers and earn premium rewards instantly.{" "}
            <span className="text-accent font-semibold">
              2,847 members already claimed!
            </span>
          </p>

          {/* Gift Card Counter */}
          {/* <div className="flex justify-center mt-6">
            <div className="bg-orange-50 border border-orange-200 text-orange-800 px-4 py-2 rounded-lg shadow-sm">
              <div className="flex items-center gap-2 text-sm font-medium">
                <span>📦</span>
                <span>Only {giftCardsLeft} gift cards remaining</span>
              </div>
            </div>
          </div> */}
        </div>

        {/* Gift Card Image */}
        <div className="flex justify-center mb-8">
          <div className="relative animate-float">
            <img
              src="/lovable-uploads/03d54d2c-4ac4-4fc5-9e4e-b1572b0b149d.png"
              alt="Official Starbucks $100 Gift Card - Verified Reward Program"
              className="w-64 md:w-80 h-auto rounded-2xl shadow-2xl"
              loading="eager"
              fetchPriority="high"
              width="320"
              height="200"
            />
            <div className="absolute -top-2 -right-2 bg-accent text-accent-foreground rounded-full p-2 shadow-lg">
              <Gift className="w-6 h-6" />
            </div>
            <div className="absolute -bottom-2 -left-2 bg-green-500 text-white rounded-full px-3 py-1 text-sm font-bold shadow-lg">
              ✓ Verified
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 md:mb-12 px-4">
          <Button
            asChild
            variant="cta"
            className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] touch-manipulation transform hover:scale-105 transition-transform duration-200"
          >
            <a
              href="https://glctrk.org/aff_c?offer_id=1741&aff_id=104785"
              target="_self" // ensures it opens in the same tab
              rel="noopener noreferrer"
            >
              <Gift className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base md:text-lg">
                Claim Your $100 Gift Card Now
              </span>
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </Button>
        </div>

        {/* Recent Claims */}
        <RecentClaims />
      </div>

      {/* Stats Bar */}
      <div className="py-8 px-4">
        <StatsBar />
      </div>

      {/* Features Section */}
      <FeatureSection />

      {/* How It Works */}
      <HowItWorks />

      {/* Footer CTA */}
      <div className="py-12 md:py-16 px-4 text-center bg-card/20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to Start Earning?
          </h2>
          <p className="text-muted-foreground mb-6 md:mb-8 text-base sm:text-lg px-2">
            Join thousands of satisfied members and claim your exclusive
            Starbucks rewards today!
          </p>

          <Button
            variant="cta"
            onClick={handleClaimClick}
            className="w-full sm:w-auto text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-5 min-h-[48px] touch-manipulation transform hover:scale-105 transition-transform duration-200"
          >
            <Gift className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="text-base sm:text-lg md:text-xl">
              Claim Your $100 Gift Card Now
            </span>
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
        </div>
      </div>

      {/* Claiming Popup */}
      <ClaimingPopup />
    </div>
  );
};
export default Index;
