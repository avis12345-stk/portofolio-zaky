import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  BookOpen, 
  Award, 
  Mail, 
  Menu, 
  X, 
  Moon, 
  Sun,
  Telescope,
  Scroll,
  Microscope,
  Star
} from 'lucide-react';

// --- Types ---
interface NavItem {
  label: string;
  href: string;
}

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

interface Achievement {
  title: string;
  category: string;
  date: string;
  description: string;
}

interface Skill {
  name: string;
  level: number;
}

// --- Components ---

const Navbar = ({ darkMode, toggleDarkMode }: { darkMode: boolean; toggleDarkMode: () => void }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const navItems: NavItem[] = [
    { label: 'Tentang', href: '#about' },
    { label: 'Prestasi', href: '#achievements' },
    { label: 'Keahlian', href: '#skills' },
    { label: 'Kontak', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-parchment/80 dark:bg-dark-bg/80 backdrop-blur-md border-b border-gold/30">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <Compass className="text-gold w-6 h-6" />
          <span className="font-display text-xl font-bold text-sepia dark:text-gold uppercase tracking-widest">
            Ibrahim Zaky
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              className="font-display text-sm hover:text-gold transition-colors uppercase tracking-widest"
            >
              {item.label}
            </a>
          ))}
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full border border-gold/30 hover:bg-gold/10 transition-colors"
          >
            {darkMode ? <Sun className="w-5 h-5 text-gold" /> : <Moon className="w-5 h-5 text-sepia" />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={toggleDarkMode}>
            {darkMode ? <Sun className="w-5 h-5 text-gold" /> : <Moon className="w-5 h-5 text-sepia" />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-parchment dark:bg-dark-bg border-b border-gold/30 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navItems.map((item) => (
                <a 
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-lg hover:text-gold transition-colors uppercase tracking-widest"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-gold rounded-full flex items-center justify-center animate-spin-slow">
          <div className="w-80 h-80 border border-gold/50 rounded-full border-dashed" />
        </div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-gold rounded-full animate-pulse" />
      </div>

      <div className="max-w-5xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-6 relative">
            <div className="absolute -inset-4 border border-gold/30 rounded-full animate-pulse" />
            <Telescope className="w-12 h-12 text-gold mx-auto" />
          </div>
          
          <h1 className="text-5xl md:text-8xl font-display font-black text-sepia dark:text-gold mb-6 uppercase leading-tight">
            Ibrahim Zaky <br />
            <span className="text-3xl md:text-5xl font-light italic font-serif normal-case tracking-normal">
              Aviciena
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl font-serif italic text-academic-green dark:text-parchment/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            "Mahasiswa Berprestasi dengan Semangat Ilmiah dan Dedikasi Akademik"
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#achievements"
              className="px-10 py-4 bg-sepia text-parchment dark:bg-gold dark:text-dark-bg font-display uppercase tracking-widest text-sm vintage-border"
            >
              Lihat Portofolio
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-10 py-4 border border-sepia dark:border-gold text-sepia dark:text-gold font-display uppercase tracking-widest text-sm hover:bg-gold/10"
            >
              Hubungi Saya
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50"
      >
        <div className="w-px h-16 bg-gold" />
      </motion.div>
    </section>
  );
};

const About = () => {
  const timeline: TimelineItem[] = [
    { year: '2008', title: 'Kelahiran', description: 'Lahir pada 1 Februari 2008 di Surabaya.' },
    { year: '2023', title: 'Awal Perjalanan Akademik', description: 'Memulai pendidikan menengah dengan fokus pada sains.' },
    { year: '2025', title: 'Mahasiswa UNS', description: 'Saat ini menempuh pendidikan di Universitas Sebelas Maret (UNS).' },
    { year: '2026', title: 'Masa Depan', description: 'Terus aktif sebagai mahasiswa berprestasi dan berdedikasi.' },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="vintage-border p-8 bg-parchment/50 dark:bg-dark-parchment/30 backdrop-blur-sm">
            <h2 className="text-4xl font-display text-sepia dark:text-gold mb-8 uppercase tracking-widest">
              Tentang Saya
            </h2>
            <div className="space-y-6 text-lg leading-relaxed font-serif italic">
              <p>
                Lahir di kota pahlawan, Surabaya, pada 1 Februari 2008, saya tumbuh dengan rasa ingin tahu yang besar terhadap mekanisme alam semesta. 
              </p>
              <p>
                Saat ini, saya sedang menempuh perjalanan intelektual saya di Universitas Sebelas Maret (UNS). Sebagai seorang akademisi muda, saya percaya bahwa dedikasi dan semangat ilmiah adalah kunci untuk membuka pintu inovasi.
              </p>
              <p>
                Aktif sebagai mahasiswa berprestasi, fokus utama saya adalah pengembangan diri yang berkelanjutan dan kontribusi nyata dalam dunia akademik.
              </p>
            </div>
            
            <div className="mt-12 flex items-center gap-4 text-gold">
              <Star className="w-5 h-5 fill-gold" />
              <div className="h-px flex-1 bg-gold/30" />
              <Star className="w-5 h-5 fill-gold" />
            </div>
          </div>
          
          {/* Decorative Illustration */}
          <div className="absolute -bottom-10 -left-10 opacity-20 pointer-events-none">
            <Microscope className="w-48 h-48 text-sepia dark:text-gold" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <h3 className="text-2xl font-display text-sepia dark:text-gold mb-12 uppercase tracking-widest text-center md:text-left">
            Garis Waktu Akademik
          </h3>
          
          <div className="space-y-12 relative before:absolute before:left-4 md:before:left-8 before:top-0 before:bottom-0 before:w-px before:bg-gold/30">
            {timeline.map((item, index) => (
              <div key={index} className="relative pl-12 md:pl-20">
                <div className="absolute left-2 md:left-6 top-1 w-4 h-4 rounded-full bg-gold border-4 border-parchment dark:border-dark-bg z-10" />
                <div className="font-display text-gold text-xl mb-1">{item.year}</div>
                <h4 className="font-display text-sepia dark:text-parchment text-lg uppercase mb-2">{item.title}</h4>
                <p className="font-serif italic text-ink/70 dark:text-parchment/60">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Achievements = () => {
  const achievements: Achievement[] = [
    {
      title: "Mahasiswa Berprestasi Utama",
      category: "Akademik",
      date: "2025",
      description: "Penghargaan atas dedikasi luar biasa dalam pencapaian nilai akademik dan kontribusi organisasi."
    },
    {
      title: "Ketua Riset Ilmiah Muda",
      category: "Organisasi",
      date: "2024",
      description: "Memimpin tim dalam penelitian bertema keberlanjutan lingkungan dan teknologi tepat guna."
    },
    {
      title: "Juara 1 Olimpiade Sains Nasional",
      category: "Kompetisi",
      date: "2023",
      description: "Meraih medali emas dalam bidang Fisika Terapan tingkat nasional."
    },
    {
      title: "Publikasi Jurnal Internasional",
      category: "Riset",
      date: "2025",
      description: "Menulis artikel ilmiah tentang optimasi energi terbarukan di kawasan tropis."
    }
  ];

  return (
    <section id="achievements" className="py-24 bg-sepia/5 dark:bg-dark-parchment/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Scroll className="w-10 h-10 text-gold mx-auto mb-4" />
          <h2 className="text-4xl font-display text-sepia dark:text-gold uppercase tracking-widest">
            Prestasi & Aktivitas
          </h2>
          <p className="font-serif italic text-lg mt-4 opacity-70">
            "Catatan perjalanan dan dedikasi dalam lembaran jurnal ilmiah"
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-parchment dark:bg-dark-bg p-8 vintage-border hover:shadow-2xl transition-all duration-500"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="font-mono text-xs text-gold uppercase tracking-tighter border border-gold/30 px-2 py-1">
                  {item.category}
                </span>
                <span className="font-serif italic text-sepia/50 dark:text-gold/50">
                  Anno {item.date}
                </span>
              </div>
              <h3 className="text-2xl font-display text-sepia dark:text-gold mb-4 uppercase group-hover:translate-x-2 transition-transform">
                {item.title}
              </h3>
              <p className="font-serif italic leading-relaxed opacity-80">
                {item.description}
              </p>
              
              {/* Decorative corner */}
              <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-gold/20 group-hover:border-gold transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills: Skill[] = [
    { name: "Analisis Data Ilmiah", level: 95 },
    { name: "Metodologi Riset", level: 90 },
    { name: "Penulisan Akademik", level: 85 },
    { name: "Fisika Terapan", level: 80 },
    { name: "Manajemen Proyek", level: 75 },
    { name: "Komunikasi Publik", level: 88 },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative order-2 md:order-1"
          >
            {/* Sketch-style diagram placeholder */}
            <div className="aspect-square border border-gold/30 rounded-full flex items-center justify-center p-12 relative">
              <div className="absolute inset-0 border border-gold/10 rounded-full animate-spin-slow" />
              <div className="w-full h-full border-2 border-gold/20 rounded-full flex items-center justify-center border-dashed">
                <BookOpen className="w-24 h-24 text-gold opacity-30" />
              </div>
              
              {/* Floating labels */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 font-display text-xs text-gold uppercase">Observasi</div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8 font-display text-xs text-gold uppercase">Analisis</div>
              <div className="absolute left-0 top-1/2 -translate-x-8 -translate-y-1/2 font-display text-xs text-gold uppercase rotate-90">Hipotesis</div>
              <div className="absolute right-0 top-1/2 translate-x-8 -translate-y-1/2 font-display text-xs text-gold uppercase -rotate-90">Konklusi</div>
            </div>
          </motion.div>

          <div className="order-1 md:order-2">
            <h2 className="text-4xl font-display text-sepia dark:text-gold mb-12 uppercase tracking-widest">
              Keahlian & Kompetensi
            </h2>
            <div className="space-y-8">
              {skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-display text-sm uppercase tracking-wider text-sepia dark:text-parchment">
                      {skill.name}
                    </span>
                    <span className="font-mono text-xs text-gold">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-gold/10 border border-gold/20 relative overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="absolute inset-0 bg-gold"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-sepia text-parchment dark:bg-dark-bg dark:text-gold">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Mail className="w-12 h-12 mx-auto mb-8 text-gold" />
        <h2 className="text-4xl font-display mb-6 uppercase tracking-widest">
          Hubungi Saya
        </h2>
        <p className="font-serif italic text-xl mb-12 opacity-80">
          "Mari berdiskusi tentang ilmu pengetahuan, kolaborasi, atau sekadar berbagi inspirasi."
        </p>

        <form className="grid gap-6 text-left">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="font-display text-xs uppercase tracking-widest opacity-60">Nama Lengkap</label>
              <input 
                type="text" 
                className="w-full bg-transparent border-b border-gold/30 py-3 focus:border-gold outline-none transition-colors font-serif italic"
                placeholder="Tuliskan nama Anda..."
              />
            </div>
            <div className="space-y-2">
              <label className="font-display text-xs uppercase tracking-widest opacity-60">Alamat Surel</label>
              <input 
                type="email" 
                className="w-full bg-transparent border-b border-gold/30 py-3 focus:border-gold outline-none transition-colors font-serif italic"
                placeholder="surel@contoh.com"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="font-display text-xs uppercase tracking-widest opacity-60">Pesan</label>
            <textarea 
              rows={4}
              className="w-full bg-transparent border-b border-gold/30 py-3 focus:border-gold outline-none transition-colors font-serif italic resize-none"
              placeholder="Tuliskan pesan Anda di sini..."
            />
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 px-12 py-4 bg-gold text-dark-bg font-display uppercase tracking-widest text-sm vintage-border self-center mx-auto"
          >
            Kirim Korespondensi
          </motion.button>
        </form>

        <div className="mt-20 flex justify-center gap-12 opacity-50">
          <a href="#" className="hover:text-gold transition-colors"><Compass className="w-6 h-6" /></a>
          <a href="#" className="hover:text-gold transition-colors"><BookOpen className="w-6 h-6" /></a>
          <a href="#" className="hover:text-gold transition-colors"><Award className="w-6 h-6" /></a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-gold/20 text-center">
      <div className="max-w-7xl mx-auto px-6">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-gold/60">
          © {new Date().getFullYear()} Ibrahim Zaky Aviciena. All Rights Reserved.
        </p>
        <p className="font-serif italic text-sm mt-2 opacity-40">
          "Scientia Potentia Est" — Pengetahuan adalah Kekuatan.
        </p>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [darkMode, setDarkMode] = React.useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen parchment-texture selection:bg-gold selection:text-dark-bg`}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <main>
        <Hero />
        <About />
        <Achievements />
        <Skills />
        <Contact />
      </main>

      <Footer />

      {/* Global Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-5">
        <div className="absolute top-0 right-0 p-20">
          <Star className="w-64 h-64 text-gold" />
        </div>
        <div className="absolute bottom-0 left-0 p-20">
          <Compass className="w-96 h-96 text-gold" />
        </div>
      </div>
    </div>
  );
}
