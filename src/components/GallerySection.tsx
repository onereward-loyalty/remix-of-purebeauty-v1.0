import { motion } from "framer-motion";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&h=800&fit=crop", alt: "Bridal Makeup Look", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=500&fit=crop", alt: "Hairstyling", span: "" },
  { src: "https://images.unsplash.com/photo-1591228127791-8e2eaef098d3?w=400&h=500&fit=crop", alt: "Henna Art", span: "" },
  { src: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=400&h=350&fit=crop", alt: "Party Makeup", span: "" },
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=350&fit=crop", alt: "Event Styling", span: "" },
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
