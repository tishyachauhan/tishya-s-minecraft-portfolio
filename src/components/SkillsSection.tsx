interface SkillBlockProps {
  name: string;
  level: number;
  color: 'primary' | 'accent' | 'gold' | 'secondary' | 'ender';
}

const SkillBlock = ({ name, level, color }: SkillBlockProps) => {
  const colorClasses = {
    primary: 'bg-primary',
    accent: 'bg-accent',
    gold: 'bg-gold',
    secondary: 'bg-secondary',
    ender: 'bg-ender',
  };

  return (
    <div className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="font-pixel text-sm text-foreground">{name}</span>
        <span className="font-pixel text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="h-4 bg-muted minecraft-block overflow-hidden relative">
        <div
          className={`h-full ${colorClasses[color]} transition-all duration-1000 ease-out group-hover:animate-pulse`}
          style={{ width: `${level}%` }}
        />
        {/* Pixel pattern overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              transparent,
              transparent 4px,
              rgba(0,0,0,0.3) 4px,
              rgba(0,0,0,0.3) 8px
            )`,
          }}
        />
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const skillCategories = [
    {
      title: 'Programming & ML',
      icon: '⚔️',
      skills: [
        { name: 'Python', level: 95, color: 'primary' as const },
        { name: 'TensorFlow', level: 85, color: 'primary' as const },
        { name: 'Scikit-learn', level: 90, color: 'primary' as const },
        { name: 'JavaScript', level: 75, color: 'primary' as const },
      ],
    },
    {
      title: 'NLP & Computer Vision',
      icon: '🔮',
      skills: [
        { name: 'Natural Language Processing', level: 90, color: 'accent' as const },
        { name: 'LLM & RAG Systems', level: 85, color: 'accent' as const },
        { name: 'Computer Vision', level: 50, color: 'accent' as const },
        { name: 'Deep Learning', level: 50, color: 'accent' as const },
      ],
    },
    {
      title: 'Data & Visualization',
      icon: '📊',
      skills: [
        { name: 'SQL (MySQL)', level: 90, color: 'gold' as const },
        { name: 'Tableau', level: 85, color: 'gold' as const },
        { name: 'Power BI', level: 70, color: 'gold' as const },
        { name: 'Matplotlib/Seaborn', level: 80, color: 'gold' as const },
      ],
    },
    {
      title: 'APIs & Automation',
      icon: '⚡',
      skills: [
        { name: 'FastAPI/REST APIs', level: 85, color: 'ender' as const },
        { name: 'Zapier', level: 65, color: 'ender' as const },
        { name: 'n8n', level: 65, color: 'ender' as const },
        { name: 'AWS (EC2, S3, Lambda)', level: 50, color: 'ender' as const },
      ],
    },
  ];

  const tools = [
    'Git', 'VS Code', 'Jupyter Notebook', 'Postman', 'Excel', 'MS Word', 'PowerPoint',
    'ZenML', 'Pytest', 'Docker', 'Linux',
  ];

  return (
    <section id="skills" className="py-20 bg-card relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 right-20 w-20 h-20 bg-primary/10 minecraft-block rotate-45 hidden lg:block animate-float" />
      <div className="absolute bottom-20 left-10 w-16 h-16 bg-accent/10 minecraft-block -rotate-12 hidden lg:block animate-float" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-pixel text-4xl md:text-5xl text-foreground mb-4">
            <span className="text-primary">{'>'}</span> Skill Tree
          </h2>
          <p className="font-silkscreen text-sm text-muted-foreground max-w-xl mx-auto">
            Abilities unlocked through countless hours of grinding and learning.
          </p>
          <div className="w-32 h-1 bg-primary mx-auto mt-4" />
        </div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="minecraft-block bg-muted p-6 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="font-pixel text-xl text-gold mb-6 flex items-center gap-2">
                <span className="text-2xl">{category.icon}</span>
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <SkillBlock key={skill.name} {...skill} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools & Productivity */}
        <div className="minecraft-block bg-muted p-6 max-w-2xl mx-auto">
          <h3 className="font-pixel text-xl text-accent mb-4 text-center">🛠️ Tools & Productivity</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {tools.map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 bg-card minecraft-block font-pixel text-sm text-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
