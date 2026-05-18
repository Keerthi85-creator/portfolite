import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background with noise and gradient */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-30 mix-blend-overlay"
          style={{ backgroundImage: 'url("/images/hero-bg.png")', backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-radial from-white/5 via-black to-black opacity-80" />
      </div>

      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] mb-6">
            Crafting Unique <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
              Brand Identities
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
            I help ambitious companies build memorable brands and premium packaging 
            that earn trust and command attention in the modern market.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="rounded-full px-8 h-14 text-base font-semibold w-full sm:w-auto"
              onClick={() => scrollTo("#contact")}
            >
              Get Started
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-full px-8 h-14 text-base font-semibold w-full sm:w-auto border-white/20 hover:bg-white/10 hover:text-white"
              onClick={() => scrollTo("#projects")}
            >
              See Projects
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        onClick={() => scrollTo("#about")}
      >
        <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors bg-black/50 backdrop-blur-sm">
          <ArrowDown className="w-5 h-5" />
        </div>
      </motion.div>
    </section>
  );
}
