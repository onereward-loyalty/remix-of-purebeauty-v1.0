import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "Do you provide services at my home?", a: "Yes! Pure Beauty by Priya is a fully mobile beauty service. We come to your home, hotel, or event venue anywhere in Edmonton and surrounding areas with all equipment and products needed." },
  { q: "What services do you offer?", a: "We offer bridal & party makeup, hairstyling, henna/mehndi art, saree draping, outfit styling, jewellery rentals, groom styling, and complete packages." },
  { q: "How do I book an appointment?", a: "You can book by filling out the contact form on this page, calling us, or messaging us on WhatsApp. We'll confirm your booking within a few hours." },
  { q: "Do you offer bridal packages?", a: "Yes! We offer comprehensive bridal packages that include makeup, hair, henna, saree draping, and more. Contact us for custom pricing." },
  { q: "What areas do you serve?", a: "We serve Edmonton, Alberta and all surrounding areas. Contact us to check if we cover your location." },
];

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-background">
      <div className="container max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <p className="section-subtitle">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Questions? <span className="text-accent-gradient">Answered</span>
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-xl border border-border overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <h4 className="font-display font-semibold text-foreground text-sm pr-4">{f.q}</h4>
                <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform flex-shrink-0 ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <p className="text-muted-foreground text-sm leading-relaxed">{f.a}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
