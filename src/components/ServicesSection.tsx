import { motion } from "framer-motion";
import { Clock, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const services = [
  {
    title: "Bridal & Party Makeup",
    desc: "Complete bridal, engagement, and party makeup with airbrush and HD options, done at your home",
    images: [
      "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=450&fit=crop",
    ],
    time: "2-3 hrs",
    badge: "Most Popular",
  },
  {
    title: "Saree Draping & Pre-pleating",
    desc: "Expert saree pre-pleating and draping so you look picture-perfect without the hassle",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1604881991720-f91add269bed?w=600&h=450&fit=crop",
    ],
    time: "30-45 min",
  },
  {
    title: "Henna / Mehndi Art",
    desc: "Intricate bridal and party henna designs applied at your home for weddings and celebrations",
    images: [
      "https://images.unsplash.com/photo-1591228127791-8e2eaef098d3?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1595085610896-fb31cfd5524b?w=600&h=450&fit=crop",
    ],
    time: "1-3 hrs",
  },
  {
    title: "Customized Celebrity-Style Garlands",
    desc: "Customized celebrity-style fresh or artificial flower garlands available for weddings and special events",
    images: [
      "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1464699908537-0954e50791ee?w=600&h=450&fit=crop",
    ],
    time: "Pre-order only",
    badge: "Exclusive",
  },
  {
    title: "Outfit Styling",
    desc: "Professional outfit styling and coordination to ensure your entire look is cohesive and stunning",
    images: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=450&fit=crop",
    ],
    time: "1-2 hrs",
  },
  {
    title: "Jewellery Rentals",
    desc: "Stunning traditional and contemporary jewellery sets available for rent for any occasion",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=450&fit=crop",
    ],
    time: "Flexible",
    badge: "New",
  },
  {
    title: "Hairstyling & Hairdo",
    desc: "Elegant updos, curls, braids and event hairstyles crafted to complement your outfit",
    images: [
      "https://images.unsplash.com/photo-1620331311520-246422fd82f9?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=450&fit=crop",
      "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600&h=450&fit=crop",
    ],
    time: "1-2 hrs",
  },
];

const ImageSlider = ({ images, alt }: { images: string[]; alt: string }) => {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoplay = useCallback(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000);
  }, [images.length]);

  const stopAutoplay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    startAutoplay();
    return stopAutoplay;
  }, [startAutoplay, stopAutoplay]);

  const goTo = (dir: -1 | 1) => {
    stopAutoplay();
    setCurrent((prev) => (prev + dir + images.length) % images.length);
    startAutoplay();
  };

  return (
    <div className="relative overflow-hidden h-48 group/slider">
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`${alt} ${i + 1}`}
            className="w-full h-full object-cover flex-shrink-0"
            loading="lazy"
          />
        ))}
      </div>
      {/* Arrows */}
      <button
        onClick={() => goTo(-1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover/slider:opacity-100 transition-opacity"
        aria-label="Previous"
      >
        <ChevronLeft className="w-4 h-4 text-foreground" />
      </button>
      <button
        onClick={() => goTo(1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover/slider:opacity-100 transition-opacity"
        aria-label="Next"
      >
        <ChevronRight className="w-4 h-4 text-foreground" />
      </button>
      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => { stopAutoplay(); setCurrent(i); startAutoplay(); }}
            className={`w-1.5 h-1.5 rounded-full transition-all ${i === current ? "bg-primary-foreground w-3" : "bg-primary-foreground/50"}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

const ServicesSection = () => (
  <section id="services" className="section-padding bg-card">
    <div className="container max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <p className="section-subtitle">Our Services</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Bespoke event curation<span className="text-accent-gradient"> packages at your doorstep</span>
        </h2>
        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
          Every service tailored to your needs, delivered with care and professionalism
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-background rounded-2xl overflow-hidden group"
          >
            <div className="relative">
              <ImageSlider images={s.images} alt={s.title} />
              {s.badge && (
                <span className="absolute top-3 left-3 z-10 accent-gradient text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  {s.badge}
                </span>
              )}
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{s.time}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />At Your Home</span>
              </div>
              <h5 className="font-display font-semibold text-foreground mb-1">{s.title}</h5>
              <p className="text-muted-foreground text-sm leading-relaxed mb-3">{s.desc}</p>
              <a href="#contact" className="accent-gradient text-primary-foreground px-5 py-2 rounded-full text-xs font-medium inline-block hover:opacity-90 transition-opacity">
                Book Now
              </a>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="text-center mt-10">
        <a href="#contact" className="accent-gradient text-primary-foreground px-6 py-3 rounded-full text-sm font-medium inline-block hover:opacity-90 transition-opacity">
          Book Now
        </a>
      </div>
    </div>
  </section>
);

export default ServicesSection;
