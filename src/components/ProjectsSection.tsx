import ProjectCard from './ProjectCard';
import bananaImg from '@/assets/project-banana.png';
import voclogImg from '@/assets/project-voclog.png';
import dppImg from '@/assets/project-dpp.png';
import ragImg from '@/assets/project-rag.png';
import dashboardImg from '@/assets/project-dashboard.png';
import libraryImg from '@/assets/project-library.png';
import wineImg from '@/assets/project-wine.png';

const ProjectsSection = () => {
  const projects = [
    {
      title: 'Days Left For Banana Die',
      shortDesc: 'AI-powered banana ripeness classifier with real-time API for 4-stage detection.',
      fullDesc: 'Created a banana ripeness classifier and real-time API to detect 4 stages (Unripe, Ripe, Overripe, Rotten). The model uses EfficientNetB0 with TensorFlow, fine-tuned with augmentation and trained on ~3,000 Kaggle images.',
      image: bananaImg,
      technologies: ['TensorFlow', 'EfficientNetB0', 'Python', 'FastAPI', 'Kaggle'],
      githubUrl: 'https://github.com/tishyachauhan',
      highlights: [
        '93.4% overall accuracy with per-class accuracy up to 96.8%',
        'Inference time under 100ms per image - production ready',
        'Applications in grocery quality control, supply chain automation, smart kitchens',
        'Trained on 3,000+ augmented images from Kaggle dataset',
      ],
      accuracy: '93.4% Accuracy',
      color: 'gold' as const,
    },
    {
      title: 'Voclog VX',
      shortDesc: 'Privacy-first offline pipeline for customer service audio analysis and sentiment insights.',
      fullDesc: 'Developed a privacy-first, fully offline pipeline to analyze customer service audio and chatbot logs, converting unstructured conversations into actionable insights with strict on-premise security.',
      image: voclogImg,
      technologies: ['Whisper ASR', 'BERT', 'KeyBERT', 'RoBERTa', 'BART', 'FastAPI'],
      githubUrl: 'https://github.com/tishyachauhan',
      highlights: [
        'End-to-end speech intelligence pipeline with Whisper ASR (~70% transcription accuracy)',
        'Resemblyzer + KMeans for speaker diarization',
        'BART-large-CNN-SAMSum for summarization, KeyBERT for topic extraction',
        'RoBERTa-based sentiment analysis with >95% accuracy',
        'Processes 30-second audio in ~20 seconds',
      ],
      accuracy: '>95% Sentiment',
      color: 'accent' as const,
    },
    {
      title: 'DPP - Digital Product Passport',
      shortDesc: 'Full-stack traceability system for agricultural supply chain with QR verification.',
      fullDesc: 'Built a full-stack traceability system for rice supply chains, enabling end-to-end Digital Product Passports across eight operational roles from farmer to importer.',
      image: dppImg,
      technologies: ['Full-Stack', 'QR Generation', 'SQLite', 'Python', 'API'],
      githubUrl: 'https://github.com/tishyachauhan',
      highlights: [
        '50+ data operations with unique 20-digit ID generation',
        'Sub-1-second traceability lookups across batches, packets, pallets, and containers',
        'QR-driven verification generating 1,000+ scannable codes/month',
        '>95% retrieval accuracy with partial-ID auto-detection',
        '4 working prototypes delivered in 2 months with 8 concurrent user portals',
      ],
      accuracy: '>95% Retrieval',
      color: 'primary' as const,
    },
    {
      title: 'LLM-Specialist RAG System',
      shortDesc: 'Intelligent document reasoning with vector search and knowledge-grounded responses.',
      fullDesc: 'Implemented an intelligent RAG-based document reasoning system integrating vector search, embeddings, and API orchestration for knowledge-grounded AI responses.',
      image: ragImg,
      technologies: ['Pinecone', 'Google Gemini', 'LangChain', 'SQLite', 'Python'],
      githubUrl: 'https://github.com/tishyachauhan',
      highlights: [
        'Scalable retrieval-augmentation pipeline with Pinecone vector database',
        'Supports up to 20 document uploads (~1,000 pages each)',
        'Average query response time of 2-3 seconds',
        'Document chunking, embedding, and context-aware LLM responses',
        'Secure API key management with SQLite metadata tracking',
      ],
      accuracy: '2-3s Response',
      color: 'ender' as const,
    },
    {
      title: 'Wine Quality Prediction',
      shortDesc: 'Machine learning model to predict wine quality ratings based on chemical properties.',
      fullDesc: 'Developed a predictive ML model analyzing chemical composition of wines to classify quality ratings. Implemented feature engineering and model comparison for optimal accuracy.',
      image: wineImg,
      technologies: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib', 'ML'],
      githubUrl: 'https://github.com/tishyachauhan/Data_Analysis',
      highlights: [
        'Feature analysis of chemical properties like acidity, sugar, alcohol content',
        'Compared multiple ML algorithms for best performance',
        'Data preprocessing and feature engineering pipeline',
        'Visualizations for understanding wine quality correlations',
      ],
      color: 'secondary' as const,
    },
    {
      title: 'Smoking Analysis Dashboard',
      shortDesc: 'Interactive Tableau visualization analyzing smoking trends across demographics.',
      fullDesc: 'Designed an interactive TABLEAU visualization to analyze smoking trends across demographics, enabling quick identification of patterns and correlations with faster insights generation.',
      image: dashboardImg,
      technologies: ['Tableau', 'Data Visualization', 'Analytics', 'Dashboard'],
      githubUrl: 'https://l1nk.dev/iUhGr',
      highlights: [
        'Interactive demographic analysis with drill-down capabilities',
        '~25% faster insights generation compared to manual analysis',
        'Pattern identification across age groups, regions, and habits',
        'Clean visual design for stakeholder presentations',
      ],
      color: 'accent' as const,
    },
    {
      title: 'Student Performance Dashboard',
      shortDesc: 'Power BI dashboard evaluating academic performance with key educational metrics.',
      fullDesc: 'Built a data-driven POWER BI dashboard to evaluate academic performance, highlighting key metrics like scores, attendance, and subject-wise trends for educators.',
      image: dashboardImg,
      technologies: ['Power BI', 'Data Analytics', 'Education', 'Reporting'],
      githubUrl: 'https://surli.cc/nbcfbm',
      highlights: [
        'Comprehensive academic performance tracking',
        '~30% improvement in decision-making efficiency for educators',
        'Subject-wise trend analysis and attendance correlation',
        'Interactive filters for personalized insights',
      ],
      color: 'gold' as const,
    },
    {
      title: 'Library Management System',
      shortDesc: 'Normalized relational database in MySQL for managing books, members, and histories.',
      fullDesc: 'Created a normalized relational database in MySQL for managing books, members, and issue histories, optimizing data retrieval and improving query performance.',
      image: libraryImg,
      technologies: ['MySQL', 'SQL', 'Database Design', 'Normalization'],
      githubUrl: 'https://github.com/tishyachauhan/Library-Management-using-SQL',
      highlights: [
        'Normalized database schema following best practices',
        '~30% improvement in query performance through advanced SQL joins',
        'Complete CRUD operations for books, members, and transactions',
        'Efficient indexing and relationship management',
      ],
      color: 'primary' as const,
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-pixel text-4xl md:text-5xl text-foreground mb-4">
            <span className="text-primary">{'>'}</span> My Projects
          </h2>
          <p className="font-silkscreen text-sm text-muted-foreground max-w-xl mx-auto">
            Hover to transform from Minecraft blocks to reality. Click to explore the full adventure!
          </p>
          <div className="w-32 h-1 bg-primary mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>

        {/* Additional Projects Note */}
        <div className="mt-12 text-center minecraft-block bg-card p-6 max-w-xl mx-auto">
          <p className="font-pixel text-lg text-gold mb-2">More Adventures</p>
          <p className="font-silkscreen text-xs text-muted-foreground mb-4">
            Check out my other projects including IBM Employee Attrition Model, 
            Interactive Chatbot with Avatar, and Sales Analysis projects.
          </p>
          <a
            href="https://github.com/tishyachauhan"
            target="_blank"
            rel="noopener noreferrer"
            className="minecraft-btn font-pixel text-foreground text-sm inline-block"
          >
            Explore All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
