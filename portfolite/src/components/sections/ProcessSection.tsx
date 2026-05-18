import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Define Your Vision",
    description: "We start by uncovering the core of your brand. Through in-depth discovery, we establish the strategic foundation and visual direction."
  },
  {
    number: "02",
    title: "Design & Refine",
    description: "Translating strategy into aesthetics. I develop comprehensive design concepts and we refine them until they perfectly align with your goals."
  },
  {
    number: "03",
    title: "Project Delivered",
    description: "Finalizing all assets and packaging them neatly. You receive a complete brand system ready to deploy across all touchpoints."
  }
];

export function ProcessSection() {
  return (
    <section className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-['Plus_Jakarta_Sans'] mb-4">Design Process</h2>
          <p className="text-white/60 max-w-2xl mx-auto">A streamlined, transparent approach to bringing your brand to life.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-[28px] left-[15%] right-[15%] h-px bg-white/10 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative z-10 text-center"
            >
              <div className="w-14 h-14 mx-auto bg-black border border-white/20 rounded-full flex items-center justify-center text-lg font-bold mb-8">
                {step.number}
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-white/60 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
