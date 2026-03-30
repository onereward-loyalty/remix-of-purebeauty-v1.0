import { motion } from "framer-motion";

const serviceImages = [
  { label: "Make-up", image: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=400&h=500&fit=crop", rotation: -12 },
  { label: "Saree Draping", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop", rotation: -3 },
  { label: "Garlands", image: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=400&h=500&fit=crop", rotation: 8 },
  { label: "Henna", image: "https://images.unsplash.com/photo-1591228127791-8e2eaef098d3?w=400&h=500&fit=crop", rotation: -18 },
  { label: "Event Decor", image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=500&fit=crop", rotation: 4 },
  { label: "Jewellery", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop", rotation: 10 },
  { label: "Hairdo", image: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?w=400&h=500&fit=crop", rotation: 15 },
];

// Desktop positions (percentage-based)
const desktopPositions = [
  { top: "0%", left: "2%", w: "22%", h: 200 },
  { top: "-8%", left: "30%", w: "24%", h: 230 },
  { top: "-5%", left: "62%", w: "20%", h: 180 },
  { top: "45%", left: "-2%", w: "20%", h: 170 },
  { top: "40%", left: "25%", w: "25%", h: 210 },
  { top: "48%", left: "55%", w: "18%", h: 170 },
  { top: "20%", left: "78%", w: "20%", h: 190 },
];

// Mobile: 2-column grid layout with slight offsets for organic feel
const mobileOffsets = [
  { rotation: -8 },
  { rotation: 5 },
  { rotation: -4 },
  { rotation: 7 },
  { rotation: -6 },
  { rotation: 10 },
  { rotation: -3 },
];

const HeroSection = () => {
  return (
    <section className="w-full flex flex-col items-center pt-28 pb-12 px-6 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/[0.04] blur-[120px] rounded-full" />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center relative z-20 mb-6"
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-tight tracking-tight">
          Premium Mobile
          <br />
          Beauty
          <br />
          <span className="text-accent-gradient">Services.</span>
        </h1>
      </motion.div>

      {/* Mobile: grid layout */}
      <div className="md:hidden w-full max-w-sm mx-auto mb-8">
        <div className="grid grid-cols-3 gap-3">
          {serviceImages.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.06, type: "spring", stiffness: 120 }}
              className="flex flex-col items-center"
              style={{ marginTop: i % 2 === 0 ? 0 : 12 }}
            >
              <motion.div
                animate={{ y: [0, i % 2 === 0 ? -4 : 4, 0] }}
                transition={{ duration: 3 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-xl overflow-hidden shadow-lg border-2 border-card bg-card w-full aspect-[3/4]"
                style={{ transform: `rotate(${mobileOffsets[i].rotation}deg)` }}
              >
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.div>
              <p className="text-center text-[10px] font-medium text-muted-foreground mt-1.5">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Desktop: scattered absolute layout */}
      <div className="hidden md:block relative w-full max-w-4xl mx-auto mb-8" style={{ height: "480px" }}>
        {serviceImages.map((item, i) => {
          const pos = desktopPositions[i];
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 40, scale: 0.8, rotate: 0 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: item.rotation }}
              transition={{ delay: 0.2 + i * 0.08, type: "spring", stiffness: 100, damping: 15 }}
              className="absolute"
              style={{
                top: pos.top,
                left: pos.left,
                width: pos.w,
                zIndex: i === 1 || i === 4 ? 10 : 5,
              }}
            >
              <motion.div
                animate={{ y: [0, i % 2 === 0 ? -6 : 6, 0] }}
                transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-2xl overflow-hidden shadow-xl border-[3px] border-card bg-card"
                style={{ height: pos.h }}
              >
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Subtitle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center relative z-10 mb-6 max-w-lg"
      >
        <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
          Premium makeup, hairstyling, henna, saree draping & rentals.
          <br />
          We bring expert beauty services directly to your place for weddings & events.
        </p>
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="flex flex-col sm:flex-row items-center gap-4 relative z-10"
      >
        <a
          href="#contact"
          className="accent-gradient text-primary-foreground px-8 py-3.5 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Book Home Service
        </a>
        <a
          href="#services"
          className="border border-border text-foreground px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-card transition-colors"
        >
          Our Services
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
