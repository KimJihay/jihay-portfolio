import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Code2, Cpu, Layout, GraduationCap, 
  Phone, ArrowUpRight, Calendar, User, 
  Github, Linkedin, ChevronDown, ExternalLink 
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
    title: "Educational Tour Blog", 
    desc: "An interactive educational tour blog featuring industry visits to OpenText and Hytec Power and more.", 
    tag: "Web Development", 
    image: "/Eductour.png", // Updated filename
    tech: ["React", "Framer Motion", "Tailwind"],
    link: "https://eductour-blog2026.vercel.app/"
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
  { name: "Web Development", tools: "HTML, CSS, PHP, MySQL", icon: <Code2 className="text-[#10b981] size-9" /> },
  { name: "IT Fundamentals", tools: "System Analysis & Logic", icon: <Cpu className="text-[#10b981] size-9" /> },
  { name: "Professional", tools: "Communication & Organization", icon: <Layout className="text-[#10b981] size-9" /> }
];

// --- Sub-Components ---

const MeshBackground = () => (
  <div className="fixed inset-0 -z-20 bg-black overflow-hidden pointer-events-none">
    <motion.div
      animate={{
        x: [-50, 150, -50],
        y: [-50, 50, -50],
        rotate: [0, 10, 0],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-0 left-0 w-full h-full blur-[120px] opacity-30"
      style={{ background: 'radial-gradient(circle at 20% 30%, rgba(16, 185, 129, 0.4) 0%, transparent 50%)' }} 
    />
    <motion.div
      animate={{
        x: [50, -150, 50],
        y: [50, -50, 50],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      className="absolute top-0 left-0 w-full h-full blur-[150px] opacity-20"
      style={{ background: 'radial-gradient(circle at 80% 70%, rgba(52, 211, 153, 0.3) 0%, transparent 60%)' }}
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

const Section = ({ children, id, title }) => (
  <motion.section
    id={id}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    }}
    className="py-24 px-6 max-w-6xl mx-auto"
  >
    {title && (
      <h2 className="text-4xl font-bold mb-14 text-white flex items-center gap-5 uppercase tracking-tight">
        <span className="w-12 h-1 bg-[#10b981]" /> {title}
      </h2>
    )}
    {children}
  </motion.section>
);

export default function App() {
  return (
    <div className="text-slate-200 min-h-screen font-sans selection:bg-[#10b981]/40 relative bg-black">
      <MeshBackground />
      
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <span className="font-bold text-2xl tracking-tighter text-white">
            JIHAY <span className="text-[#10b981]">KIMBERLY</span>
          </span>
          <div className="space-x-10 text-sm font-medium hidden md:flex text-slate-300">
            {['About', 'Skills', 'Projects', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#10b981] transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center px-6 max-w-6xl mx-auto pt-20 relative">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-6xl md:text-8xl font-black mb-8 text-white leading-[1.1] tracking-tight uppercase">
            HOLA & <br /> 
            <span className="text-[#10b981] italic">WELCOME!</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mb-12 leading-relaxed">
            I'm Jihay Kimberly, an IT student and developer focused on building functional, high-performance systems. Browse my work below.
          </p>
          
          <div className="flex flex-wrap items-center gap-8">
            <motion.a 
              href="#projects"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#10b981] text-black px-10 py-5 rounded-xl font-bold uppercase tracking-wider flex items-center gap-3 shadow-xl transition-all"
            >
              View Projects <ArrowUpRight size={22} />
            </motion.a>
            
            <div className="flex gap-8 text-slate-500">
              <motion.a whileHover={{ y: -3, color: '#10b981' }} href="https://github.com/KimJihay" target="_blank">
                <Github size={32} />
              </motion.a>
              <motion.a whileHover={{ y: -3, color: '#10b981' }} href="https://www.linkedin.com/in/jihay-kimberly-a4a8793b0" target="_blank">
                <Linkedin size={32} />
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-40">
          <ChevronDown size={28} className="text-[#10b981]" />
        </motion.div>
      </section>

      {/* About Section */}
      <Section id="about" title="Who Am I?">
        <div className="grid md:grid-cols-2 gap-16 items-start"> 
          <div className="space-y-8">
            <div className="space-y-5">
              <h3 className="text-4xl font-bold text-white">Full-stack IT Student</h3>
              <p className="text-lg text-slate-400 leading-relaxed">
                Currently pursuing a BS in Information Technology at WMSU. I specialize in system analysis, development, and professional records retrieval.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#10b981]/50 transition-colors">
                <div className="flex items-center gap-3 text-[#10b981] mb-2 font-bold uppercase text-xs">
                  <GraduationCap size={20} /> Education
                </div>
                <p className="text-lg font-bold text-white leading-tight">Western Mindanao State University</p>
                <p className="text-sm text-slate-400 italic">Zamboanga City, Philippines</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[#10b981] mb-2 uppercase text-[10px] font-bold flex items-center gap-2"><Calendar size={16}/> Birthday</div>
                  <p className="text-white font-bold italic">Oct 16, 2003</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[#10b981] mb-2 uppercase text-[10px] font-bold flex items-center gap-2"><User size={16}/> Age</div>
                  <p className="text-white font-bold italic">22 Years Old</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center"> 
            <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/5] bg-zinc-900 shadow-2xl w-full max-w-[400px]">
              <Slideshow />
            </div>
          </div>
        </div>
      </Section>

      {/* Skills Section */}
      <Section id="skills" title="Tech Stack">
        <div className="grid md:grid-cols-3 gap-8">
          {SKILLS.map((s, i) => (
            <motion.div key={i} whileHover={{ y: -10 }} className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:border-[#10b981] transition-all">
              <div className="mb-6">{s.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-white uppercase">{s.name}</h3>
              <p className="text-base text-slate-400 font-medium leading-relaxed">{s.tools}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects" title="Selected Works">
        <div className="grid md:grid-cols-2 gap-10">
          {PROJECTS.map((p, i) => (
            <div key={i} className="group rounded-3xl bg-white/5 border border-white/10 overflow-hidden hover:border-[#10b981]/50 transition-all">
              <div className="aspect-video relative overflow-hidden bg-zinc-900">
                <img src={p.image} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700" alt="Project" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black to-transparent">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#10b981] mb-2">{p.tag}</span>
                  <h4 className="text-3xl font-black text-white">{p.title}</h4>
                </div>
              </div>
              <div className="p-8">
                <p className="text-slate-400 mb-6 italic leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tech.map(t => (
                    <span key={t} className="text-[10px] border border-white/10 px-4 py-1.5 rounded-full font-bold uppercase text-slate-500 bg-white/5">
                      {t}
                    </span>
                  ))}
                </div>
                {p.link && (
                  <a 
                    href={p.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#10b981] uppercase tracking-widest hover:underline"
                  >
                    Live Demo <ExternalLink size={14}/>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact">
        <div className="bg-[#10b981] p-12 md:p-20 rounded-[3rem] text-black shadow-2xl relative overflow-hidden flex flex-col items-center text-center w-full">
          <h2 className="text-5xl md:text-7xl font-black mb-12 leading-[1] uppercase tracking-tighter">
            LET'S WORK <br /> TOGETHER.
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 w-full">
            <a href="mailto:kimmyjihay@gmail.com" className="bg-black text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-4 transition-transform hover:scale-105">
              <Mail size={22} /> kimmyjihay@gmail.com
            </a>
            <div className="border-2 border-black px-10 py-5 rounded-2xl font-bold flex items-center gap-4">
              <Phone size={22} /> 09925746941
            </div>
          </div>
        </div>
      </Section>

      <footer className="py-20 text-center border-t border-white/5 opacity-50 flex flex-col items-center gap-4">
        <p className="text-sm font-medium tracking-[0.2em] uppercase">© 2026 Jihay Kimberly | Zamboanga City</p>
        <a 
          href="https://eductour-blog2026.vercel.app/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[10px] font-bold text-[#10b981] uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2"
        >
          Explore the Educational Tour Blog <ExternalLink size={12}/>
        </a>
      </footer>
    </div>
  );
}