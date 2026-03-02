import * as React from 'react';

export default function App() {
  const achievements = [
    {
      title: "Mahasiswa Berprestasi",
      desc: "Penghargaan atas dedikasi akademik dan keaktifan dalam kegiatan kampus."
    },
    {
      title: "Aktif Organisasi",
      desc: "Berperan aktif dalam berbagai organisasi kemahasiswaan di lingkungan UNDIP."
    },
    {
      title: "Proyek Akademik",
      desc: "Terlibat dalam riset dan proyek pengembangan keilmuan yang inovatif."
    }
  ];

  const skills = [
    { name: "Analisis Akademik", level: "90%" },
    { name: "Manajemen Waktu", level: "85%" },
    { name: "Komunikasi Efektif", level: "88%" },
    { name: "Riset Ilmiah", level: "82%" }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="py-6 px-8 flex justify-between items-center border-b border-gold/20 sticky top-0 bg-parchment/90 backdrop-blur-sm z-50">
        <div className="font-display text-xl font-bold tracking-widest text-sepia">
          FAISHAL NAZHIR
        </div>
        <div className="hidden md:flex gap-8 font-display text-xs uppercase tracking-widest">
          <a href="#about" className="hover:text-gold transition-colors">Tentang</a>
          <a href="#achievements" className="hover:text-gold transition-colors">Prestasi</a>
          <a href="#skills" className="hover:text-gold transition-colors">Keahlian</a>
          <a href="#contact" className="hover:text-gold transition-colors">Kontak</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-32 px-8 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-display text-sepia mb-6 leading-tight">
          Rd Muhammad Faishal Nazhir
        </h1>
        <p className="text-xl md:text-2xl font-serif italic text-navy mb-4">
          Mahasiswa Berprestasi dan Aktif Akademik
        </p>
        <p className="text-lg text-sepia/70 mb-12">
          Lahir 3 Oktober 2007 di Bekasi. Mahasiswa Universitas Diponegoro (UNDIP).
        </p>
        <a href="#about" className="btn-primary">
          Lihat Profil
        </a>
      </section>

      {/* Tentang Saya */}
      <section id="about" className="py-24 px-8 bg-white/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-title">Tentang Saya</h2>
          <div className="text-lg leading-relaxed space-y-6 italic">
            <p>
              Saya lahir di Bekasi pada 3 Oktober 2007. Sejak dini, saya memiliki ketertarikan yang mendalam terhadap dunia pendidikan dan pengembangan diri.
            </p>
            <p>
              Saat ini, saya sedang menempuh pendidikan tinggi di Universitas Diponegoro (UNDIP). Sebagai seorang mahasiswa, saya berkomitmen untuk menjaga keseimbangan antara prestasi akademik dan keaktifan organisasi.
            </p>
            <p>
              Dedikasi saya dalam belajar dan berorganisasi telah membentuk saya menjadi pribadi yang adaptif, kritis, dan siap berkontribusi bagi masyarakat.
            </p>
          </div>
        </div>
      </section>

      {/* Prestasi */}
      <section id="achievements" className="py-24 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="section-title">Prestasi</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {achievements.map((item, i) => (
              <div key={i} className="card text-left">
                <h3 className="text-xl font-display text-sepia mb-4 uppercase tracking-wider">{item.title}</h3>
                <p className="text-sepia/80 italic leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Keahlian */}
      <section id="skills" className="py-24 px-8 bg-white/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center">
            <h2 className="section-title">Keahlian</h2>
          </div>
          <div className="space-y-8 mt-12">
            {skills.map((skill, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2 font-display text-xs uppercase tracking-widest">
                  <span>{skill.name}</span>
                  <span>{skill.level}</span>
                </div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: skill.level }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontak */}
      <section id="contact" className="py-24 px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="section-title">Kontak</h2>
          <p className="mb-12 italic opacity-70">Mari jalin korespondensi untuk kolaborasi akademik lebih lanjut.</p>
          
          <form className="space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block font-display text-xs uppercase tracking-widest mb-2 opacity-60">Nama</label>
              <input type="text" className="w-full border-b border-gold/30 bg-transparent py-2 outline-none focus:border-gold transition-colors" />
            </div>
            <div>
              <label className="block font-display text-xs uppercase tracking-widest mb-2 opacity-60">Email</label>
              <input type="email" className="w-full border-b border-gold/30 bg-transparent py-2 outline-none focus:border-gold transition-colors" />
            </div>
            <div>
              <label className="block font-display text-xs uppercase tracking-widest mb-2 opacity-60">Pesan</label>
              <textarea rows={4} className="w-full border-b border-gold/30 bg-transparent py-2 outline-none focus:border-gold transition-colors resize-none"></textarea>
            </div>
            <div className="text-center">
              <button type="submit" className="btn-primary mt-8">Kirim Pesan</button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gold/20 text-center text-xs font-display uppercase tracking-[0.3em] opacity-40">
        © {new Date().getFullYear()} Rd Muhammad Faishal Nazhir. UNDIP.
      </footer>
    </div>
  );
}
