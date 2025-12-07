import { Award, Star, Trophy, Medal } from 'lucide-react';

const AchievementsSection = () => {
  const achievements = [
    {
      icon: Trophy,
      title: 'TATA Micro Internship',
      subtitle: 'Data Visualization',
      description: 'Completed hands-on training in leveraging data for business insights using Power BI and Tableau.',
      color: 'gold',
    },
    {
      icon: Award,
      title: 'Vice President',
      subtitle: 'Adakari - Drama Club',
      description: 'Led cross-functional teams, directed multiple stage productions, and organized social-awareness events.',
      color: 'primary',
    },
    {
      icon: Star,
      title: '9.2 GPA',
      subtitle: 'Academic Excellence',
      description: 'Maintaining exceptional academic performance while balancing internships and extracurricular activities.',
      color: 'accent',
    },
    {
      icon: Medal,
      title: '97%+ Model Accuracy',
      subtitle: 'ML Engineering',
      description: 'Achieved industry-standard accuracy in multiple ML pipelines including sentiment analysis and image classification.',
      color: 'ender',
    },
  ];

  return (
    <section className="py-20 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-pixel text-4xl md:text-5xl text-foreground mb-4">
            <span className="text-primary">{'>'}</span> Achievements
          </h2>
          <p className="font-silkscreen text-sm text-muted-foreground max-w-xl mx-auto">
            Rare drops and legendary items collected along the journey.
          </p>
          <div className="w-32 h-1 bg-gold mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className={`minecraft-block bg-card p-6 text-center hover:bg-muted transition-colors animate-slide-up group`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-16 h-16 mx-auto mb-4 minecraft-block bg-${achievement.color}/20 flex items-center justify-center group-hover:animate-bounce-pixel`}
              >
                <achievement.icon className={`text-${achievement.color}`} size={32} />
              </div>
              <h3 className={`font-pixel text-lg text-${achievement.color} mb-1`}>
                {achievement.title}
              </h3>
              <p className="font-pixel text-xs text-muted-foreground mb-3">
                {achievement.subtitle}
              </p>
              <p className="font-silkscreen text-xs text-foreground leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
