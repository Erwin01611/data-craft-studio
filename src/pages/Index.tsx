import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ParticleBackground } from '@/components/ParticleBackground';
import { SkillBar } from '@/components/SkillBar';
import { ScrollReveal } from '@/components/ScrollReveal';
import {
  Mail,
  MapPin,
  Linkedin,
  Github,
  Download,
  Code,
  Database,
  BarChart3,
  Wrench,
  Server,
  Cloud,
  ExternalLink,
  TrendingUp,
  Zap,
  Target,
} from 'lucide-react';

const Index = () => {
  const [rotatingText, setRotatingText] = useState(0);
  const expertise = [
    'Quantitative Analyst',
    'Process Automation Specialist',
    'Data Pipeline Architect',
    'ML Engineer',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setRotatingText((prev) => (prev + 1) % expertise.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const skills = {
    'Data Science & Analytics': [
      { name: 'Python', level: 95 },
      { name: 'R', level: 85 },
      { name: 'Machine Learning', level: 90 },
      { name: 'Statistical Analysis', level: 88 },
    ],
    'Data Engineering': [
      { name: 'ETL Pipelines', level: 92 },
      { name: 'Data Modeling', level: 87 },
      { name: 'Apache Airflow', level: 83 },
      { name: 'Spark', level: 80 },
    ],
    'Business Intelligence': [
      { name: 'Power BI', level: 85 },
      { name: 'Tableau', level: 82 },
      { name: 'Excel Advanced', level: 93 },
      { name: 'DAX', level: 80 },
    ],
    'Programming & Tools': [
      { name: 'SQL', level: 94 },
      { name: 'Git', level: 90 },
      { name: 'Docker', level: 82 },
      { name: 'APIs', level: 88 },
    ],
    'Databases & Tools': [
      { name: 'PostgreSQL', level: 90 },
      { name: 'MongoDB', level: 80 },
      { name: 'Workday', level: 88 },
      { name: 'SAP', level: 75 },
    ],
    'Cloud & DevOps': [
      { name: 'AWS', level: 82 },
      { name: 'Azure', level: 78 },
      { name: 'CI/CD', level: 85 },
      { name: 'Linux', level: 83 },
    ],
  };

  const projects = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Electricity Price Forecasting',
      description: 'LSTM-based forecasting model with 92% accuracy for day-ahead electricity prices',
      tags: ['Python', 'TensorFlow', 'Time Series'],
      metrics: '92% Accuracy',
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'Data Processing Pipeline',
      description: 'Automated ETL pipeline processing 10M+ records daily with zero downtime',
      tags: ['Airflow', 'PostgreSQL', 'Python'],
      metrics: '10M+ Records/Day',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Credit Risk Assessment',
      description: 'ML model reducing default prediction errors by 35% for financial institution',
      tags: ['XGBoost', 'Scikit-learn', 'R'],
      metrics: '35% Error Reduction',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Payroll Automation System',
      description: 'Eliminated 14+ hours of monthly manual work through intelligent automation',
      tags: ['Python', 'Workday API', 'Pandas'],
      metrics: '14 Hours Saved',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Business Intelligence Dashboard',
      description: 'Real-time analytics dashboard providing actionable insights for C-level executives',
      tags: ['Power BI', 'DAX', 'SQL'],
      metrics: 'Real-time Insights',
    },
  ];

  return (
    <div className="relative min-h-screen">
      <ParticleBackground />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <ScrollReveal>
            <h1 className="text-5xl md:text-7xl font-poppins font-semibold tracking-tight">
              Farrukh Mirzaev
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="h-16 overflow-hidden">
              <div
                className="transition-transform duration-500"
                style={{ transform: `translateY(-${rotatingText * 4}rem)` }}
              >
                {expertise.map((text, i) => (
                  <h2
                    key={i}
                    className="h-16 flex items-center justify-center text-xl md:text-2xl text-primary font-medium"
                  >
                    {text}
                  </h2>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Data Scientist | Quantitative Analyst | Process Automation Specialist
            </p>
          </ScrollReveal>

          <ScrollReveal delay={600}>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all duration-300 hover:scale-105 shadow-elegant"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Projects
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300 hover:scale-105"
              >
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* About Section */}
      <section className="relative px-6 py-24">
        <div className="max-w-6xl mx-auto space-y-16">
          <ScrollReveal>
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-poppins font-semibold">About Me</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="max-w-3xl mx-auto space-y-6 text-center">
              <p className="text-xl leading-relaxed text-foreground">
                Built production systems that eliminated 14+ hours of monthly work. Quantitative analyst
                with hands-on Python expertise in automation, forecasting, and ML deployment.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                I specialize in transforming complex data challenges into elegant, automated solutions.
                With a strong foundation in both theory and practice, I bridge the gap between statistical
                rigor and pragmatic implementation.
              </p>
            </div>
          </ScrollReveal>

          {/* Achievement Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {[
              { value: '14 Hours', label: 'Saved Monthly', subtitle: 'Automation Impact', icon: <Zap /> },
              { value: '90%', label: 'Error Reduction', subtitle: 'Quality Improvement', icon: <Target /> },
              { value: 'Zero', label: 'Critical Issues', subtitle: 'Workday Migration', icon: <TrendingUp /> },
            ].map((achievement, i) => (
              <ScrollReveal key={i} delay={i * 100 + 400}>
                <div className="group relative bg-gradient-to-br from-card/40 to-card/20 backdrop-blur-md border border-white/10 rounded-xl p-8 hover:scale-105 transition-all duration-500 shadow-subtle hover:shadow-elegant">
                  <div className="absolute top-4 right-4 text-primary/20 transition-all duration-500 group-hover:text-primary/40 group-hover:scale-110">
                    {achievement.icon}
                  </div>
                  <div className="space-y-2">
                    <div className="text-4xl font-poppins font-semibold text-primary">
                      {achievement.value}
                    </div>
                    <div className="text-foreground font-medium">{achievement.label}</div>
                    <div className="text-sm text-muted-foreground">{achievement.subtitle}</div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section className="relative px-6 py-24 bg-secondary/30">
        <div className="max-w-6xl mx-auto space-y-16">
          <ScrollReveal>
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-poppins font-semibold">Technical Expertise</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, categorySkills], categoryIndex) => (
              <ScrollReveal key={category} delay={categoryIndex * 100 + 200}>
                <div className="bg-gradient-to-br from-card/40 to-card/20 backdrop-blur-md border border-white/10 rounded-xl p-6 space-y-6 hover:scale-102 transition-all duration-500 shadow-subtle hover:shadow-elegant">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      {category.includes('Science') && <BarChart3 className="w-5 h-5 text-primary" />}
                      {category.includes('Engineering') && <Database className="w-5 h-5 text-primary" />}
                      {category.includes('Intelligence') && <TrendingUp className="w-5 h-5 text-primary" />}
                      {category.includes('Programming') && <Code className="w-5 h-5 text-primary" />}
                      {category.includes('Databases') && <Server className="w-5 h-5 text-primary" />}
                      {category.includes('Cloud') && <Cloud className="w-5 h-5 text-primary" />}
                    </div>
                    <h3 className="text-lg font-poppins font-medium">{category}</h3>
                  </div>
                  <div className="space-y-4">
                    {categorySkills.map((skill, skillIndex) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={skillIndex * 100}
                      />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="relative px-6 py-24">
        <div className="max-w-4xl mx-auto space-y-16">
          <ScrollReveal>
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-poppins font-semibold">Professional Experience</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </div>
          </ScrollReveal>

          <div className="space-y-12 relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-primary/20 hidden md:block" />

            {[
              {
                company: 'Navan',
                role: 'Payroll Operations Automation',
                period: 'Nov 2024 - Nov 2025',
                achievements: [
                  'Eliminated 14+ hours of monthly manual work through intelligent automation',
                  'Reduced error rates by 90% in payroll processing',
                  'Implemented zero-downtime Workday migration strategy',
                ],
              },
              {
                company: 'ESCP Business School',
                role: 'Research Assistant',
                period: 'Apr 2024 - Sep 2024',
                achievements: [
                  'Developed advanced statistical models for academic research',
                  'Processed and analyzed large-scale datasets using R and Python',
                  'Co-authored research papers on quantitative methods',
                ],
              },
            ].map((exp, i) => (
              <ScrollReveal key={i} delay={i * 200}>
                <div className={`flex items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="flex-1" />
                  <div className="relative">
                    <div className="w-4 h-4 bg-primary rounded-full shadow-elegant" />
                  </div>
                  <div className="flex-1">
                    <div className="bg-gradient-to-br from-card/40 to-card/20 backdrop-blur-md border border-white/10 rounded-xl p-6 space-y-4 hover:scale-102 transition-all duration-500 shadow-subtle hover:shadow-elegant">
                      <div>
                        <h3 className="text-xl font-poppins font-semibold text-primary">{exp.company}</h3>
                        <p className="text-foreground font-medium">{exp.role}</p>
                        <p className="text-sm text-muted-foreground">{exp.period}</p>
                      </div>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, j) => (
                          <li key={j} className="text-sm text-muted-foreground flex gap-2">
                            <span className="text-primary">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative px-6 py-24 bg-secondary/30">
        <div className="max-w-6xl mx-auto space-y-16">
          <ScrollReveal>
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-poppins font-semibold">Featured Projects</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ScrollReveal key={i} delay={i * 100 + 200}>
                <div className="group bg-gradient-to-br from-card/40 to-card/20 backdrop-blur-md border border-white/10 rounded-xl p-6 space-y-4 hover:scale-105 transition-all duration-500 shadow-subtle hover:shadow-elegant cursor-pointer">
                  <div className="p-3 bg-primary/10 rounded-lg w-fit text-primary transition-all duration-500 group-hover:bg-primary/20 group-hover:scale-110">
                    {project.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-poppins font-semibold mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-sm font-medium text-primary">{project.metrics}</span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="relative px-6 py-24">
        <div className="max-w-4xl mx-auto space-y-16">
          <ScrollReveal>
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-poppins font-semibold">Education</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </div>
          </ScrollReveal>

          <div className="grid gap-6">
            {[
              {
                degree: 'M.Sc. Data Science',
                institution: 'Leading European University',
                period: 'In Progress',
                details: 'Specialization in Machine Learning and Statistical Analysis',
              },
              {
                degree: 'B.Sc. International Business',
                institution: 'Accredited Business School',
                period: 'Graduated with Honors',
                details: 'Focus on Quantitative Methods and Analytics',
              },
              {
                degree: 'Erasmus Exchange',
                institution: 'European Partner University',
                period: '1 Semester',
                details: 'Advanced Data Science and Economics',
              },
            ].map((edu, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className="bg-gradient-to-br from-card/40 to-card/20 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:scale-102 transition-all duration-500 shadow-subtle hover:shadow-elegant">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-poppins font-semibold text-primary">{edu.degree}</h3>
                      <p className="text-foreground font-medium">{edu.institution}</p>
                      <p className="text-sm text-muted-foreground">{edu.details}</p>
                    </div>
                    <span className="text-sm text-muted-foreground md:text-right">{edu.period}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative px-6 py-24 bg-secondary/30">
        <div className="max-w-4xl mx-auto space-y-16">
          <ScrollReveal>
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-poppins font-semibold">Get In Touch</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                I'm always open to discussing new projects, opportunities, or collaborations.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: <Mail />, label: 'Email', value: 'farrukh.mirzaev@example.com', link: 'mailto:farrukh.mirzaev@example.com' },
              { icon: <MapPin />, label: 'Location', value: 'Paris, France', link: null },
              { icon: <Linkedin />, label: 'LinkedIn', value: 'Farrukh Mirzaev', link: 'https://linkedin.com' },
              { icon: <Github />, label: 'GitHub', value: 'farrukh-mirzaev', link: 'https://github.com' },
            ].map((contact, i) => (
              <ScrollReveal key={i} delay={i * 100 + 200}>
                <a
                  href={contact.link || '#'}
                  target={contact.link ? '_blank' : undefined}
                  rel={contact.link ? 'noopener noreferrer' : undefined}
                  className="group block bg-gradient-to-br from-card/40 to-card/20 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:scale-105 transition-all duration-500 shadow-subtle hover:shadow-elegant"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary transition-all duration-500 group-hover:bg-primary/20 group-hover:scale-110">
                      {contact.icon}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{contact.label}</p>
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                        {contact.value}
                      </p>
                    </div>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-6 py-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 Farrukh Mirzaev. Crafted with precision and care.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
