import { motion } from "framer-motion";

const experiences = [
  {
    role: "Freelance Brand Designer",
    company: "Independent",
    period: "2024–Present",
    description: "Partnering with global clients to craft premium brand identities, packaging, and digital experiences that elevate their market presence."
  },
  {
    role: "Brand Designer",
    company: "UrbanFit Studio",
    period: "2022–2024",
    description: "Led the visual direction for lifestyle and fitness brands. Developed comprehensive design systems and packaging for physical products."
  },
  {
    role: "Creative Lead",
    company: "GreenK Studio",
    period: "2020–2022",
    description: "Spearheaded creative projects from concept to execution. Managed a small team of designers focusing on sustainable brand packaging."
  }
];

export function ExperienceSection() {
  return (
    <section className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-['Plus_Jakarta_Sans']">Experience</h2>
        </motion.div>

        <div className="max-w-3xl">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline Line for Mobile */}
              <div className="md:hidden absolute left-0 top-2 bottom-0 w-px bg-white/10" />
              {/* Timeline Dot for Mobile */}
              <div className="md:hidden absolute left-[-4px] top-2.5 w-2 h-2 rounded-full bg-white/40" />

              <div className="md:grid md:grid-cols-[1fr_2fr] gap-8 py-8 border-b border-white/5 group relative">
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-xl -m-4" />
                
                <div className="mb-4 md:mb-0 text-white/50 font-medium">
                  {exp.period}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                  <div className="text-primary/70 mb-4">{exp.company}</div>
                  <p className="text-white/60 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
