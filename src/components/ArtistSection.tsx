import { motion } from "framer-motion";
import { Instagram, Star } from "lucide-react";
import founderImg from "@/assets/founder.jpg";
import tanyaImg from "@/assets/tanya.jpg";

const priyaSkills = ["All kinds of Makeup", "Hairstyling & Hairdo", "Henna / Mehndi", "Saree Draping & Jewellery"];
const tanyaSkills = ["Bridal Henna", "Traditional Designs", "Contemporary Styles", "Natural & Safe Henna"];

const ArtistSection = () => (
  <section className="section-padding bg-card">
    <div className="container max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <p className="section-subtitle">Your Artists</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Meet <span className="text-accent-gradient">Priya & Tanya</span>
        </h2>
      </div>

      {/* Priya */}
      <div className="grid md:grid-cols-5 gap-10 items-center mb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:col-span-2"
        >
          <div className="relative">
            <img
              src={founderImg}
              alt="Priya - Beauty Expert"
              className="rounded-2xl w-full object-cover shadow-lg"
              loading="lazy"
            />
            <div className="absolute -bottom-5 -right-5 bg-card rounded-xl shadow-lg p-4 flex items-center gap-2 border border-border">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-sm font-semibold text-foreground">100+ clients</span>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-3"
        >
          <h3 className="text-3xl font-display font-bold text-foreground mb-1">Priya</h3>
          <p className="text-primary text-sm font-medium mb-6">Founder & Lead Artist</p>
          <p className="text-muted-foreground leading-relaxed mb-6 text-base">
            With a passion for making every client feel their most beautiful, Priya specializes in bridal and event beauty services. From traditional South Asian bridal looks to modern glam, she brings years of expertise directly to your home in Edmonton, Alberta.
          </p>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {priyaSkills.map((s) => (
              <div key={s} className="bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground font-medium text-center">
                {s}
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://instagram.com/purebeautybypriya"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-border text-foreground px-6 py-3 rounded-full text-sm font-medium hover:bg-background transition-colors"
            >
              <Instagram className="w-4 h-4" /> @purebeautybypriya
            </a>
            <a
              href="#contact"
              className="accent-gradient text-primary-foreground px-6 py-3 rounded-full text-sm font-medium text-center hover:opacity-90 transition-opacity"
            >
              Book with Priya
            </a>
          </div>
        </motion.div>
      </div>

      {/* Tanya */}
      <div className="grid md:grid-cols-5 gap-10 items-center md:[direction:rtl]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:col-span-2 md:[direction:ltr]"
        >
          <div className="relative">
            <img
              src={tanyaImg}
              alt="Tanya - Henna Artist"
              className="rounded-2xl w-full object-cover shadow-lg"
              loading="lazy"
            />
            <div className="absolute -bottom-5 -left-5 bg-card rounded-xl shadow-lg p-4 flex items-center gap-2 border border-border">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-sm font-semibold text-foreground">Henna Artist</span>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-3 md:[direction:ltr]"
        >
          <h3 className="text-3xl font-display font-bold text-foreground mb-1">Tanya</h3>
          <p className="text-primary text-sm font-medium mb-6">Henna & Mehndi Artist</p>
          <p className="text-muted-foreground leading-relaxed mb-4 text-base">
            With a passion for art and cultural expression, Tanya has been creating beautiful henna designs for the past few years, turning a traditional craft into a modern, personalized experience. What began as a creative hobby quickly grew into a dedicated practice, driven by her love for intricate patterns and meaningful design.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4 text-base">
            Specializing in both traditional and contemporary styles, Tanya works closely with each client to create unique, hand-drawn designs that reflect individual personalities and special occasions. From weddings and festive celebrations to simple, elegant adornments, her work is known for its attention to detail, creativity, and care.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6 text-base">
            Using high-quality, natural henna, Tanya ensures a safe and enjoyable experience while delivering rich, long-lasting results. Whether you're looking for an elaborate bridal design or a subtle, stylish piece, she brings patience, precision, and artistry to every session.
          </p>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {tanyaSkills.map((s) => (
              <div key={s} className="bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground font-medium text-center">
                {s}
              </div>
            ))}
          </div>
          <div className="flex">
            <a
              href="#contact"
              className="accent-gradient text-primary-foreground px-6 py-3 rounded-full text-sm font-medium text-center hover:opacity-90 transition-opacity"
            >
              Book with Tanya
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ArtistSection;
