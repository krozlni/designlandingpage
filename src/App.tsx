/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef, ReactNode } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, ChevronUp, Mail, MapPin, ArrowRight, Github, Linkedin, Instagram } from 'lucide-react';
import Lenis from 'lenis';
import { cn } from '@/src/lib/utils';

// --- Custom Cursor Component ---
const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-4 h-4 rounded-full bg-[#0058bc] mix-blend-difference pointer-events-none z-[9999] hidden md:block gpu"
      animate={{
        x: mousePos.x - 8,
        y: mousePos.y - 8,
        scale: isClicking ? 0.8 : isHovering ? 4 : 1,
        opacity: 1,
      }}
      transition={{ type: 'spring', damping: 30, stiffness: 300, mass: 0.5 }}
    >
      {isHovering && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-1 h-1 bg-white rounded-full" />
        </motion.div>
      )}
    </motion.div>
  );
};

// --- Liquid Fill Button ---
const LiquidButton = ({ children, className, variant = 'primary' }: { children: ReactNode, className?: string, variant?: 'primary' | 'secondary' }) => {
  return (
    <motion.button
      whileHover="hover"
      whileTap="tap"
      className={cn(
        "relative overflow-hidden px-10 py-4 rounded-xl font-bold text-sm tracking-widest uppercase transition-all duration-300 gpu",
        variant === 'primary' ? "bg-[#5d5c5b] text-white" : "bg-[#e8e8e8] text-[#1a1c1c]",
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      <motion.div
        variants={{
          hover: { y: 0 },
          tap: { scale: 0.95 }
        }}
        initial={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={cn(
          "absolute inset-0 z-0",
          variant === 'primary' ? "bg-[#0058bc]" : "bg-[#d1d1d1]"
        )}
      />
    </motion.button>
  );
};

// --- Header Component ---
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'WORK', href: '#work' },
    { name: 'ABOUT', href: '#about' },
    { name: 'SERVICES', href: '#services' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
      className={cn(
        "fixed top-0 w-full z-[100] transition-all duration-700 px-8 py-6",
        isScrolled ? "bg-white/50 backdrop-blur-[10px] py-4 shadow-[0_1px_0_rgba(0,0,0,0.05)] border-b border-black/5" : "bg-transparent"
      )}
    >
      <div className="max-w-[1920px] mx-auto flex justify-between items-center">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-xl font-black tracking-tighter text-[#1a1c1c] cursor-pointer"
        >
          CURATOR
        </motion.div>
        
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative group font-bold tracking-[0.2em] text-[10px] text-[#5e5e5e] hover:text-[#1a1c1c] transition-colors"
            >
              {link.name}
              <motion.span 
                className="absolute -bottom-1 left-0 w-full h-[2px] bg-[#0058bc] origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
              />
            </a>
          ))}
        </div>

        <LiquidButton className="px-6 py-2.5 text-[10px] rounded-lg">
          Get in Touch
        </LiquidButton>
      </div>
    </motion.nav>
  );
};

// --- Project Card Component ---
interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  index: number;
}

const ProjectCard = ({ title, category, image, index }: ProjectCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 1, delay: index * 0.15, ease: [0.215, 0.61, 0.355, 1] }}
      className={cn(
        "group cursor-pointer gpu",
        index % 2 !== 0 ? "md:mt-32" : "md:mt-0"
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#eeeeee] shadow-sm">
        <motion.img
          src={image}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-out gpu"
          whileHover={{ scale: 1.1 }}
        />
        
        {/* Overlay with sliding text */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end overflow-hidden">
          <motion.div
            initial={{ y: 100 }}
            whileHover={{ y: 0 }}
            className="w-full p-8 bg-gradient-to-t from-black/60 to-transparent"
          >
            <div className="flex items-center justify-between text-white">
              <span className="font-black tracking-[0.3em] text-[10px] uppercase">View Project</span>
              <ArrowUpRight size={20} />
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="mt-8 flex justify-between items-start">
        <div className="space-y-2">
          <h3 className="text-3xl font-black tracking-tight text-[#1a1c1c] group-hover:text-[#0058bc] transition-colors duration-300">{title}</h3>
          <span className="text-[10px] font-black tracking-[0.3em] text-[#5e5e5e] uppercase block">
            {category}
          </span>
        </div>
        <motion.div 
          whileHover={{ rotate: 45, scale: 1.1 }}
          className="w-12 h-12 rounded-full border border-[#717786]/20 flex items-center justify-center group-hover:bg-[#1a1c1c] group-hover:border-[#1a1c1c] transition-all duration-500"
        >
          <ArrowUpRight size={24} className="text-[#1a1c1c] group-hover:text-white transition-colors" />
        </motion.div>
      </div>
    </motion.div>
  );
};

// --- Main App Component ---
export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 800);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const projects = [
    {
      title: "Aether Studio",
      category: "Brand Identity & Digital",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200",
    },
    {
      title: "Luminal UI",
      category: "Product Design",
      image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200",
    },
    {
      title: "The Monolith",
      category: "Editorial Web",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    },
    {
      title: "Vogue Digital",
      category: "E-Commerce Experience",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200",
    },
  ];

  return (
    <div className="relative overflow-x-hidden bg-[#f9f9f9] selection:bg-[#0058bc] selection:text-white font-sans">
      <CustomCursor />
      <Header />
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#0058bc] origin-left z-[101]"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-8 pt-20 text-center overflow-hidden">
        <div className="max-w-[1440px] w-full mx-auto grid grid-cols-12 gap-8">
          <div className="col-span-12">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.215, 0.61, 0.355, 1] }}
            >
              <h1 className="text-7xl md:text-[140px] font-black tracking-[-0.06em] leading-[0.8] text-[#1a1c1c] mb-12 text-balance gpu">
                Crafting Digital<br />
                <span className="text-[#0058bc]">Experiences</span>
              </h1>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="text-xl md:text-2xl text-[#414755] font-medium leading-relaxed max-w-3xl mx-auto mb-16 text-balance gpu"
            >
              A multidisciplinary designer focusing on high-end editorial digital experiences, building interfaces that bridge the gap between art and utility.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-8 justify-center gpu"
            >
              <LiquidButton>View Projects</LiquidButton>
              <LiquidButton variant="secondary">Our Process</LiquidButton>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 gpu"
        >
          <span className="text-[10px] font-black tracking-[0.4em] uppercase opacity-40">Scroll</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#1a1c1c] to-transparent opacity-20" />
        </motion.div>
      </section>

      {/* Selected Works Section */}
      <section id="work" className="px-8 py-40 max-w-[1920px] mx-auto overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-12 gap-8 mb-24 items-end">
            <div className="col-span-12 md:col-span-8 space-y-4">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-[10px] font-black tracking-[0.4em] text-[#0058bc] uppercase block"
              >
                Portfolio
              </motion.span>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-[#1a1c1c]">Selected Works</h2>
            </div>
            <div className="col-span-12 md:col-span-4 flex md:justify-end">
              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 text-xs font-black tracking-[0.2em] uppercase text-[#5e5e5e] cursor-pointer group"
              >
                Explore All <ArrowRight size={20} className="group-hover:text-[#0058bc] transition-colors" />
              </motion.div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-8 md:gap-x-20 md:gap-y-32">
            {projects.map((project, idx) => (
              <div key={project.title} className="col-span-12 md:col-span-6">
                <ProjectCard {...project} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-[#f3f3f4] px-8 py-48 overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-12 gap-16 lg:gap-24 items-start">
          <div className="col-span-12 lg:col-span-7">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[10px] font-black tracking-[0.4em] text-[#0058bc] uppercase block mb-12"
            >
              About Me
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tight text-[#1a1c1c] mb-16 leading-[1.05]">
              I believe that design should feel invisible yet indispensable.
            </h2>
            <div className="space-y-10 text-[#414755] font-medium leading-relaxed text-2xl max-w-2xl">
              <p>With over a decade of experience in the digital space, I've had the privilege of working with global brands and agile startups to translate complex ideas into intuitive, high-end interfaces.</p>
              <p>My approach is rooted in structural minimalism and editorial pacing. I treat every project as a unique narrative, ensuring that the brand's voice is amplified through every pixel, transition, and micro-interaction.</p>
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
            className="col-span-12 lg:col-span-5 bg-white p-12 md:p-20 rounded-3xl shadow-2xl border border-[#e2e2e2]/50 gpu"
          >
            <h3 className="text-[10px] font-black tracking-[0.4em] text-[#1a1c1c] uppercase mb-12">Expertise</h3>
            <ul className="space-y-10">
              {['Art Direction', 'UX Strategy', 'Interface Design', 'Brand Systems', 'Motion Graphics'].map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="flex items-center gap-8 group cursor-default"
                >
                  <div className="w-3 h-3 rounded-full bg-[#0058bc] group-hover:scale-[2.5] transition-transform duration-500 ease-out" />
                  <span className="text-3xl font-black tracking-tight text-[#1a1c1c]">{item}</span>
                </motion.li>
              ))}
            </ul>
            <div className="mt-20 pt-20 border-t border-[#e2e2e2]">
              <h3 className="text-[10px] font-black tracking-[0.4em] text-[#1a1c1c] uppercase mb-6">Availability</h3>
              <p className="text-[#414755] font-bold text-xl">Currently accepting new projects for Q3 2024.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="px-8 py-48 max-w-[1920px] mx-auto overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.215, 0.61, 0.355, 1] }}
            className="bg-[#1a1c1c] rounded-[3rem] p-12 md:p-28 flex flex-col lg:flex-row justify-between items-center gap-20 text-white overflow-hidden relative gpu"
          >
            <div className="z-10 text-center lg:text-left">
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-10 leading-[0.9]">Let's craft your<br />next story.</h2>
              <p className="text-2xl opacity-70 max-w-xl mb-16 font-medium leading-relaxed">Reach out today to discuss how we can elevate your digital presence through curated design.</p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#1a1c1c] px-20 py-8 rounded-2xl font-black text-sm tracking-[0.3em] uppercase hover:bg-[#0058bc] hover:text-white transition-all duration-500 shadow-2xl"
              >
                Inquire Now
              </motion.button>
            </div>
            
            <div className="w-full lg:w-1/3 flex flex-col gap-8 z-10">
              <motion.div 
                whileHover={{ x: 10 }}
                className="bg-white/5 backdrop-blur-3xl p-10 rounded-3xl border border-white/10 group hover:bg-white/10 transition-all duration-500"
              >
                <span className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] mb-6 opacity-40">
                  <MapPin size={14} /> Office
                </span>
                <p className="text-3xl font-black tracking-tight">New York, NY</p>
              </motion.div>
              <motion.div 
                whileHover={{ x: 10 }}
                className="bg-white/5 backdrop-blur-3xl p-10 rounded-3xl border border-white/10 group hover:bg-white/10 transition-all duration-500"
              >
                <span className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] mb-6 opacity-40">
                  <Mail size={14} /> Email
                </span>
                <p className="text-3xl font-black tracking-tight">studio@curator.com</p>
              </motion.div>
            </div>
            
            {/* Animated background blob */}
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -right-60 -bottom-60 w-[800px] h-[800px] bg-[#0058bc] blur-[180px] opacity-20 rounded-full" 
            />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-[#e2e2e2] py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 flex flex-col items-center gap-16">
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="text-3xl font-black tracking-tighter text-[#1a1c1c] cursor-pointer"
          >
            CURATOR
          </motion.div>
          
          <div className="flex flex-wrap justify-center gap-16">
            {[
              { name: 'LinkedIn', icon: <Linkedin size={16} /> },
              { name: 'Instagram', icon: <Instagram size={16} /> },
              { name: 'Dribbble', icon: <Github size={16} /> },
              { name: 'Email', icon: <Mail size={16} /> }
            ].map((social) => (
              <a
                key={social.name}
                href="#"
                className="flex items-center gap-3 text-[10px] font-black tracking-[0.4em] uppercase text-[#5e5e5e] hover:text-[#0058bc] transition-all duration-300 group"
              >
                <span className="group-hover:scale-125 transition-transform">{social.icon}</span>
                {social.name}
              </a>
            ))}
          </div>
          
          <div className="text-[10px] font-black tracking-[0.4em] uppercase text-[#5e5e5e] opacity-30 mt-12">
            © 2024 THE DIGITAL CURATOR. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 50 }}
            transition={{ type: 'spring', damping: 15, stiffness: 200 }}
            whileHover={{ y: -8, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-12 right-12 w-16 h-16 bg-[#1a1c1c] text-white rounded-full flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-[100] group overflow-hidden gpu"
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronUp size={28} />
            </motion.div>
            <div className="absolute inset-0 bg-[#0058bc] translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-10" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

