import { motion } from "framer-motion";
import { Clock, Frown, Car } from "lucide-react";

const problems = [
  { icon: Clock, title: "No time for salon visits", desc: "Busy schedules, kids, and events make it hard to find time to visit a salon" },
  { icon: Frown, title: "Salon anxiety", desc: "Uncomfortable environments and rushed services leave you feeling unsatisfied" },
  { icon: Car, title: "Travel hassle", desc: "Getting ready at a salon and traveling to your event ruins your look" },
];

const ProblemSection = () => (
  <section className="section-padding bg-card">
    <div className="container max-w-5xl mx-auto">
      <div className="text-center mb-14">
        <p className="section-subtitle">The Problem</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Why traditional salons<br className="hidden md:block" /><span className="text-accent-gradient"> don't work</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {problems.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="bg-background rounded-2xl p-8 text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mx-auto mb-5">
              <p.icon className="w-6 h-6 text-destructive" />
            </div>
            <h4 className="font-display font-semibold text-foreground text-lg mb-2">{p.title}</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProblemSection;
