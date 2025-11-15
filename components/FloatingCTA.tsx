import React, { useState, useEffect } from 'react';

const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    // Show button if user has scrolled down more than 80% of the viewport height
    if (window.scrollY > window.innerHeight * 0.8) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <a
      href="#form-container"
      className={`fixed bottom-5 right-5 z-50 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg shadow-2xl transition-all duration-300 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
    >
      Get a Free Case Review
    </a>
  );
};

export default FloatingCTA;
