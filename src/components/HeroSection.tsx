import { ChevronDown } from 'lucide-react';
import avatarImg from '@/assets/avatar-minecraft.png';
import heroBg from '@/assets/hero-bg.png';

const HeroSection = () => {
  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/70" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          {/* Avatar */}
          <div className="relative animate-float">
            <div className="w-64 h-64 md:w-80 md:h-80 minecraft-block bg-card overflow-hidden glow-diamond">
              <img
                src={avatarImg}
                alt="Tishya Chauhan - Minecraft Style Avatar"
                className="w-full h-full object-cover pixelated"
              />
            </div>
            {/* Floating blocks around avatar */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary minecraft-block animate-bounce-pixel" style={{ animationDelay: '0s' }} />
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent minecraft-block animate-bounce-pixel" style={{ animationDelay: '0.2s' }} />
            <div className="absolute top-1/2 -right-8 w-5 h-5 bg-gold minecraft-block animate-bounce-pixel" style={{ animationDelay: '0.4s' }} />
          </div>

          {/* Text Content */}
          <div className="text-center lg:text-left max-w-xl">
            <div className="inline-block px-4 py-2 bg-primary/20 border-2 border-primary mb-4">
              <span className="font-pixel text-primary text-sm">PLAYER JOINED THE GAME</span>
            </div>
            
            <h1 className="font-pixel text-4xl md:text-6xl lg:text-7xl text-foreground mb-4">
              <span className="text-glow-green">TISHYA</span>
              <br />
              <span className="text-accent">CHAUHAN</span>
            </h1>

            <p className="font-pixel text-xl md:text-2xl text-muted-foreground mb-2">
              Data Analytics Student & ML Engineer
            </p>

            <p className="font-silkscreen text-sm text-muted-foreground mb-8 leading-relaxed">
              Mining insights from data caves, crafting ML models,<br />
              and building automation pipelines one block at a time.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="minecraft-btn font-pixel text-foreground"
              >
                View Projects
              </a>
              <a
                href="https://github.com/tishyachauhan"
                target="_blank"
                rel="noopener noreferrer"
                className="minecraft-btn font-pixel text-foreground"
                style={{ background: 'var(--gradient-dirt)' }}
              >
                GitHub Profile
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mt-8 justify-center lg:justify-start">
              <div className="text-center">
                <span className="font-pixel text-3xl text-gold block">9.2</span>
                <span className="font-pixel text-sm text-muted-foreground">GPA</span>
              </div>
              <div className="text-center">
                <span className="font-pixel text-3xl text-primary block">3+</span>
                <span className="font-pixel text-sm text-muted-foreground">Projects</span>
              </div>
              <div className="text-center">
                <span className="font-pixel text-3xl text-accent block">2</span>
                <span className="font-pixel text-sm text-muted-foreground">Internships</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-foreground animate-bounce cursor-pointer"
        >
          <ChevronDown size={40} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
