import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Aura Skincare",
    category: "Package Design",
    image: "/images/project-2.png"
  },
  {
    title: "Verve Architecture",
    category: "Brand Identity",
    image: "/images/project-1.png"
  },
  {
    title: "Noir Coffee Roasters",
    category: "Brand Identity",
    image: "/images/project-3.png"
  },
  {
    title: "Lumiere Cosmetics",
    category: "Package Design",
    image: "/images/project-4.png"
  },
  {
    title: "KINFOLK Editorial",
    category: "Editorial Design",
    image: "/images/project-5.png"
  },
  {
    title: "Onyx Apparel",
    category: "Brand Identity",
    image: "/images/project-6.png"
  }
];

export function PortfolioSection() {
  return (
    <section id="projects" className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-['Plus_Jakarta_Sans'] mb-4">Selected Works</h2>
            <p className="text-white/60 max-w-xl">A collection of premium brand identities and packaging designs crafted for forward-thinking companies.</p>
          </motion.div>
          
          <motion.a 
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider flex items-center gap-2 hover:text-white/70 transition-colors"
          >
            View All Archive <ArrowRight className="w-4 h-4" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6 bg-card border border-white/10">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="translate-y-4 group-hover:translate-y-0 transition-all duration-500 text-white font-medium flex items-center gap-2 border border-white/20 rounded-full px-6 py-3 bg-white/5 backdrop-blur-sm">
                    View Casestudy <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] mb-2">{project.title}</h3>
                <p className="text-white/50">{project.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
