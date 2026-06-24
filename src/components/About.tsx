import { motion } from 'framer-motion';
import { Code2, Coffee, Rocket, Users, Calendar, Download } from 'lucide-react';

const stats = [
  { icon: Code2, value: '50+', label: 'Projects Built' },
  { icon: Users, value: '1.2K', label: 'GitHub Followers' },
  { icon: Coffee, value: '3K+', label: 'Commits This Year' },
  { icon: Rocket, value: '15+', label: 'Open Source Repos' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-50" />
      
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
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Turning ideas into{' '}
            <span className="gradient-text">digital reality</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            A passionate developer who loves building things for the web
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Terminal Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="gradient-border p-0 overflow-hidden">
              {/* Terminal Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#0f172a] border-b border-white/5">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs text-slate-500 font-mono ml-2">about-me.ts</span>
              </div>
              
              {/* Terminal Content */}
              <div className="p-6 font-mono text-sm leading-relaxed bg-[#0f172a]">
                <p className="text-slate-500">{'// Who am I?'}</p>
                <p className="mt-2">
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-blue-300">developer</span>{' '}
                  <span className="text-white">=</span>{' '}
                  <span className="text-yellow-300">{'{'}</span>
                </p>
                <p className="ml-4">
                  <span className="text-green-300">name</span>
                  <span className="text-white">:</span>{' '}
                  <span className="text-amber-300">"Alex Chen"</span>
                  <span className="text-white">,</span>
                </p>
                <p className="ml-4">
                  <span className="text-green-300">role</span>
                  <span className="text-white">:</span>{' '}
                  <span className="text-amber-300">"Full Stack Developer"</span>
                  <span className="text-white">,</span>
                </p>
                <p className="ml-4">
                  <span className="text-green-300">experience</span>
                  <span className="text-white">:</span>{' '}
                  <span className="text-amber-300">"5+ years"</span>
                  <span className="text-white">,</span>
                </p>
                <p className="ml-4">
                  <span className="text-green-300">loves</span>
                  <span className="text-white">:</span>{' '}
                  <span className="text-yellow-300">[</span>
                </p>
                <p className="ml-8">
                  <span className="text-amber-300">"React"</span>
                  <span className="text-white">,</span>{' '}
                  <span className="text-amber-300">"TypeScript"</span>
                  <span className="text-white">,</span>
                </p>
                <p className="ml-8">
                  <span className="text-amber-300">"Node.js"</span>
                  <span className="text-white">,</span>{' '}
                  <span className="text-amber-300">"Open Source"</span>
                </p>
                <p className="ml-4">
                  <span className="text-yellow-300">]</span>
                  <span className="text-white">,</span>
                </p>
                <p className="ml-4">
                  <span className="text-green-300">motto</span>
                  <span className="text-white">:</span>{' '}
                  <span className="text-amber-300">"Ship fast, iterate faster"</span>
                </p>
                <p>
                  <span className="text-yellow-300">{'}'}</span>
                  <span className="text-white">;</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right - Bio */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-slate-300 text-lg leading-relaxed">
              I'm a full-stack developer with 5+ years of experience building web applications
              that are fast, accessible, and delightful to use. I specialize in the React
              ecosystem and love working with TypeScript.
            </p>
            <p className="text-slate-400 leading-relaxed">
              When I'm not coding, you'll find me contributing to open-source projects,
              writing technical blog posts, or exploring new technologies. I believe in
              continuous learning and sharing knowledge with the community.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I deploy my projects on GitHub Pages and maintain an active presence in the
              developer community. Currently exploring AI/ML integration in web applications
              and building developer tools.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 text-slate-400">
                <Calendar className="w-4 h-4 text-primary-light" />
                <span className="text-sm">Started coding in 2019</span>
              </div>
              <a
                href="#contact"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary/10 border border-primary/20 text-primary-light text-sm font-medium hover:bg-primary/20 transition-all"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="text-center p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary/20 hover:bg-primary/5 transition-all duration-300 group"
            >
              <stat.icon className="w-6 h-6 text-primary-light mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
