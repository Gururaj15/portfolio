import { GithubLogo } from 'phosphor-react';
import { Button } from './ui/button';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';
import project4 from '@/assets/project-4.jpg';
import project5 from '@/assets/project-5.jpg';
import project6 from '@/assets/project-6.jpg';

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: 'Students Performance Prediction',
      description: 'Developed a student performance prediction pipeline using multiple ML models (XGBoost, CatBoost) achieving 88% accuracy, improved reliability with logging and exception handling (reducing errors by 20%), and automated deployment on AWS Elastic Beanstalk via CodePipeline for faster updates.',
      image: project1,
      technologies: [ 'ML Models', 'AWS Codepipeline', 'AWS Elastic Beanstalk'],
      githubUrl: 'https://github.com/Gururaj15/ml_project',
      liveUrl: '#',
    },
    {
      id: 2,
      title: 'Bangalore House Price Prediction',
      description: 'Developed a machine learning model to predict house prices in Bangalore, achieving 86% accuracy with advanced feature engineering and hyperparameter tuning.',
      image: project2,
      technologies: [ 'Scikit-learn', 'Pandas', 'NumPy'],
      githubUrl: 'https://github.com/Gururaj15/BANGALORE_HOUSE_PRICE',
      liveUrl: '#',
    },
    {
      id: 3,
      title: 'PDF - Q&A System',
      description: 'Created NLP-powered Streamlit web application to process user queries, producing instant, context-aware answers.',
      image: project3,
      technologies: ['Langchain', 'Google Generative AI', 'Streamlit'],
      githubUrl: 'https://github.com/Gururaj15/PDF_Q-A',
      liveUrl: '#',
    },
    {
      id: 4,
      title: 'Market Segmentation',
      description: 'Employing 5 clustering algorithms like (K-Means, DBSCAN, etc.) to create tailored user segmentation for improved targeting, achieving 93% accuracy with Decision Tree testing, and deployed with Streamlit.',
      image: project4,
      technologies: ['Clustering', 'Streamlit'],
      githubUrl: 'https://github.com/Gururaj15/market_segmentation',
      liveUrl: '#',
    },
    {
      id: 5,
      title: 'Real-time Multi Face Recognition and Info Display',
      description: 'Developed a real-time face recognition application to detect multiple faces simultaneously and display associated details (Name, Country, Height).',
      image: project5,
      technologies: ['OpenCV', 'Tkinter', 'Face Recognition'],
      githubUrl: 'https://github.com/Gururaj15/Real-Time-Multi-Face-Recognition-with-Info-Display',
      liveUrl: '#',
    },
    {
      id: 6,
      title: 'IMBD Movie Reviews',
      description: 'Built a Streamlit application for sentiment analysis on IMDB reviews using SimpleRNN with 50K samples.',
      image: project6,
      technologies: ['RNN', 'Streamlit', 'NLTK'],
      githubUrl: 'https://github.com/Gururaj15/imdb_analysis',
      liveUrl: '#',
    },
  ];

  return (
    <section id="projects" className="fade-in-section py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore my latest projects showcasing machine learning, 
            NLP, and advanced analytics solutions.
          </p>
        </div>

        <div className="projects-container grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="project-card glass rounded-2xl overflow-hidden group hover:shadow-glow-primary transition-all duration-500 hover:scale-105"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 text-xs font-medium glass rounded-full text-accent border border-glass-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                <div className="flex gap-3">
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="flex items-center gap-2 hover:text-primary"
                    >
                      <GithubLogo size={16} />
                      View Code
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Profile Button */}
        <div className="text-center mt-16">
          <a 
            href="https://github.com/Gururaj15" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <Button 
              variant="outline" 
              size="lg"
              className="flex items-center gap-2 mx-auto hover:text-primary"
            >
              <GithubLogo size={20} />
              Visit My GitHub
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
