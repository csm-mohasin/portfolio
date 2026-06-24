import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

interface TimelineItem {
  type: 'work' | 'education' | 'achievement';
  title: string;
  company: string;
  period: string;
  description: string;
  tags?: string[];
  current?: boolean;
}

const timeline: TimelineItem[] = [
  {
    type: 'work',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    period: '2023 - Present',
    description: 'Leading the frontend team in building a SaaS platform serving 10K+ users. Architected the component library and implemented CI/CD pipelines for automated deployments.',
    tags: ['React', 'TypeScript', 'Next.js', 'AWS'],
    current: true,
  },
  {
    type: 'achievement',
    title: 'Open Source Milestone',
    company: 'GitHub',
    period: '2023',
    description: 'Reached 1,000+ stars on my open-source React component library. Featured in JavaScript Weekly and recognized by the community.',
    tags: ['Open Source', 'Community'],
  },
  {
    type: 'work',
    title: 'Full Stack Developer',
    company: 'StartupHub',
    period: '2021 - 2023',
    description: 'Built and shipped 3 production applications from scratch. Implemented real-time features using WebSocket and optimized database queries reducing load times by 60%.',
    tags: ['Node.js', 'React', 'PostgreSQL', 'Docker'],
  },
  {
    type: 'work',
    title: 'Junior Developer',
    company: 'WebAgency Co.',
    period: '2019 - 2021',
    description: 'Developed responsive web applications for 20+ clients. Learned modern frontend frameworks and contributed to internal tools that improved team productivity.',
    tags: ['JavaScript', 'Vue.js', 'CSS', 'PHP'],
  },
  {
    type: 'education',
    title: 'B.S. Computer Science',
    company: 'State University',
    period: '2015 - 2019',
    description: 'Graduated with honors. Focused on software engineering and web technologies. Led the university coding club and organized hackathons.',
    tags: ['Algorithms', 'Data Structures', 'Web Dev'],
  },
];

const iconMap = {
  work: Briefcase,
  education: GraduationCap,
  achievement: Award,
};

const colorMap = {
  work: 'bg-primary/20 text-primary-light border-primary/30',
  education: 'bg-green-500/20 text-green-400 border-green-500/30',
  achievement: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-primary-light tracking-wider uppercase mb-4">
            Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            My{' '}
            <span className="gradient-text">experience</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            The path that shaped me as a developer
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/50 to-transparent" />

          {timeline.map((item, i) => {
            const Icon = iconMap[item.type];
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex items-start gap-8 mb-12 ${
                  isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 lg:left-1/2 -translate-x-1/2 z-10">
                  <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${colorMap[item.type]}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  {item.current && (
                    <div className="absolute inset-0 rounded-full bg-primary/30 animate-pulse-ring" />
                  )}
                </div>

                {/* Content */}
                <div className={`ml-20 lg:ml-0 lg:w-[calc(50%-2.5rem)] ${
                  isLeft ? 'lg:text-right lg:pr-0' : 'lg:text-left lg:pl-0'
                }`}>
                  <div className={`p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300`}>
                    {/* Period Badge */}
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-3 ${colorMap[item.type]}`}>
                      {item.current && (
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
                        </span>
                      )}
                      {item.period}
                    </div>

                    <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-primary-light text-sm font-medium mb-3">{item.company}</p>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{item.description}</p>

                    {item.tags && (
                      <div className={`flex flex-wrap gap-2 ${isLeft ? 'lg:justify-end' : ''}`}>
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-white/5 text-xs text-slate-400 font-mono"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
