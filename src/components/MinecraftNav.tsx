import { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

const MinecraftNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b-4 border-primary">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary minecraft-block flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">TC</span>
            </div>
            <span className="font-pixel text-xl text-primary">TISHYA.DEV</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="font-pixel text-lg text-foreground hover:text-primary transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-1 bg-primary transition-all group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Social Links */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://github.com/tishyachauhan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/tishyachauhan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:tishyachauhan07@gmail.com"
              className="text-foreground hover:text-gold transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border animate-slide-up">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="block w-full text-left py-3 px-4 font-pixel text-lg text-foreground hover:bg-muted hover:text-primary transition-colors"
              >
                {'> '}{link.name}
              </button>
            ))}
            <div className="flex items-center gap-4 px-4 pt-4 border-t border-border mt-4">
              <a href="https://github.com/tishyachauhan" target="_blank" rel="noopener noreferrer">
                <Github size={20} className="text-foreground hover:text-primary" />
              </a>
              <a href="https://linkedin.com/in/tishyachauhan" target="_blank" rel="noopener noreferrer">
                <Linkedin size={20} className="text-foreground hover:text-accent" />
              </a>
              <a href="mailto:tishyachauhan07@gmail.com">
                <Mail size={20} className="text-foreground hover:text-gold" />
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default MinecraftNav;
