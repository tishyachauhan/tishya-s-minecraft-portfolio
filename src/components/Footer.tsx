import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-8 bg-background border-t-4 border-primary">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary minecraft-block flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xs">TC</span>
            </div>
            <span className="font-pixel text-sm text-muted-foreground">
              © 2024 Tishya Chauhan. All blocks reserved.
            </span>
          </div>

          {/* Made with */}
          <div className="flex items-center gap-1 font-pixel text-sm text-muted-foreground">
            <span>Crafted with</span>
            <Heart size={16} className="text-destructive animate-pulse" fill="currentColor" />
            <span>& lots of data</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/tishyachauhan"
              target="_blank"
              rel="noopener noreferrer"
              className="font-pixel text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              GitHub
            </a>
            <span className="text-border">|</span>
            <a
              href="https://linkedin.com/in/tishyachauhan"
              target="_blank"
              rel="noopener noreferrer"
              className="font-pixel text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Easter Egg */}
        <div className="mt-6 text-center">
          <p className="font-pixel text-xs text-muted-foreground/50">
            🎮 Press any key to continue your adventure...
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
