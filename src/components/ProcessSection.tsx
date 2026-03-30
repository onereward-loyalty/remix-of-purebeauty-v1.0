import { motion } from "framer-motion";
import { MessageSquare, CalendarCheck, Truck } from "lucide-react";

const steps = [
  { num: "01", icon: MessageSquare, title: "Get Advice for Your Event", desc: "Tell us about your occasion, preferences, and vision. We'll guide you on the perfect services for your special day." },
  { num: "02", icon: CalendarCheck, title: "Book & Confirmation", desc: "Choose your date, time, and services. You'll receive a confirmed booking with all the details you need." },
  { num: "03", icon: Truck, title: "Pure Beauty Team Comes to Your Doorstep", desc: "On the day, our team arrives fully equipped with premium products and tools — you just relax and enjoy!" },
];

const ProcessSection = () => (
  <section className="section-padding bg-background">
    <div className="container max-w-5xl mx-auto">
      <div className="text-center mb-14">
        <p className="section-subtitle">The Process</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          How it <span className="text-accent-gradient">works</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="bg-card rounded-2xl p-8 text-center border border-border relative"
          >
            <div className="w-14 h-14 rounded-2xl accent-gradient flex items-center justify-center mx-auto mb-5">
              <s.icon className="w-7 h-7 text-primary-foreground" />
            </div>
            <span className="text-4xl font-display font-bold text-accent-gradient">{s.num}</span>
            <h4 className="font-display font-semibold text-foreground text-lg mt-3 mb-2">{s.title}</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProcessSection;
