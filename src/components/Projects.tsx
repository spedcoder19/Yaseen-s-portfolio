import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

// Import project screenshots
import transcriptorImg from '@/assets/project-transcriptor.png';
import footballhdImg from '@/assets/project-footballhd.png';
import directorysubmitImg from '@/assets/project-directorysubmit.png';
import solarleadgenImg from '@/assets/project-solarleadgen.png';

interface Project {
  id: number;
  name: string;
  description: string;
  link: string;
  techStack: string[];
  image: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    name: "Transcriptor.pro",
    description: "An AI-powered service that automatically transcribes audio and video files into searchable, editable text, featuring smart highlights and multi-language translation.",
    link: "https://transcriptor.pro",
    techStack: ["React", "Next.js", "FastAPI", "Supabase"],
    image: transcriptorImg,
    featured: true,
  },
  {
    id: 2,
    name: "FootballHD",
    description: "A platform for football fans to download high-definition (1080p) full matches and highlights from major leagues like the Premier League and Champions League.",
    link: "https://matchstream-hub-main.vercel.app",
    techStack: ["React", "Next.js", "Node.js", "Vercel"],
    image: footballhdImg,
    featured: true,
  },
  {
    id: 3,
    name: "DirectorySubmit",
    description: "A service that manually submits Software-as-a-Service (SaaS) products to over 120 startup directories, helping founders save time on marketing outreach.",
    link: "https://aiutility.shop",
    techStack: ["React", "Next.js", "Supabase", "Clerk"],
    image: directorysubmitImg,
  },
  {
    id: 4,
    name: "Bulk Lead Qualifier",
    description: "An n8n automation workflow that automatically evaluates and scores incoming leads from multiple channels based on predefined criteria, reducing manual review time.",
    link: "#",
    techStack: ["n8n", "OpenAI", "Webhooks"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Solar Company Lead Gen",
    description: "A tailored lead generation workflow for a US solar company that captures prospects, verifies data, and synchronizes with the sales CRM in real-time.",
    link: "#",
    techStack: ["n8n", "CRM API", "Twilio"],
    image: solarleadgenImg,
  },
  {
    id: 6,
    name: "LinkedIn Post Generator",
    description: "An automated system that curates industry news, generates engaging LinkedIn posts using AI, and schedules them for optimal posting times.",
    link: "#",
    techStack: ["n8n", "LinkedIn API", "ChatGPT"],
    image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    name: "CRM Data Enrichment",
    description: "A pipeline that automatically enriches new CRM contacts with company details, social profiles, and industry data scraped from public sources.",
    link: "#",
    techStack: ["n8n", "Clearbit", "API"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    name: "AI Customer Onboarding",
    description: "An intelligent onboarding sequence that sends personalized welcome emails and resources based on user behavior and initial sign-up responses.",
    link: "#",
    techStack: ["n8n", "SendGrid", "AI"],
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

const Projects = () => {
  return (
    <section id="projects" className="relative py-24 lg:py-32">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-1/2 h-96 bg-primary/5 blur-3xl -translate-y-1/2" />
      
      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
            Portfolio
          </span>
          <h2 className="section-title">
            My <span className="gradient-text-primary">Projects</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are some of the projects I've built. Each one was designed to solve real problems 
            and deliver value to users.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {projects.map((project) => (
            <motion.a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={cardVariants}
              className="project-card group block"
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {/* Project Image */}
              <div className="relative h-48 lg:h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                
                {/* External Link Icon */}
                <div className="absolute top-4 right-4 p-2 rounded-full bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-4 h-4 text-primary" />
                </div>

                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 left-4 px-3 py-1 text-xs font-medium text-primary bg-primary/20 backdrop-blur-sm rounded-full border border-primary/30">
                    Featured
                  </div>
                )}
              </div>

              {/* Project Info */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold font-display group-hover:text-primary transition-colors duration-300 flex items-center gap-2">
                  {project.name}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
