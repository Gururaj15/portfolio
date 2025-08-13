import { useEffect } from 'react';
import { initializeLoader } from '@/hooks/useGSAP';

const Preloader = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      initializeLoader();
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="preloader">
      <div className="text-center">
        <h1 className="preloader-text text-6xl font-bold neon-text tracking-wider mb-8">
          Initializing Gururaj.exe
        </h1>
        <div className="text-lg text-muted-foreground mb-4 tracking-wide">
          Compiling Awesomeness..
        </div>
        <div className="progress-container">
          <div className="progress-bar"></div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;