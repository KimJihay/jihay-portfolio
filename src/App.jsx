import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Code2, Cpu, Layout, GraduationCap, 
  Phone, ArrowUpRight, Calendar, User, 
  Github, Linkedin, ChevronDown, ExternalLink,
  Check, Plus, Trash2, Upload, RotateCcw, Copy, Lock
} from 'lucide-react';

// --- Default Initial Data ---
const DEFAULT_DATA = {
  profile: {
    brandFirst: "JIHAY",
    brandSecond: "KIMBERLY",
    heroLine1: "HOLA &",
    heroLine2: "WELCOME!",
    heroSubtitle: "I'm Jihay Kimberly, a BSIT graduate and developer focused on building functional, high-performance systems. Browse my work below.",
    github: "https://github.com/KimJihay",
    linkedin: "https://www.linkedin.com/in/jihay-kimberly-a4a8793b0",
    aboutTitle: "Full-stack IT Graduate",
    aboutDesc: "Bachelor of Science in Information Technology (Class of 2026) from WMSU. I specialize in system analysis, full-stack development, digital publishing, and records management.",
    school: "Western Mindanao State University",
    location: "Zamboanga City, Philippines",
    birthday: "Oct 16, 2003",
    age: "23 Years Old",
    email: "kimmyjihay@gmail.com",
    phone: "09925746941",
    footerLinkText: "Explore the Educational Tour Blog",
    footerLinkUrl: "https://eductour-blog2026.vercel.app/"
  },
  images: ["/me.jpg", "/me2.png", "/me3.png"],
  projects: [
    { 
      id: 1,
      title: "FISHCAST", 
      desc: "A Fish Stock Market System with Price Forecasting using the ARIMA model for Zamboanga City.", 
      tag: "Mobile & Web App", 
      image: "/fishcast.png", 
      tech: ["Flutter", "Python", "FastAPI", "ARIMA", "Firebase"],
      link: ""
    },
    { 
      id: 2,
      title: "Educational Tour Blog", 
      desc: "An interactive educational tour blog featuring industry visits to OpenText, Hytec Power, MMDA, and more.", 
      tag: "Web Development", 
      image: "/Eductour.png", 
      tech: ["React", "Framer Motion", "Tailwind"],
      link: "https://eductour-blog2026.vercel.app/"
    },
    { 
      id: 3,
      title: "LNSC Inventory System", 
      desc: "Inventory Management System optimized for organizational efficiency and documentation.", 
      tag: "System Design", 
      image: "/inventory.png", 
      tech: ["PHP", "MySQL", "UI/UX"],
      link: ""
    }
  ],
  skills: [
    { id: 1, name: "Web & App Development", tools: "React, Tailwind, Flutter, FastAPI, PHP, MySQL", iconType: "code" },
    { id: 2, name: "IT & Data Systems", tools: "System Analysis, ARIMA Forecasting, Firebase, Supabase", iconType: "cpu" },
    { id: 3, name: "Professional & Media", tools: "Records Retrieval, Digital Publishing, QA Testing", iconType: "layout" }
  ]
};

const STORAGE_KEY = "jihay_portfolio_data_v1";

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

