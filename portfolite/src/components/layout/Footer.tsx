export function Footer() {
  const scrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold font-['Plus_Jakarta_Sans'] tracking-tight">Meily<span className="text-white/50">.</span></span>
          <span className="text-white/30 text-sm hidden md:inline-block">|</span>
          <span className="text-white/50 text-sm">Premium Brand Designer</span>
        </div>
        
        <nav className="flex gap-6">
          <button onClick={() => scrollTo("#services")} className="text-sm text-white/50 hover:text-white transition-colors">Services</button>
          <button onClick={() => scrollTo("#projects")} className="text-sm text-white/50 hover:text-white transition-colors">Projects</button>
          <button onClick={() => scrollTo("#contact")} className="text-sm text-white/50 hover:text-white transition-colors">Contact</button>
        </nav>
        
        <div className="text-sm text-white/30">
          © {new Date().getFullYear()} Meily Studio. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
