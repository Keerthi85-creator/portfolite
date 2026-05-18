import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is your typical project timeline?",
    answer: "A comprehensive brand identity project usually takes 4-6 weeks from discovery to final delivery. Package design timelines vary based on complexity, typically adding 2-4 weeks to the process."
  },
  {
    question: "Do you offer web design services?",
    answer: "While my core focus is on brand identity and package design, I do offer web design and UI/UX services for select brand identity clients to ensure a cohesive digital presence."
  },
  {
    question: "What are your starting rates?",
    answer: "Brand identity packages start at $5,000. Comprehensive projects including packaging and strategy typically range from $8,000 to $15,000 depending on the scope of deliverables."
  },
  {
    question: "What do I receive at the end of a branding project?",
    answer: "You will receive a complete brand guidelines document, primary and secondary logos in all necessary formats (SVG, PNG, EPS), typography files, color palettes, and any specific collateral we agreed upon."
  },
  {
    question: "Do you work with international clients?",
    answer: "Absolutely. Over 60% of my clients are based outside of Japan. We use asynchronous communication tools and schedule milestone meetings that accommodate both our time zones."
  }
];

export function FaqSection() {
  return (
    <section className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-[800px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-['Plus_Jakarta_Sans'] mb-4">Frequently Asked Questions</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-white/10">
                <AccordionTrigger className="text-left text-lg hover:text-white/80 hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-white/60 leading-relaxed pb-6 text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
