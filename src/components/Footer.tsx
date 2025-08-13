import { GithubLogo, LinkedinLogo, EnvelopeSimple, Heart } from 'phosphor-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navItems = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { icon: GithubLogo, url: 'https://github.com/Gururaj15', label: 'GitHub' },
    { icon: LinkedinLogo, url: 'https://www.linkedin.com/in/gururaj-s15092000/', label: 'LinkedIn' },
    { icon: EnvelopeSimple, url: 'mailto:gururaj.s209@gmail.com', label: 'Email' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="fade-in-section relative py-16 px-6 border-t border-glass-border">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="floating-orb absolute top-10 left-20 w-24 h-24 bg-gradient-primary rounded-full blur-xl opacity-20"></div>
        <div className="floating-orb absolute bottom-10 right-32 w-32 h-32 bg-gradient-accent rounded-full blur-xl opacity-15"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold neon-text-subtle mb-4">
                Gururaj Somanna
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Let's talk about how I can help drive insights for your team.
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-glow-primary hover:text-primary"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xl font-semibold mb-6 text-foreground">
              Navigation
            </h4>
            <div className="space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="block text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold mb-6 text-foreground">
              Let's Connect
            </h4>
            <div className="space-y-3">
              <p className="text-muted-foreground">
                📧 gururaj.s209@gmail.com
              </p>
              <p className="text-muted-foreground">
                📍 United States Of America
              </p>
              <p className="text-muted-foreground">
                💼 Open for opportunities
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-glass-border text-center">
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            © {currentYear} Gururaj Somanna. Made with{' '}
            <Heart size={16} className="text-primary animate-pulse" />
            {' '}and lots of data.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;