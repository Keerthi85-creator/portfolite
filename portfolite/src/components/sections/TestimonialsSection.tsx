import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote: "Meily transformed our entire brand identity. The attention to detail in the packaging design elevated our product to a premium tier instantly.",
    name: "Sarah Jenkins",
    role: "Founder, Aura Skincare"
  },
  {
    quote: "Working with this studio was seamless. The deliberate, minimalist approach perfectly captured the essence of our architectural firm.",
    name: "Marcus Chen",
    role: "Creative Director, Verve"
  },
  {
    quote: "An exceptional eye for typography and layout. The editorial work delivered exceeded our expectations and set a new standard for our publication.",
    name: "Elena Rodriguez",
    role: "Editor-in-Chief, KINFOLK"
  }
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 md:py-32 border-t border-white/5 bg-white/[0.02]">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-['Plus_Jakarta_Sans'] mb-4">Client Reviews</h2>
          <p className="text-white/60 max-w-2xl mx-auto">Trusted by visionary founders and creative directors.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/50 border-white/10">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-6 text-white">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-lg text-white/80 leading-relaxed mb-8">"{testimonial.quote}"</p>
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-white/50 text-sm">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
