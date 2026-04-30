import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Linkedin, Instagram, ArrowDown } from 'lucide-react';
const subtitles = ["Full Stack Developer", "n8n Automation Expert", "CS Student", "React Enthusiast", "Problem Solver"];
const Hero = () => {
  const [currentSubtitle, setCurrentSubtitle] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  useEffect(() => {
    const currentWord = subtitles[currentSubtitle];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentWord.length) {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentSubtitle(prev => (prev + 1) % subtitles.length);
        }
      }
    }, isDeleting ? 50 : 100);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentSubtitle]);
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 animated-gradient-bg" />
      
      {/* Gradient Orbs */}
      <motion.div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" animate={{
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.5, 0.3]
    }} transition={{
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut"
    }} />
      <motion.div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" animate={{
      scale: [1.2, 1, 1.2],
      opacity: [0.3, 0.5, 0.3]
    }} transition={{
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut"
    }} />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
      backgroundImage: `
            linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)
          `,
      backgroundSize: '50px 50px'
    }} />

      {/* Content */}
      <div className="relative z-10 section-container text-center">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        ease: "easeOut"
      }} className="space-y-8">
          {/* Greeting Badge */}
          <motion.div initial={{
          opacity: 0,
          scale: 0.9
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          delay: 0.2,
          duration: 0.5
        }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Available for opportunities
          </motion.div>

          {/* Main Title */}
          <motion.h1 initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.3,
          duration: 0.8
        }} className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold font-display tracking-tight">
            Hi, I'm{' '}
            <span className="gradient-text-primary">Yaseen Qaiser</span>
          </motion.h1>

          {/* Animated Subtitle */}
          <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.5,
          duration: 0.8
        }} className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground font-medium h-10">
            <span className="typing-cursor">{displayText}</span>
          </motion.div>

          {/* Description */}
          <motion.p initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.7,
          duration: 0.8
        }} className="max-w-2xl mx-auto text-lg text-muted-foreground/80 leading-relaxed">
            I build interactive, modern web applications and design powerful automated workflows using n8n. 
            I enjoy turning ideas into scalable products and automations that save time and solve real problems.
          </motion.p>

          {/* Social Links */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.9,
          duration: 0.8
        }} className="flex items-center justify-center gap-4 pt-4">
            <a href="https://www.linkedin.com/in/yaseen-qaiser-b9070729a/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/ywsmph/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 1.1,
          duration: 0.8
        }} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <button onClick={scrollToProjects} className="btn-primary">
              View My Work
              <ArrowDown className="w-4 h-4" />
            </button>
            <a href="#about" className="btn-outline">
              About Me
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 1.5,
        duration: 1
      }} className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <motion.div animate={{
          y: [0, 10, 0]
        }} transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }} className="flex flex-col items-center gap-2 text-muted-foreground/60">
            
            
          </motion.div>
        </motion.div>
      </div>
    </section>;
};
export default Hero;