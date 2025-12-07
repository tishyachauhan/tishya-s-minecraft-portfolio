import { GraduationCap, Briefcase, MapPin, Calendar } from 'lucide-react';

const AboutSection = () => {
  const timeline = [
    {
      year: '2020',
      title: 'Completed 10th Grade',
      place: 'Govt. Girls School, Delhi',
      icon: GraduationCap,
      color: 'primary',
    },
    {
      year: '2022',
      title: 'Completed 12th Grade',
      place: 'Kendriya Vidyalaya, Delhi',
      icon: GraduationCap,
      color: 'accent',
    },
    {
      year: '2023',
      title: 'Started B.Sc Data Analytics',
      place: 'DSEU, BPBIS Campus-2, New Delhi',
      icon: GraduationCap,
      color: 'gold',
    },
    {
      year: 'Jun-Aug 2025',
      title: 'ML Intern @ Scrap Uncle',
      place: 'Swapeco Solutions Pvt. Ltd.',
      icon: Briefcase,
      color: 'primary',
    },
    {
      year: 'Oct 2025 - Present',
      title: 'Product Dev Intern @ Inweon',
      place: 'Inweon IT Innovations Pvt. Ltd.',
      icon: Briefcase,
      color: 'accent',
    },
  ];

  return (
    <section id="about" className="py-20 bg-card relative overflow-hidden">
      {/* Decorative blocks */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-primary/20 minecraft-block rotate-12 hidden lg:block" />
      <div className="absolute bottom-20 right-10 w-12 h-12 bg-accent/20 minecraft-block -rotate-12 hidden lg:block" />

      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-pixel text-4xl md:text-5xl text-foreground mb-4">
            <span className="text-primary">{'>'}</span> About Me
          </h2>
          <div className="w-32 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Story */}
          <div className="minecraft-block bg-muted p-6 md:p-8">
            <h3 className="font-pixel text-2xl text-gold mb-4">My Quest Log</h3>
            <div className="space-y-4 font-silkscreen text-sm text-foreground leading-relaxed">
              <p>
                Hey there, adventurer! I'm Tishya, a passionate Data Analytics student from Delhi, 
                currently on a quest to master the realms of Machine Learning and AI.
              </p>
              <p>
                My journey began in the humble lands of Govt. Girls School, where I discovered my 
                love for problem-solving. After leveling up through KV Delhi, I took a gap year to 
                strategize before diving into the world of Data Science at DSEU.
              </p>
              <p>
                Now in my 4th semester, I've already completed epic quests at Scrap Uncle (building 
                ML pipelines with 97%+ accuracy) and currently crafting innovative agri-tech solutions 
                at Inweon IT Innovations.
              </p>
              <p>
                When I'm not mining through datasets, you'll find me directing drama productions as 
                the Vice President of Adakari (Drama Club) or exploring new automation tools.
              </p>
            </div>

            {/* Interests */}
            <div className="mt-6 pt-6 border-t-2 border-border">
              <h4 className="font-pixel text-lg text-accent mb-3">Interests & Specializations</h4>
              <div className="flex flex-wrap gap-2">
                {['Machine Learning', 'NLP', 'Computer Vision', 'Automation', 'Data Visualization', 'Deep Learning'].map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1 bg-primary/20 border-2 border-primary font-pixel text-xs text-primary"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="font-pixel text-2xl text-gold mb-6 flex items-center gap-2">
              <Calendar className="text-gold" size={24} />
              Experience Timeline
            </h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-1 bg-border" />

              {timeline.map((item, index) => (
                <div
                  key={index}
                  className="relative pl-12 pb-8 last:pb-0 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-0 w-9 h-9 minecraft-block flex items-center justify-center bg-${item.color}`}
                  >
                    <item.icon size={16} className={`text-${item.color}-foreground`} />
                  </div>

                  <div className="minecraft-block bg-muted p-4 hover:bg-muted/80 transition-colors">
                    <span className={`font-pixel text-sm text-${item.color}`}>{item.year}</span>
                    <h4 className="font-pixel text-lg text-foreground mt-1">{item.title}</h4>
                    <p className="font-silkscreen text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin size={12} />
                      {item.place}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
