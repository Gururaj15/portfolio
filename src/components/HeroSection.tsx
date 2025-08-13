import { useState, useEffect } from 'react';
import { Button } from './ui/button';

const HeroSection = () => {
  const [displayName, setDisplayName] = useState('');
  const [displayRole, setDisplayRole] = useState('');
  const fullName = 'Gururaj Somanna';
  const roles = ['Data Scientist', 'ML Engineer'];
  const typingSpeed = 10; // ms per letter
  const roleDelay = 4000; // delay before switching role

  // Type out name first
  useEffect(() => {
    let index = 0;
    const nameInterval = setInterval(() => {
      setDisplayName(fullName.slice(0, index + 1));
      index++;
      if (index === fullName.length) {
        clearInterval(nameInterval);
      }
    }, typingSpeed);

    return () => clearInterval(nameInterval);
  }, []);

  // Loop roles typing (starts after name is typed)
  useEffect(() => {
    let roleIndex = 0;
    let charIndex = 0;
    let typingForward = true;

    const startRoleTyping = () => {
      if (typingForward) {
        if (charIndex < roles[roleIndex].length) {
          setDisplayRole(roles[roleIndex].slice(0, charIndex + 1));
          charIndex++;
        } else {
          typingForward = false;
          setTimeout(startRoleTyping, roleDelay);
          return;
        }
      } else {
        if (charIndex > 0) {
          setDisplayRole(roles[roleIndex].slice(0, charIndex - 1));
          charIndex--;
        } else {
          typingForward = true;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(startRoleTyping, typingSpeed);
    };

    // Start role typing after name finishes
    setTimeout(startRoleTyping, fullName.length * typingSpeed + 500);

  }, []);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="floating-orb absolute top-20 left-20 w-32 h-32 bg-gradient-primary rounded-full blur-xl opacity-30"></div>
        <div className="floating-orb absolute top-40 right-32 w-24 h-24 bg-gradient-accent rounded-full blur-xl opacity-25"></div>
        <div className="floating-orb absolute bottom-32 left-40 w-40 h-40 bg-secondary rounded-full blur-xl opacity-20"></div>
      </div>

      {/* Spline 3D Background */}
      <div className="spline-container absolute inset-0 z-0">
        <iframe 
          src='https://my.spline.design/orb-Mfzt7EAhhl6qZth0Pbnx6jns/' 
          frameBorder='0' 
          width='100%' 
          height='100%'
          className="w-full h-full"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="hero-title text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Hi, I'm{' '}
          <span className="neon-text-subtle bg-gradient-primary bg-clip-text text-transparent">
            {displayName}
          </span>
        </h1>
        
        <h2 className="hero-title text-3xl md:text-5xl font-light mb-4 text-muted-foreground">
          {displayRole}
        </h2>
        
        <p className="hero-subtitle text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Data Science graduate student driven by curiosity and innovation. Aspiring Data Scientist/ML Engineer passionate about turning data into intelligent solutions.
        </p>
        
        <div className="hero-cta flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button 
            variant="hero" 
            size="lg"
            onClick={scrollToContact}
            className="px-8 py-4 text-lg glow-primary hover:glow-primary transition-all duration-300"
          >
            Hire Me
          </Button>
          <Button 
            variant="glass" 
            size="lg"
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 text-lg"
          >
            View Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
