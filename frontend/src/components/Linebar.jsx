import { useEffect, useRef } from 'react';
import { 
  AiOutlineTag, 
  AiOutlineSafety, 
  AiOutlineCustomerService,
  AiOutlineGift,
  AiOutlineStar,
  AiOutlineSecurityScan
} from 'react-icons/ai';
import { FaMoneyBillWave, FaUndoAlt, FaTruck } from 'react-icons/fa';

export default function Linebar() {
  const scrollRef = useRef(null);
  
  const features = [
    { 
      id: 1, 
      icon: <AiOutlineTag className="text-2xl" />, 
      title: "No Final Sale Items", 
      description: "Full refund available" 
    },
    { 
      id: 2, 
      icon: <FaMoneyBillWave className="text-2xl" />, 
      title: "100% Payment Secure", 
      description: "Encrypted transactions" 
    },
    { 
      id: 3, 
      icon: <AiOutlineCustomerService className="text-2xl" />, 
      title: "Online Support", 
      description: "24/7 customer service" 
    },
    { 
      id: 4, 
      icon: <FaUndoAlt className="text-2xl" />, 
      title: "No Restocking Fee", 
      description: "Free returns" 
    },
    { 
      id: 5, 
      icon: <FaTruck className="text-2xl" />, 
      title: "Free Shipping", 
      description: "On orders $50+" 
    },
    { 
      id: 6, 
      icon: <AiOutlineStar className="text-2xl" />, 
      title: "Loyalty Rewards", 
      description: "Earn points on purchases" 
    },
    { 
      id: 7, 
      icon: <AiOutlineSecurityScan className="text-2xl" />, 
      title: "Quality Guarantee", 
      description: "30-day warranty" 
    }
  ];

  // Duplicate features for seamless looping
  const duplicatedFeatures = [...features, ...features];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollSpeed = 0.5;
    let animationId;

    const autoScroll = () => {
      if (scrollContainer) {
        scrollAmount += scrollSpeed;
        
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0;
          scrollContainer.scrollLeft = 0;
        } else {
          scrollContainer.scrollLeft = scrollAmount;
        }
      }
      animationId = requestAnimationFrame(autoScroll);
    };

    animationId = requestAnimationFrame(autoScroll);

    const pauseScroll = () => {
      cancelAnimationFrame(animationId);
    };

    const resumeScroll = () => {
      animationId = requestAnimationFrame(autoScroll);
    };

    scrollContainer.addEventListener('mouseenter', pauseScroll);
    scrollContainer.addEventListener('mouseleave', resumeScroll);

    return () => {
      cancelAnimationFrame(animationId);
      if (scrollContainer) {
        scrollContainer.removeEventListener('mouseenter', pauseScroll);
        scrollContainer.removeEventListener('mouseleave', resumeScroll);
      }
    };
  }, []);

  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden py-3 shadow-lg">
      <div 
        ref={scrollRef}
        className="flex gap-8 whitespace-nowrap overflow-x-hidden cursor-pointer"
        style={{ 
          scrollBehavior: 'smooth',
          overflowX: 'scroll',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
      >
        {duplicatedFeatures.map((feature, index) => (
          <div 
            key={index}
            className="flex items-center gap-3 px-4 py-2 bg-white bg-opacity-10 rounded-full backdrop-blur-sm hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105"
          >
            <span className="text-white">{feature.icon}</span>
            <div className="flex flex-col">
              <span className="font-semibold text-sm md:text-base">{feature.title}</span>
              <span className="text-xs opacity-90 hidden md:block">{feature.description}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}