import { motion } from 'framer-motion';
import { ExternalLink, Star, GitFork, Eye } from 'lucide-react';
import { GitHubIcon } from './icons';

const projects = [
  {
    title: 'DevFlow',
    description: 'A modern developer workflow management tool built with Next.js and TypeScript. Features include project tracking, code review automation, and team collaboration.',
    image: 'https://images.pexels.com/photos/34803969/pexels-photo-34803969.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    stars: 234,
    forks: 45,
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'hover:border-blue-500/30',
  },
  {
    title: 'AI Chat Interface',
    description: 'An open-source AI chat interface with streaming responses, conversation management, and custom model support. Built with React and deployed on GitHub Pages.',
    image: 'https://images.pexels.com/photos/34212916/pexels-photo-34212916.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['React', 'OpenAI API', 'Tailwind', 'Vite'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    stars: 567,
    forks: 89,
    color: 'from-purple-500/20 to-pink-500/20',
    borderColor: 'hover:border-purple-500/30',
  },
  {
    title: 'CloudSync',
    description: 'Real-time file synchronization service with end-to-end encryption. Features a beautiful dashboard and cross-platform support.',
    image: 'https://images.pexels.com/photos/34803973/pexels-photo-34803973.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Node.js', 'WebSocket', 'Docker', 'AWS'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    stars: 189,
    forks: 32,
    color: 'from-green-500/20 to-emerald-500/20',
    borderColor: 'hover:border-green-500/30',
  },
  {
    title: 'React Component Library',
    description: 'A comprehensive UI component library for React with TypeScript support, dark mode, and full accessibility. Used by 500+ developers.',
    tags: ['React', 'TypeScript', 'Storybook', 'Jest'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    stars: 412,
    forks: 67,
    color: 'from-orange-500/20 to-red-500/20',
    borderColor: 'hover:border-orange-500/30',
  },
  {
    title: 'Portfolio Template',
    description: 'The very template powering this site! A modern, responsive developer portfolio designed for GitHub Pages deployment.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com',
    demo: '#',
    stars: 156,
    forks: 28,
    color: 'from-indigo-500/20 to-violet-500/20',
    borderColor: 'hover:border-indigo-500/30',
  },
  {
    title: 'CLI Task Manager',
    description: 'A powerful command-line task manager with beautiful terminal UI, project boards, and Git integration. Published on npm.',
    tags: ['Node.js', 'CLI', 'npm', 'TypeScript'],
    github: 'https://github.com',
    stars: 98,
    forks: 15,
    color: 'from-cyan-500/20 to-teal-500/20',
    borderColor: 'hover:border-cyan-500/30',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[128px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-primary-light tracking-wider uppercase mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Featured{' '}
            <span className="gradient-text">projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            A selection of projects I've built and deployed, all available on GitHub
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group rounded-2xl bg-white/[0.02] border border-white/5 ${project.borderColor} overflow-hidden transition-all duration-500 hover:bg-white/[0.04] hover:shadow-xl hover:shadow-black/20 hover:-translate-y-1`}
            >
              {/* Project Image */}
              {project.image && (
                <div className="relative h-44 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-60`} />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-transparent to-transparent" />
                  
                  {/* Overlay Actions */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-colors"
                    >
                      <GitHubIcon className="w-4 h-4" />
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="p-6">
                {!project.image && (
                  <div className={`w-full h-2 rounded-full bg-gradient-to-r ${project.color} mb-4`} />
                )}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-light transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white/5 text-xs text-slate-400 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats & Links */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-4 text-slate-500">
                    <span className="flex items-center gap-1 text-xs">
                      <Star className="w-3.5 h-3.5" />
                      {project.stars}
                    </span>
                    <span className="flex items-center gap-1 text-xs">
                      <GitFork className="w-3.5 h-3.5" />
                      {project.forks}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-white transition-colors"
                    >
                      <GitHubIcon className="w-4 h-4" />
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-500 hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 hover:border-white/20 transition-all"
          >
            <GitHubIcon className="w-5 h-5" />
            View All Repositories
            <Eye className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
