import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend',
    color: 'from-blue-500 to-cyan-400',
    borderColor: 'border-blue-500/20',
    bgColor: 'bg-blue-500/5',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 92 },
      { name: 'Next.js', level: 88 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Vue.js', level: 75 },
      { name: 'HTML/CSS', level: 98 },
    ],
  },
  {
    title: 'Backend',
    color: 'from-green-500 to-emerald-400',
    borderColor: 'border-green-500/20',
    bgColor: 'bg-green-500/5',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Python', level: 82 },
      { name: 'Express.js', level: 88 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'GraphQL', level: 78 },
    ],
  },
  {
    title: 'DevOps & Tools',
    color: 'from-purple-500 to-pink-400',
    borderColor: 'border-purple-500/20',
    bgColor: 'bg-purple-500/5',
    skills: [
      { name: 'Git & GitHub', level: 95 },
      { name: 'Docker', level: 82 },
      { name: 'CI/CD', level: 85 },
      { name: 'AWS', level: 75 },
      { name: 'Linux', level: 80 },
      { name: 'Vercel', level: 90 },
    ],
  },
];

const techStack = [
  '⚛️ React', '📘 TypeScript', '🟢 Node.js', '🐍 Python',
  '🗄️ PostgreSQL', '🍃 MongoDB', '🐳 Docker', '☁️ AWS',
  '▲ Next.js', '🎨 Tailwind', '📊 GraphQL', '🔥 Firebase',
  '⚡ Vite', '🧪 Jest', '📱 React Native', '🤖 OpenAI',
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      {/* Background blurs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-[128px]" />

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
            Skills & Tech
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            My{' '}
            <span className="gradient-text">tech stack</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: catIndex * 0.15 }}
              className={`p-6 rounded-2xl bg-white/[0.02] border ${category.borderColor} hover:bg-white/[0.04] transition-all duration-300`}
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`} />
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: catIndex * 0.1 + i * 0.05 }}
                  >
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-slate-300 font-medium">{skill.name}</span>
                      <span className="text-xs text-slate-500 font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: catIndex * 0.1 + i * 0.05 + 0.3 }}
                        className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scrolling Tech Stack */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <h3 className="text-lg font-semibold text-slate-300">Technologies I Work With</h3>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-slate-300 hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
