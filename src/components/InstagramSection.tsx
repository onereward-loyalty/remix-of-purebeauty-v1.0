import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

const igImages = [
  { src: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=400&h=400&fit=crop", alt: "Bridal makeup look" },
  { src: "https://images.unsplash.com/photo-1591228127791-8e2eaef098d3?w=400&h=400&fit=crop", alt: "Henna art design" },
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop", alt: "Hairstyling for event" },
  { src: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=400&h=400&fit=crop", alt: "Party makeup" },
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=400&fit=crop", alt: "Wedding styling" },
  { src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=400&fit=crop", alt: "Saree draping" },
];

const InstagramSection = () => (
  <section className="section-padding bg-card">
    <div className="container max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <p className="section-subtitle">Instagram</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Follow us on<span className="text-accent-gradient"> Instagram</span>
        </h2>
        <p className="text-muted-foreground mt-3 text-sm">See our latest work, behind-the-scenes moments, and beauty inspiration</p>
        <a href="https://www.instagram.com/purebeautybypriya" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline text-sm mt-3">
          <Instagram className="w-4 h-4" /> @purebeautybypriya
        </a>
      </div>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {igImages.map((img, i) => (
          <motion.a
            key={i}
            href="https://www.instagram.com/purebeautybypriya"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="aspect-square rounded-xl overflow-hidden group"
          >
            <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

export default InstagramSection;
