import { motion } from "framer-motion";
import { Layers, Package, PenTool } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Brand Identity",
    description: "Comprehensive visual systems including logos, typography, color palettes, and brand guidelines that communicate your core values.",
    icon: <Layers className="w-6 h-6" />
  },
  {
    title: "Package Design",
    description: "Premium physical packaging that stands out on shelves and delivers an unboxing experience your customers will remember.",
    icon: <Package className="w-6 h-6" />
  },
  {
    title: "Mockup Design",
    description: "High-fidelity digital representations of your products in realistic environments for marketing and e-commerce.",
    icon: <PenTool className="w-6 h-6" />
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-['Plus_Jakarta_Sans'] mb-4">Expertise & Services</h2>
          <p className="text-white/60 max-w-2xl">Specialized design solutions crafted to elevate premium brands.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(0,0,0,0.5)] group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-white/60 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
