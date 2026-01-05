import { useState, useEffect } from 'react';
import { Gift } from 'lucide-react';

const ClaimingPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentClaim, setCurrentClaim] = useState({ name: '', location: '', amount: '$100' });

  const claims = [
    { name: 'Sarah M.', location: 'Texas', amount: '$100' },
    { name: 'Jessica L.', location: 'California', amount: '$100' },
    { name: 'Emily R.', location: 'Florida', amount: '$100' },
    { name: 'Ashley K.', location: 'New York', amount: '$100' },
    { name: 'Amanda P.', location: 'Illinois', amount: '$100' },
    { name: 'Nicole T.', location: 'Georgia', amount: '$100' },
    { name: 'Rachel S.', location: 'Arizona', amount: '$100' },
    { name: 'Michelle B.', location: 'Michigan', amount: '$100' },
    { name: 'Stephanie W.', location: 'Ohio', amount: '$100' },
    { name: 'Jennifer C.', location: 'Pennsylvania', amount: '$100' },
    { name: 'Lauren H.', location: 'Virginia', amount: '$100' },
    { name: 'Brittany D.', location: 'Colorado', amount: '$100' },
    { name: 'Samantha F.', location: 'Oregon', amount: '$100' },
    { name: 'Christina G.', location: 'Washington', amount: '$100' },
    { name: 'Megan J.', location: 'Nevada', amount: '$100' }
  ];

  useEffect(() => {
    const showNotification = () => {
      // Get random claim
      const randomClaim = claims[Math.floor(Math.random() * claims.length)];
      setCurrentClaim(randomClaim);
      
      // Show notification
      setIsVisible(true);
      
      // Hide after 4 seconds
      setTimeout(() => {
        setIsVisible(false);
      }, 4000);
    };

    // Show first notification after 2 seconds
    const initialTimeout = setTimeout(() => {
      showNotification();
    }, 2000);

    // Then show every 5 seconds
    const interval = setInterval(() => {
      showNotification();
    }, 5000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 transform transition-all duration-300 ease-in-out ${
        isVisible 
          ? 'translate-x-0 opacity-100' 
          : 'translate-x-full opacity-0'
      }`}
    >
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 max-w-xs">
        <div className="flex items-center gap-3">
          <div className="bg-green-100 rounded-full p-2 flex-shrink-0">
            <Gift className="w-4 h-4 text-green-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 leading-tight">
              {currentClaim.name} from {currentClaim.location}
            </p>
            <p className="text-sm text-gray-600">
              just claimed {currentClaim.amount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClaimingPopup;