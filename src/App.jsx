import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Code2, Cpu, Layout, GraduationCap, 
  Phone, ArrowUpRight, Calendar, User, 
  Github, Linkedin, ChevronDown 
} from 'lucide-react';

// --- Constants & Data ---
const IMAGES = ["/me.jpg", "/me2.png", "/me3.png"];

const PROJECTS = [
  { 
    title: "FISHCAST", 
    desc: "A Fish Stock Market System with Price Forecasting using ARIMA model.", 
    tag: "Mobile App", 
    image: "/fishcast.png", 
    tech: ["Python", "ARIMA", "Mobile/Web"] 
  },
  { 
    title: "LNSC Inventory System", 
    desc: "Inventory Management System optimized for organizational efficiency and documentation.", 
    tag: "System Design", 
    image: "/inventory.png", 
    tech: ["PHP", "MySQL", "UI/UX"] 
  }
];

const SKILLS = [
  { name: "Web Development", tools: "HTML, CSS, PHP, MySQL", icon: <Code2 className="text-[#10b981] size-10" /> },
  { name: "IT Fundamentals", tools: "System Analysis & Logic", icon: <Cpu className="text-[#10b981] size-10" /> },
  { name: "Professional", tools: "Communication & Organization", icon: <Layout className="text-[#10b981] size-10" /> }
];

// --- Sub-Components ---

const MeshBackground = () => (
  <div className="fixed inset-0 -z-20 bg-black overflow-hidden pointer-events-none">
    {/* Satin Strand 1 */}
    <motion.div
      animate={{
        x: [-100, 200, -100],
        y: [-100, 100, -100],
        rotate: [0, 20, 0],
        scaleX: [1, 1.5, 1],
        scaleY: [1, 0.8, 1],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -top-[10%] -left-[10%] w-[140%] h-[60%] rounded-[100%] blur-[120px] opacity-50"
      style={{ background: 'radial-gradient(circle, rgba(16, 185, 129, 0.45) 0%, rgba(6, 78, 59, 0) 70%)' }} 
    />

    {/* Satin Strand 2 */}
    <motion.div
      animate={{
        x: [100, -200, 100],
        y: [100, -100, 100],
        rotate: [0, -15, 0],
        scaleX: [1, 1.3, 1],
        scaleY: [1, 1.6, 1],
      }}
      transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      className="absolute -bottom-[20%] -right-[10%] w-[130%] h-[70%] rounded-[100%] blur-[150px] opacity-40"
      style={{ background: 'radial-gradient(circle, rgba(52, 211, 153, 0.35) 0%, rgba(20, 83, 45, 0) 80%)' }}
    />

    {/* Satin Sheen Highlight */}
    <motion.div
      animate={{ opacity: [0.1, 0.4, 0.1], x: [-500, 500, -500] }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="absolute top-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#10b981]/60 to-transparent blur-[100px]"
    />
  </div>
);

const Slideshow = () => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % IMAGES.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full bg-zinc-900">
      <AnimatePresence mode="wait">
        <motion.img
          key={IMAGES[index]}
          src={IMAGES[index]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
    </div>
  );
};

const ProjectSlideshow = ({ title, desc, tag, image }) => {
  const [showImage, setShowImage] = useState(false);
  useEffect(() => {
    const timer = setInterval(() => setShowImage((prev) => !prev), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[400px] w-full flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        {!showImage ? (
          <motion.div key="text" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.8 }} className="p-12 text-center">
            <span className="text-xs font-black tracking-[0.4em] text-[#10b981] uppercase italic block mb-6">{tag}</span>
            <h3 className="text-6xl font-black text-white mb-6 tracking-tighter uppercase leading-none">{title}</h3>
            <p className="text-slate-300 italic text-xl font-medium leading-relaxed max-w-md mx-auto">{desc}</p>
          </motion.div>
        ) : (
          <motion.div key="image" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.8 }} className="absolute inset-0 w-full h-full">
            <img src={image} alt={title} className="w-full h-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Section = ({ children, id, title }) => (
  <motion.section
    id={id}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={{
      hidden: { opacity: 0, y: 30 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    }}
    className="py-24 px-6 max-w-7xl mx-auto"
  >
    {title && (
      <h2 className="text-5xl font-black mb-16 text-white flex items-center gap-6 uppercase italic tracking-tighter">
        <span className="w-16 h-1.5 bg-[#10b981]" /> {title}
      </h2>
    )}
    {children}
  </motion.section>
);

export default function App() {
  return (
    <div className="text-slate-200 min-h-screen font-sans selection:bg-[#10b981]/40 relative bg-transparent">
      <MeshBackground />
      
      <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
          <span className="font-black text-3xl tracking-tighter text-white uppercase">
            JIHAY <span className="text-[#10b981] italic">K.</span>
          </span>
          <div className="space-x-12 text-xs font-bold uppercase tracking-[0.3em] hidden md:flex text-slate-300">
            {['About', 'Skills', 'Projects', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#10b981] transition-all duration-300">{item}</a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center px-6 max-w-7xl mx-auto pt-20 relative">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          
          <h1 className="text-7xl md:text-[9rem] font-black mb-8 text-white leading-[0.85] tracking-[-0.05em] uppercase">
            HOLA & <br /> 
            <span className="text-[#10b981] italic">WELCOME!</span>
          </h1>
          <p className="text-2xl md:text-3xl text-slate-300 max-w-3xl mb-14 leading-relaxed font-semibold">
            This is my Portfolio website. Feel free to browse to know me more.
          </p>
          
          <div className="flex flex-wrap items-center gap-10">
            <motion.a 
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#10b981] text-black px-12 py-6 rounded-full font-black uppercase tracking-widest italic flex items-center gap-4 shadow-[0_0_40px_rgba(16,185,129,0.3)] text-xl"
            >
              View My Work <ArrowUpRight size={28} strokeWidth={3} />
            </motion.a>
            
            <div className="flex gap-8 text-slate-400">
              <motion.a whileHover={{ y: -5, color: '#10b981' }} href="https://github.com/KimJihay" target="_blank" rel="noopener noreferrer">
                <Github size={36} />
              </motion.a>
              <motion.a whileHover={{ y: -5, color: '#10b981' }} href="https://www.linkedin.com/in/jihay-kimberly-a4a8793b0" target="_blank" rel="noopener noreferrer">
                <Linkedin size={36} />
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-slate-500"
        >
          <span className="text-[12px] uppercase font-bold tracking-[0.5em]">Scroll</span>
          <ChevronDown size={24} className="text-[#10b981]" />
        </motion.div>
      </section>

{/* About Section */}
      <Section id="about" title="WHO AM I?">
        {/* Changed to md:grid-cols-2 for a tighter 50/50 balance */}
        <div className="grid md:grid-cols-2 gap-8 items-center mt-12"> 
          
          {/* Left Side: Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-6xl font-black text-white uppercase tracking-tighter leading-none">
                I'm Jihay Kimberly.
              </h3>
              <p className="text-xl leading-relaxed font-medium text-slate-300 max-w-lg">
                I demonstrate strong communication, problem-solving, and organizational skills. 
                Currently based in Sinunuc, Zamboanga City.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {/* Education Card */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                className="p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md hover:border-[#10b981]/50 transition-colors"
              >
                <h3 className="flex items-center gap-3 font-black text-[#10b981] mb-2 uppercase text-xs tracking-[0.2em]">
                  <GraduationCap size={18} /> Education
                </h3>
                <p className="text-lg font-black text-white leading-tight">Western Mindanao State University</p>
                <p className="text-sm text-[#10b981] italic font-bold">BS in Information Technology (2022-Present)</p>
              </motion.div>
              
              {/* Birthday & Age Row */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  className="p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md"
                >
                  <h3 className="flex items-center gap-3 font-black text-[#10b981] mb-2 uppercase text-xs tracking-[0.2em]">
                    <Calendar size={18} /> Birthday
                  </h3>
                  <p className="text-lg font-bold text-white italic">October 16, 2003</p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  className="p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md"
                >
                  <h3 className="flex items-center gap-3 font-black text-[#10b981] mb-2 uppercase text-xs tracking-[0.2em]">
                    <User size={18} /> Age
                  </h3>
                  <p className="text-lg font-bold text-white italic">22 Years Old</p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Right Side: Photo - justify-center pulls it closer to the text */}
          <div className="flex justify-center md:justify-center"> 
            <div className="relative rounded-[4rem] overflow-hidden border-2 border-white/10 aspect-square bg-zinc-900 shadow-2xl w-full max-w-[450px]">
              <Slideshow />
            </div>
          </div>

        </div>
      </Section>

      {/* Skills Section */}
      <Section id="skills" title="TECH STACK">
        <div className="grid md:grid-cols-3 gap-12">
          {SKILLS.map((s, i) => (
            <motion.div key={i} whileHover={{ y: -15 }} className="p-14 rounded-[4rem] bg-white/5 border border-white/10 backdrop-blur-md hover:border-[#10b981] transition-all duration-500 group shadow-lg">
              <div className="mb-10 group-hover:scale-125 transition-transform duration-500">{s.icon}</div>
              <h3 className="text-4xl font-black mb-5 text-white uppercase tracking-tighter">{s.name}</h3>
              <p className="text-xl text-slate-400 font-semibold leading-relaxed">{s.tools}</p>
            </motion.div>
          ))}
        </div>
      </Section>

     {/* Projects Section */}
      <Section id="projects" title="WORKS">
        <div className="grid md:grid-cols-2 gap-8"> {/* Reduced gap from 20 to 10 */}
          {PROJECTS.map((p, i) => (
            <motion.div 
              key={i} 
              className="p-[1px] rounded-[3rem] bg-gradient-to-br from-[#10b981]/40 to-transparent shadow-2xl overflow-hidden"
            >
              <div className="bg-black/90 rounded-[calc(3rem-2px)] h-full flex flex-col border border-white/5 backdrop-blur-3xl">
                {/* Reduced slideshow height from 400px to 320px */}
                <div className="relative h-[320px] w-full overflow-hidden">
                  <ProjectSlideshow title={p.title} desc={p.desc} tag={p.tag} image={p.image} />
                </div>

                {/* Refined Tech Tags Area */}
                <div className="p-8 pt-0 flex flex-wrap gap-3">
                  {p.tech.map(t => (
                    <span 
                      key={t} 
                      className="text-[10px] border border-white/10 px-5 py-2 rounded-full font-black uppercase tracking-widest text-slate-400 bg-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

{/* Contact Section */}
      <Section id="contact">
        <div className="flex justify-center items-center w-full py-10"> 
          <div className="bg-[#10b981] p-12 md:p-20 rounded-[4rem] text-brand-dark shadow-[0_0_80px_rgba(16,185,129,0.25)] relative overflow-hidden group flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              className="text-5xl md:text-7xl font-black mb-10 leading-[0.85] tracking-tighter uppercase italic text-black"
            >
              START A <br /> CONVERSATION.
            </motion.h2>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6 w-full relative z-10">
              <a 
                href="mailto:kimmyjihay@gmail.com" 
                className="bg-black text-white px-8 py-4 rounded-full font-black hover:scale-105 transition-all shadow-xl flex items-center gap-4 italic text-lg w-full md:w-auto justify-center"
              >
                <Mail size={22} strokeWidth={3} /> kimmyjihay@gmail.com
              </a>
              <div className="border-[3px] border-black px-8 py-4 rounded-full font-black flex items-center gap-4 italic uppercase text-lg tracking-tighter w-full md:w-auto justify-center text-black">
                <Phone size={22} strokeWidth={3} /> 09925746941
              </div>
            </div>
          </div>
        </div>
      </Section>

      <footer className="py-24 text-center border-t border-white/10">
        <p className="text-base font-black tracking-[0.6em] uppercase text-slate-600 italic">© 2026 Jihay Kimberly | Sinunuc, Zamboanga City</p>
      </footer>
    </div>
  );
}