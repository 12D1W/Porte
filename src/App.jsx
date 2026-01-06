import React from 'react';

function App() {
  // قائمة المشاريع النهائية بروابطها الصحيحة
  const projects = [
    { 
      id: "01", 
      title: "Login Page", 
      tech: "HTML / CSS / GitHub Pages", 
      desc: "A professional login interface developed and deployed using GitHub Pages.",
      link: "https://12d1w.github.io/sp143/" 
    },
    { 
      id: "02", 
      title: "Assignment Hub", 
      tech: "HTML / CSS / JS", 
      desc: "Interactive homework assignments and web projects hosted on GitHub.",
      link: "https://wissamtelfah.github.io/Homeworks/" 
    },
    { 
      id: "03", 
      title: "Automation Task", 
      tech: "FSDC / HW", 
      desc: "A specialized automation and web development assignment (HW_05).",
      link: "https://automation17.github.io/FSDC-HW_05/" 
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-cyan-500 selection:text-white overflow-x-hidden">
      
      {/* Background Glow - تأثيرات خلفية فخمة */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Navigation */}
      <nav className="flex justify-between items-center p-8 md:px-24 border-b border-slate-800/50 backdrop-blur-xl sticky top-0 z-50 bg-[#020617]/70">
        <div className="font-black text-2xl tracking-tighter text-white uppercase group cursor-default">
          SALAH.<span className="text-cyan-400 group-hover:text-purple-400 transition-colors duration-500">DEV</span>
        </div>
        <div className="flex gap-8 text-xs font-bold uppercase tracking-widest opacity-60">
          <a href="#work" className="hover:text-cyan-400 transition-all hover:tracking-[0.2em]">Work</a>
          <a href="#contact" className="hover:text-cyan-400 transition-all hover:tracking-[0.2em]">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-5xl mx-auto px-8 py-24 md:py-48 text-left relative">
        <div className="absolute -left-4 top-20 text-[200px] font-black opacity-[0.02] select-none pointer-events-none">CREATIVE</div>
        <h1 className="text-7xl md:text-[130px] font-bold tracking-tighter leading-[0.8] mb-12 text-white">
          Hello, I'm <br /> 
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent italic drop-shadow-sm">
            Salah
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed border-l-2 border-cyan-500/30 pl-6">
          I build simple and efficient digital experiences, focusing on turning complex ideas into clean code and eye-pleasing designs using React.
        </p>
      </header>

      {/* Projects Section */}
      <section id="work" className="max-w-5xl mx-auto px-8 pb-32">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-cyan-500">Selected Projects</h2>
          <div className="h-[1px] flex-grow bg-slate-800"></div>
        </div>
        
        <div className="grid gap-6">
          {projects.map((project) => (
            <a 
              key={project.id} 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative border border-slate-800/50 bg-slate-900/20 backdrop-blur-sm py-12 flex flex-col md:flex-row md:items-center justify-between hover:border-cyan-500/50 transition-all duration-500 px-8 rounded-3xl overflow-hidden"
            >
              {/* Hover Effect Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex items-center gap-10 relative z-10">
                <span className="text-sm font-mono text-cyan-500 opacity-40 group-hover:opacity-100 transition-opacity">{project.id}</span>
                <div>
                  <h3 className="text-4xl md:text-5xl font-semibold text-white group-hover:translate-x-2 transition-transform duration-500">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 mt-3 max-w-md group-hover:text-slate-300 transition-colors">{project.desc}</p>
                </div>
              </div>
              <div className="mt-8 md:mt-0 relative z-10">
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-800/50 border border-slate-700 px-4 py-2 rounded-full group-hover:bg-cyan-500 group-hover:text-[#020617] transition-all">
                  {project.tech}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Footer / Contact Section */}
      <footer id="contact" className="bg-[#020617] py-32 px-8 text-center border-t border-slate-900 relative">
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-12 tracking-tighter">Contact Me</h2>
        
        <div className="group inline-block mb-10">
          <a href="mailto:alquraansalah3@gmail.com" className="text-xl md:text-3xl text-cyan-400 hover:text-white transition-colors duration-300 underline underline-offset-[12px] decoration-cyan-500/30 hover:decoration-cyan-400">
            alquraansalah3@gmail.com
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-8">
          <a href="tel:0785114113" className="w-full md:w-auto bg-white text-black hover:bg-cyan-400 hover:text-black px-12 py-4 rounded-full font-black text-sm uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-white/5">
             Call: 0785114113
          </a>
          <a href="https://wa.me/962785114113" target="_blank" className="w-full md:w-auto bg-[#25D366] text-white hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] px-12 py-4 rounded-full font-black text-sm uppercase tracking-widest transition-all active:scale-95">
            WhatsApp
          </a>
        </div>
        
        <div className="mt-32 pt-8 border-t border-slate-900/50 flex flex-col md:flex-row justify-between items-center gap-4 opacity-30 text-[10px] uppercase tracking-[0.5em]">
           <p>© 2026 SALAH</p>
           <p>Modern Portfolio Design</p>
        </div>
      </footer>
    </div>
  );
}

export default App;