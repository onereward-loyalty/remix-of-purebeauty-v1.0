import { motion } from "framer-motion";
import { Calendar, Sparkles, Palette } from "lucide-react";

const occasions = [
  "Half Saree Ceremonies",
  "Engagements",
  "Weddings & Destination Weddings",
  "Baby Showers",
  "Gender Reveals",
  "And other milestone moments",
];

const signatureServices = [
  "Professional Make-Up",
  "Elegant Hair Styling",
  "Intricate Henna Art",
  "Custom Floral Garlands",
  "Saree Ironing, Pre-Pleating & Draping",
  "Personalized Outfit Styling",
];

const AboutSection = () => (
  <section id="about" className="section-padding bg-background">
    <div className="container max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <p className="section-subtitle">About Pure Beauty</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Crafting beauty for<span className="text-accent-gradient"> every occasion</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Grand Occasions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-2xl p-8 border border-border"
        >
          <div className="w-12 h-12 rounded-xl accent-gradient flex items-center justify-center mb-5">
            <Calendar className="w-6 h-6 text-primary-foreground" />
          </div>
          <h3 className="font-display font-bold text-foreground text-xl mb-4">Grand Occasions</h3>
          <ul className="space-y-2.5">
            {occasions.map((item) => (
              <li key={item} className="flex items-start gap-2 text-muted-foreground text-sm">
                <span className="text-primary mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Signature Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="bg-card rounded-2xl p-8 border border-border"
        >
          <div className="w-12 h-12 rounded-xl accent-gradient flex items-center justify-center mb-5">
            <Sparkles className="w-6 h-6 text-primary-foreground" />
          </div>
          <h3 className="font-display font-bold text-foreground text-xl mb-4">Signature Services</h3>
          <ul className="space-y-2.5">
            {signatureServices.map((item) => (
              <li key={item} className="flex items-start gap-2 text-muted-foreground text-sm">
                <span className="text-primary mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Artistry */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-2xl p-8 border border-border flex flex-col"
        >
          <div className="w-12 h-12 rounded-xl accent-gradient flex items-center justify-center mb-5">
            <Palette className="w-6 h-6 text-primary-foreground" />
          </div>
          <h3 className="font-display font-bold text-foreground text-xl mb-4">Artistry</h3>
          <p className="text-muted-foreground text-sm leading-relaxed flex-1">
            Every detail is thoughtfully crafted to complement your personality, outfit, and occasion.
          </p>
          <a
            href="#contact"
            className="accent-gradient text-primary-foreground px-6 py-3 rounded-full text-sm font-medium inline-block hover:opacity-90 transition-opacity text-center mt-8"
          >
            Book Your Appointment
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