const Slideshow = ({ images, isEditing, onUpload, onRemove }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1 || isEditing) return;
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % images.length), 4000);
    return () => clearInterval(timer);
  }, [images.length, isEditing]);

  useEffect(() => {
    if (index >= images.length) setIndex(0);
  }, [images.length, index]);

  const activeImage = images[index] || "/me.jpg";

  return (
    <div className="relative w-full h-full bg-zinc-900 group">
      <AnimatePresence mode="wait">
        <motion.img
          key={activeImage}
          src={activeImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
          alt="Jihay Kimberly"
        />
      </AnimatePresence>

      {/* Slide indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-[#10b981]' : 'w-1.5 bg-white/40'}`}
            />
          ))}
        </div>
      )}

      {/* Hidden Photo Management Overlay (Only visible in secret Edit Mode) */}
      {isEditing && (
        <div className="absolute inset-0 bg-black/75 backdrop-blur-sm p-4 flex flex-col justify-between z-20">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#10b981]">
              Slideshow Photos ({images.length})
            </span>
            <label className="cursor-pointer bg-[#10b981] text-black px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 hover:bg-emerald-400 transition">
              <Upload size={14} /> Add Photo
              <input type="file" accept="image/*" onChange={onUpload} className="hidden" />
            </label>
          </div>

          <div className="grid grid-cols-3 gap-2 overflow-y-auto max-h-[260px] py-2">
            {images.map((img, i) => (
              <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-white/20">
                <img src={img} alt="" className="w-full h-full object-cover" />
                {images.length > 1 && (
                  <button
                    onClick={() => onRemove(i)}
                    className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-md hover:bg-red-500"
                    title="Remove photo"
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-400 text-center">Upload JPG/PNG photos from your device</p>
        </div>
      )}
    </div>
  );
};

const Section = ({ children, id, title, action }) => (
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
      <div className="flex flex-wrap items-center justify-between gap-4 mb-14">
        <h2 className="text-4xl font-bold text-white flex items-center gap-5 uppercase tracking-tight">
          <span className="w-12 h-1 bg-[#10b981]" /> {title}
        </h2>
        {action}
      </div>
    )}
    {children}
  </motion.section>
);

export default function App() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_DATA;
    } catch {
      return DEFAULT_DATA;
    }
  });

  // Check if ?admin=true is in the URL on load; otherwise strictly hidden
  const [isEditing, setIsEditing] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === 'true';
  });

  const [copied, setCopied] = useState(false);
  const [newTechInputs, setNewTechInputs] = useState({});

  // Secret keyboard shortcut: Ctrl+Shift+E (or Cmd+Shift+E)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setIsEditing(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn("Storage limit reached. Use Export Data JSON to save permanently.", e);
    }
  }, [data]);

  // Helper to convert uploaded image file to compressed Base64 data URL
  const handleImageFile = (file, callback) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 900;
        const scale = Math.min(1, MAX_WIDTH / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        callback(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const updateProfile = (field, value) => {
    setData(prev => ({
      ...prev,
      profile: { ...prev.profile, [field]: value }
    }));
  };

  // Slideshow handlers
  const handleAddSlideshowPhoto = (e) => {
    const file = e.target.files?.[0];
    handleImageFile(file, (base64) => {
      setData(prev => ({ ...prev, images: [...prev.images, base64] }));
    });
  };

  const handleRemoveSlideshowPhoto = (idx) => {
    setData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx)
    }));
  };

  // Project handlers
  const addProject = () => {
    const newProj = {
      id: Date.now(),
      title: "New Project",
      desc: "Describe what this project does and the problem it solves.",
      tag: "Web App",
      image: "/fishcast.png",
      tech: ["React", "Tailwind"],
      link: ""
    };
    setData(prev => ({ ...prev, projects: [newProj, ...prev.projects] }));
  };

  const updateProject = (id, field, value) => {
    setData(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, [field]: value } : p)
    }));
  };

  const deleteProject = (id) => {
    setData(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id)
    }));
  };

  const handleProjectImageUpload = (id, e) => {
    const file = e.target.files?.[0];
    handleImageFile(file, (base64) => {
      updateProject(id, 'image', base64);
    });
  };

  const addTechTag = (id) => {
    const val = (newTechInputs[id] || "").trim();
    if (!val) return;
    setData(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, tech: [...p.tech, val] } : p)
    }));
    setNewTechInputs(prev => ({ ...prev, [id]: "" }));
  };

  const removeTechTag = (id, tagToRemove) => {
    setData(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, tech: p.tech.filter(t => t !== tagToRemove) } : p)
    }));
  };

  // Skills handlers
  const addSkill = () => {
    setData(prev => ({
      ...prev,
      skills: [...prev.skills, { id: Date.now(), name: "New Skill Area", tools: "Tool 1, Tool 2, Tool 3", iconType: "code" }]
    }));
  };

  const updateSkill = (id, field, value) => {
    setData(prev => ({
      ...prev,
      skills: prev.skills.map(s => s.id === id ? { ...s, [field]: value } : s)
    }));
  };

  const deleteSkill = (id) => {
    setData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.id !== id)
    }));
  };

  const renderSkillIcon = (type) => {
    if (type === "cpu") return <Cpu className="text-[#10b981] size-9" />;
    if (type === "layout") return <Layout className="text-[#10b981] size-9" />;
    return <Code2 className="text-[#10b981] size-9" />;
  };

  // Exit Edit Mode cleanly (also removes ?admin=true from URL if present)
  const exitEditMode = () => {
    setIsEditing(false);
    if (window.location.search.includes('admin=true')) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  // Export & Reset
  const handleCopyConfig = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleReset = () => {
    if (window.confirm("Reset all portfolio details and photos back to default?")) {
      localStorage.removeItem(STORAGE_KEY);
      setData(DEFAULT_DATA);
    }
  };

  const { profile, images, projects, skills } = data;

  return (
    <div className="text-slate-200 min-h-screen font-sans selection:bg-[#10b981]/40 relative bg-black">
      <MeshBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <span className="font-bold text-2xl tracking-tighter text-white">
            {profile.brandFirst} <span className="text-[#10b981]">{profile.brandSecond}</span>
          </span>
          
          <div className="space-x-10 text-sm font-medium hidden md:flex text-slate-300">
            {['About', 'Skills', 'Projects', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#10b981] transition-colors">{item}</a>
            ))}
          </div>
        </div>

        {/* Hidden Admin Bar (Only appears when unlocked via ?admin=true, Ctrl+Shift+E, or footer double-click) */}
        {isEditing && (
          <div className="bg-zinc-900/95 border-b border-[#10b981]/40 px-6 py-2.5 text-xs">
            <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
              <span className="text-[#10b981] font-bold flex items-center gap-2">
                <Lock size={13} /> Admin Edit Mode — Auto-saved locally
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={handleCopyConfig}
                  className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition"
                >
                  <Copy size={13} /> {copied ? "Copied JSON!" : "Export Data JSON"}
                </button>
                <button
                  onClick={handleReset}
                  className="bg-red-500/20 hover:bg-red-500/30 text-red-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition"
                >
                  <RotateCcw size={13} /> Reset
                </button>
                <button
                  onClick={exitEditMode}
                  className="bg-[#10b981] hover:bg-emerald-400 text-black px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 font-bold transition"
                >
                  <Check size={14} /> Done & Hide
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center px-6 max-w-6xl mx-auto pt-20 relative">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          {isEditing ? (
            <div className="space-y-4 max-w-2xl mb-8 bg-white/5 p-6 rounded-2xl border border-white/10">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#10b981]">Hero Line 1</label>
                  <input
                    value={profile.heroLine1}
                    onChange={(e) => updateProfile('heroLine1', e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-lg px-3 py-2 text-white font-bold"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#10b981]">Hero Highlight</label>
                  <input
                    value={profile.heroLine2}
                    onChange={(e) => updateProfile('heroLine2', e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-lg px-3 py-2 text-[#10b981] font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-[#10b981]">Intro Bio</label>
                <textarea
                  rows={3}
                  value={profile.heroSubtitle}
                  onChange={(e) => updateProfile('heroSubtitle', e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-lg px-3 py-2 text-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#10b981]">GitHub URL</label>
                  <input
                    value={profile.github}
                    onChange={(e) => updateProfile('github', e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-slate-300"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#10b981]">LinkedIn URL</label>
                  <input
                    value={profile.linkedin}
                    onChange={(e) => updateProfile('linkedin', e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-slate-300"
                  />
                </div>
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-6xl md:text-8xl font-black mb-8 text-white leading-[1.1] tracking-tight uppercase">
                {profile.heroLine1} <br /> 
                <span className="text-[#10b981] italic">{profile.heroLine2}</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mb-12 leading-relaxed">
                {profile.heroSubtitle}
              </p>
            </>
          )}
          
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
              <motion.a whileHover={{ y: -3, color: '#10b981' }} href={profile.github} target="_blank" rel="noreferrer">
                <Github size={32} />
              </motion.a>
              <motion.a whileHover={{ y: -3, color: '#10b981' }} href={profile.linkedin} target="_blank" rel="noreferrer">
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
              {isEditing ? (
                <>
                  <input
                    value={profile.aboutTitle}
                    onChange={(e) => updateProfile('aboutTitle', e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2 text-2xl font-bold text-white"
                  />
                  <textarea
                    rows={4}
                    value={profile.aboutDesc}
                    onChange={(e) => updateProfile('aboutDesc', e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2 text-base text-slate-300"
                  />
                </>
              ) : (
                <>
                  <h3 className="text-4xl font-bold text-white">{profile.aboutTitle}</h3>
                  <p className="text-lg text-slate-400 leading-relaxed">{profile.aboutDesc}</p>
                </>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#10b981]/50 transition-colors">
                <div className="flex items-center gap-3 text-[#10b981] mb-2 font-bold uppercase text-xs">
                  <GraduationCap size={20} /> Education
                </div>
                {isEditing ? (
                  <div className="space-y-2">
                    <input
                      value={profile.school}
                      onChange={(e) => updateProfile('school', e.target.value)}
                      className="w-full bg-black/50 border border-white/15 rounded-lg px-3 py-1.5 text-white font-bold"
                    />
                    <input
                      value={profile.location}
                      onChange={(e) => updateProfile('location', e.target.value)}
                      className="w-full bg-black/50 border border-white/15 rounded-lg px-3 py-1 text-sm text-slate-300"
                    />
                  </div>
                ) : (
                  <>
                    <p className="text-lg font-bold text-white leading-tight">{profile.school}</p>
                    <p className="text-sm text-slate-400 italic">{profile.location}</p>
                  </>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[#10b981] mb-2 uppercase text-[10px] font-bold flex items-center gap-2">
                    <Calendar size={16}/> Birthday
                  </div>
                  {isEditing ? (
                    <input
                      value={profile.birthday}
                      onChange={(e) => updateProfile('birthday', e.target.value)}
                      className="w-full bg-black/50 border border-white/15 rounded-lg px-2 py-1 text-white font-bold text-sm"
                    />
                  ) : (
                    <p className="text-white font-bold italic">{profile.birthday}</p>
                  )}
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[#10b981] mb-2 uppercase text-[10px] font-bold flex items-center gap-2">
                    <User size={16}/> Age
                  </div>
                  {isEditing ? (
                    <input
                      value={profile.age}
                      onChange={(e) => updateProfile('age', e.target.value)}
                      className="w-full bg-black/50 border border-white/15 rounded-lg px-2 py-1 text-white font-bold text-sm"
                    />
                  ) : (
                    <p className="text-white font-bold italic">{profile.age}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center"> 
            <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/5] bg-zinc-900 shadow-2xl w-full max-w-[400px]">
              <Slideshow 
                images={images} 
                isEditing={isEditing}
                onUpload={handleAddSlideshowPhoto}
                onRemove={handleRemoveSlideshowPhoto}
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Skills Section */}
      <Section 
        id="skills" 
        title="Tech Stack"
        action={isEditing && (
          <button
            onClick={addSkill}
            className="bg-[#10b981] text-black px-4 py-2 rounded-xl text-xs font-bold uppercase flex items-center gap-2 hover:bg-emerald-400 transition"
          >
            <Plus size={16} /> Add Skill Card
          </button>
        )}
      >
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((s) => (
            <motion.div key={s.id} whileHover={{ y: isEditing ? 0 : -10 }} className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:border-[#10b981] transition-all relative">
              {isEditing && (
                <button
                  onClick={() => deleteSkill(s.id)}
                  className="absolute top-4 right-4 text-red-400 hover:text-red-300 bg-red-500/10 p-2 rounded-lg"
                  title="Delete Skill"
                >
                  <Trash2 size={16} />
                </button>
              )}
              <div className="mb-6">{renderSkillIcon(s.iconType)}</div>
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    value={s.name}
                    onChange={(e) => updateSkill(s.id, 'name', e.target.value)}
                    className="w-full bg-black/50 border border-white/15 rounded-lg px-3 py-1.5 text-lg font-bold text-white uppercase"
                  />
                  <textarea
                    rows={2}
                    value={s.tools}
                    onChange={(e) => updateSkill(s.id, 'tools', e.target.value)}
                    className="w-full bg-black/50 border border-white/15 rounded-lg px-3 py-1.5 text-sm text-slate-300"
                  />
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold mb-3 text-white uppercase">{s.name}</h3>
                  <p className="text-base text-slate-400 font-medium leading-relaxed">{s.tools}</p>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Projects Section */}
      <Section 
        id="projects" 
        title="Selected Works"
        action={isEditing && (
          <button
            onClick={addProject}
            className="bg-[#10b981] text-black px-4 py-2.5 rounded-xl text-xs font-bold uppercase flex items-center gap-2 hover:bg-emerald-400 transition shadow-lg"
          >
            <Plus size={16} /> Add New Project
          </button>
        )}
      >
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((p) => (
            <div key={p.id} className="group rounded-3xl bg-white/5 border border-white/10 overflow-hidden hover:border-[#10b981]/50 transition-all relative">
              {isEditing && (
                <button
                  onClick={() => deleteProject(p.id)}
                  className="absolute top-4 right-4 z-30 bg-red-600 text-white p-2 rounded-xl shadow-lg hover:bg-red-500"
                  title="Delete Project"
                >
                  <Trash2 size={16} />
                </button>
              )}

              <div className="aspect-video relative overflow-hidden bg-zinc-900">
                <img 
                  src={p.image} 
                  className={`w-full h-full object-cover transition-opacity duration-700 ${isEditing ? 'opacity-40' : 'opacity-60 group-hover:opacity-100'}`} 
                  alt={p.title} 
                />
                
                {isEditing && (
                  <label className="absolute top-4 left-4 z-30 cursor-pointer bg-black/80 hover:bg-black text-[#10b981] border border-[#10b981]/40 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2">
                    <Upload size={14} /> Change Cover Photo
                    <input type="file" accept="image/*" onChange={(e) => handleProjectImageUpload(p.id, e)} className="hidden" />
                  </label>
                )}

                <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black via-black/40 to-transparent">
                  {isEditing ? (
                    <div className="space-y-2 z-20">
                      <input
                        value={p.tag}
                        onChange={(e) => updateProject(p.id, 'tag', e.target.value)}
                        placeholder="Category Tag"
                        className="bg-black/70 border border-white/20 rounded px-2.5 py-1 text-[11px] uppercase font-bold text-[#10b981] w-48"
                      />
                      <input
                        value={p.title}
                        onChange={(e) => updateProject(p.id, 'title', e.target.value)}
                        placeholder="Project Title"
                        className="w-full bg-black/70 border border-white/20 rounded-lg px-3 py-1.5 text-2xl font-black text-white"
                      />
                    </div>
                  ) : (
                    <>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#10b981] mb-2">{p.tag}</span>
                      <h4 className="text-3xl font-black text-white">{p.title}</h4>
                    </>
                  )}
                </div>
              </div>

              <div className="p-8">
                {isEditing ? (
                  <div className="space-y-4">
                    <textarea
                      rows={3}
                      value={p.desc}
                      onChange={(e) => updateProject(p.id, 'desc', e.target.value)}
                      className="w-full bg-black/50 border border-white/15 rounded-xl px-3 py-2 text-sm text-slate-300"
                    />

                    {/* Editable Tech Tags */}
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Tech Stack Tags</label>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {p.tech.map(t => (
                          <span key={t} className="text-[10px] border border-white/15 px-3 py-1 rounded-full font-bold uppercase text-slate-300 bg-white/5 flex items-center gap-1.5">
                            {t}
                            <button onClick={() => removeTechTag(p.id, t)} className="text-red-400 hover:text-red-300">×</button>
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <input
                          value={newTechInputs[p.id] || ""}
                          onChange={(e) => setNewTechInputs(prev => ({ ...prev, [p.id]: e.target.value }))}
                          onKeyDown={(e) => e.key === 'Enter' && addTechTag(p.id)}
                          placeholder="Add tech (e.g. React)"
                          className="bg-black/50 border border-white/15 rounded-lg px-3 py-1 text-xs text-white flex-1"
                        />
                        <button
                          onClick={() => addTechTag(p.id)}
                          className="bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-lg text-xs font-bold"
                        >
                          Add
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Live Demo URL (Optional)</label>
                      <input
                        value={p.link || ""}
                        onChange={(e) => updateProject(p.id, 'link', e.target.value)}
                        placeholder="https://..."
                        className="w-full bg-black/50 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-[#10b981]"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-slate-400 mb-6 italic leading-relaxed">{p.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {p.tech.map(t => (
                        <span key={t} className="text-[10px] border border-white/10 px-4 py-1.5 rounded-full font-bold uppercase text-slate-400 bg-white/5">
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
                  </>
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
          {isEditing ? (
            <div className="flex flex-col md:flex-row gap-4 w-full max-w-xl">
              <input
                value={profile.email}
                onChange={(e) => updateProfile('email', e.target.value)}
                className="bg-black text-white px-6 py-4 rounded-2xl font-bold flex-1 text-center"
              />
              <input
                value={profile.phone}
                onChange={(e) => updateProfile('phone', e.target.value)}
                className="bg-black/10 border-2 border-black text-black px-6 py-4 rounded-2xl font-bold flex-1 text-center"
              />
            </div>
          ) : (
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 w-full">
              <a href={`mailto:${profile.email}`} className="bg-black text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-4 transition-transform hover:scale-105">
                <Mail size={22} /> {profile.email}
              </a>
              <div className="border-2 border-black px-10 py-5 rounded-2xl font-bold flex items-center gap-4">
                <Phone size={22} /> {profile.phone}
              </div>
            </div>
          )}
        </div>
      </Section>

      {/* Footer (Double-click copyright line to toggle hidden Edit Mode) */}
      <footer className="py-20 text-center border-t border-white/5 opacity-50 flex flex-col items-center gap-4">
        <p 
          onDoubleClick={() => setIsEditing(prev => !prev)}
          className="text-sm font-medium tracking-[0.2em] uppercase select-none"
        >
          © 2026 {profile.brandFirst} {profile.brandSecond} | {profile.location}
        </p>
        <a 
          href={profile.footerLinkUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[10px] font-bold text-[#10b981] uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2"
        >
          {profile.footerLinkText} <ExternalLink size={12}/>
        </a>
      </footer>
    </div>
  );
}