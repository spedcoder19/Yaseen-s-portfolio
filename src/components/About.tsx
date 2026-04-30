import { motion } from 'framer-motion';
import { Code2, Zap, Globe, Sparkles } from 'lucide-react';

const skills = [
  { name: "React", icon: "⚛️" },
  { name: "Next.js", icon: "▲" },
  { name: "Node.js", icon: "🟢" },
  { name: "FastAPI", icon: "⚡" },
  { name: "TypeScript", icon: "📘" },
  { name: "Supabase", icon: "🗄️" },
  { name: "Convex", icon: "🔷" },
  { name: "Clerk", icon: "🔐" },
  { name: "n8n", icon: "⚙️" },
  { name: "Vercel", icon: "▲" },
  { name: "Netlify", icon: "🌐" },
  { name: "Render", icon: "🚀" },
  { name: "Tailwind CSS", icon: "🎨" },
];

const highlights = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description: "Building complete web applications from frontend to backend",
  },
  {
    icon: Zap,
    title: "Workflow Automation",
    description: "Automating business processes and tasks with n8n",
  },
  {
    icon: Globe,
    title: "Scalable Solutions",
    description: "Creating products that grow with your user base",
  },
  {
    icon: Sparkles,
    title: "Clean Code",
    description: "Writing maintainable, well-documented code",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

const About = () => {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-96 bg-secondary/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/2 h-64 bg-primary/5 blur-3xl" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-secondary bg-secondary/10 rounded-full border border-secondary/20">
            About
          </span>
          <h2 className="section-title">
            About <span className="gradient-text-primary">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass-card p-8 space-y-6">
              <p className="text-lg text-foreground/90 leading-relaxed">
                I'm a passionate <span className="text-primary font-semibold">Full Stack Developer & Automation Expert</span> currently 
                in my third semester of Computer Science. I love building scalable web apps and streamlining processes with intelligent workflows.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I have over a year of experience with <span className="text-primary font-medium">n8n</span>, where I've built powerful automations including a bulk lead qualifier, a lead generation workflow for a US solar company, a LinkedIn post generator, an automated CRM data enrichment pipeline, and an AI-powered customer onboarding sequence.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My journey in web development has also led me to work with modern technologies like React, Next.js, 
                Node.js, and FastAPI. I believe in writing clean code and creating products that deliver real value to users.
              </p>
            </div>

            {/* Highlights Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/30 transition-colors duration-300"
                >
                  <highlight.icon className="w-6 h-6 text-primary mb-2" />
                  <h4 className="font-semibold text-sm mb-1">{highlight.title}</h4>
                  <p className="text-xs text-muted-foreground">{highlight.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold font-display text-center lg:text-left">
              Tech Stack
            </h3>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="skill-badge"
                >
                  <span>{skill.icon}</span>
                  <span>{skill.name}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-center p-4 rounded-xl bg-primary/10 border border-primary/20"
              >
                <div className="text-3xl font-bold text-primary mb-1">3+</div>
                <div className="text-xs text-muted-foreground">Live Projects</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="text-center p-4 rounded-xl bg-secondary/10 border border-secondary/20"
              >
                <div className="text-3xl font-bold text-secondary mb-1">12+</div>
                <div className="text-xs text-muted-foreground">Technologies</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="text-center p-4 rounded-xl bg-muted/50 border border-border/50"
              >
                <div className="text-3xl font-bold text-foreground mb-1">3rd</div>
                <div className="text-xs text-muted-foreground">Semester CS</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
