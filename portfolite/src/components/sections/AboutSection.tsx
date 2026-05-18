import { motion } from "framer-motion";
import { Pen, Layers, Wand2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2 className="text-sm font-bold tracking-widest uppercase text-white/40 mb-4">Meet Meily</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Design is more than aesthetics. It's how your brand speaks.
            </h3>
            
            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              Based in Tokyo, I specialize in crafting premium brand identities and package designs for modern businesses. With a focus on minimalism and deliberate execution, I create visual systems that communicate value instantly.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Badge variant="outline" className="px-4 py-2 border-white/10 text-sm font-medium rounded-full bg-white/5">
                Brand Identity
              </Badge>
              <Badge variant="outline" className="px-4 py-2 border-white/10 text-sm font-medium rounded-full bg-white/5">
                Package Design
              </Badge>
              <Badge variant="outline" className="px-4 py-2 border-white/10 text-sm font-medium rounded-full bg-white/5">
                Art Direction
              </Badge>
            </div>

            <div>
              <p className="text-sm font-medium text-white/40 mb-4">Core Tools</p>
              <div className="flex gap-6">
                <Layers className="w-8 h-8 text-white/40 hover:text-white transition-colors" />
                <Wand2 className="w-8 h-8 text-white/40 hover:text-white transition-colors" />
                <Pen className="w-8 h-8 text-white/40 hover:text-white transition-colors" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent z-10" />
              <img 
                src="/images/portrait.png" 
                alt="Meily - Brand Designer" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-white/10 rounded-full z-0 pointer-events-none" />
            <div className="absolute -top-6 -right-6 w-24 h-24 border border-white/10 rounded-full z-0 pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
