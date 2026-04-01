import { motion } from "framer-motion";
import bridalProducts from "@/assets/bridal-makeup-2.jpg";
import henna1 from "@/assets/henna-1.jpg";
import henna2 from "@/assets/henna-2.jpg";
import sareeDraping from "@/assets/saree-draping-2.jpg";
import garlands from "@/assets/garlands-2.jpg";

const galleryImages = [
  { src: bridalMakeup, alt: "Bridal Makeup Look", span: "row-span-2" },
  { src: henna1, alt: "Henna Art", span: "" },
  { src: sareeDraping, alt: "Saree Draping", span: "" },
  { src: henna2, alt: "Mehndi Design", span: "" },
  { src: garlands, alt: "Flower Garlands", span: "" },
];

const GallerySection = () => (
  <section id="gallery" className="section-padding bg-background">
    <div className="container max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="section-subtitle">Gallery</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Our work speaks<span className="text-accent-gradient"> for itself</span>
          </h2>
        </div>
        <a href="https://instagram.com/purebeautybypriya" target="_blank" rel="noopener noreferrer" className="hidden md:inline-block accent-gradient text-primary-foreground px-5 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
          Follow on Instagram
        </a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
        {galleryImages.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-2xl overflow-hidden group ${i === 0 ? "row-span-2" : ""}`}
          >
            <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
