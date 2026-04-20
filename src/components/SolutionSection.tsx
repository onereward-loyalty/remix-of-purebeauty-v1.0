import { motion } from "framer-motion";
import { Home, Heart, Sparkles } from "lucide-react";

const solutions = [
  { icon: Home, title: "Pure Beauty Comes to Your Doorstep", desc: "Professional beauty services delivered right to your doorstep, at your convenience" },
  { icon: Heart, title: "Personalized care", desc: "One-on-one attention in your own space means a relaxed, tailored experience" },
  { icon: Sparkles, title: "Event-ready instantly", desc: "Get glammed up at home and step out looking flawless for any occasion" },
];

const SolutionSection = () => (
  <section className="section-padding bg-background">
    <div className="container max-w-5xl mx-auto">
      <div className="text-center mb-14">
        <p className="section-subtitle">Our Solution</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Why choose<br className="md:hidden" /><span className="text-accent-gradient"> Pure Beauty</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {solutions.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="bg-card rounded-2xl p-8 text-center border border-border"
          >
            <div className="w-12 h-12 rounded-xl accent-gradient flex items-center justify-center mx-auto mb-5">
              <s.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h4 className="font-display font-semibold text-foreground text-lg mb-2">{s.title}</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SolutionSection;
