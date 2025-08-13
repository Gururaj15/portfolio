import { 
  Brain, 
  ChartBar, 
  Code, 
  Database, 
  Lightning, 
  Atom 
} from 'phosphor-react';
import meg from '@/assets/meg.png';

const AboutSection = () => {
  const skills = [
    { icon: Brain, name: 'Machine Learning', color: 'text-primary' },
    { icon: ChartBar, name: 'Data Analytics', color: 'text-secondary' },
    { icon: Code, name: 'Python', color: 'text-accent' },
    { icon: Database, name: 'NLP', color: 'text-primary-glow' },
    { icon: Lightning, name: 'Deep Learning', color: 'text-secondary-glow' },
    
  ];

  return (
    <section id="about" className="fade-in-section py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Profile Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl glass p-6 group">
              <img 
                src={meg}
                alt="Gururaj Somanna - Data Scientist"
                className="w-full h-auto rounded-xl transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-xl"></div>
            </div>
            
            {/* Floating accent elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-accent rounded-full blur-xl opacity-50 floating"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-primary rounded-full blur-xl opacity-30 floating-slow"></div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
                About Me
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I'm a passionate Data Scientist and Machine Learning Engineer focused on building intelligent solutions 
              that deliver real results. I thrive on turning complex data challenges into actionable insights 
              and scalable applications With expertise in Python, ML/DL, NLP, and AWS.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
              I've successfully boosted predictive model accuracy by 15% and delivered clustering solutions achieving 93% accuracy,
              My experience spans the full lifecycle – from advanced feature engineering and model optimization to robust deployment 
              using cloud platforms like AWS. I'm currently honing my skills further through my M.S. in Data Science, 
              Explore my projects to see how I solve problems with data.
              </p>
            </div>

            {/* Skills Grid */}
            <div className="skills-grid">
              <h3 className="text-2xl font-semibold mb-6 text-foreground">
                Skills
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {skills.map((skill, index) => (
                  <div 
                    key={skill.name}
                    className="skill-icon glass p-4 rounded-xl text-center group hover:shadow-glow-primary transition-all duration-300 cursor-pointer"
                  >
                    <skill.icon 
                      size={32} 
                      className={`mx-auto mb-3 ${skill.color} group-hover:scale-110 transition-transform duration-300`}
                    />
                    <p className="text-sm font-medium text-foreground">
                      {skill.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;