import { motion } from "framer-motion";
import bridalProducts from "@/assets/bridal-makeup-2.jpg";
import henna1 from "@/assets/henna-1.jpg";
import henna2 from "@/assets/henna-2.jpg";
import sareeDraping from "@/assets/saree-draping-2.jpg";
import garlands from "@/assets/garlands-2.jpg";
import client1 from "@/assets/IMG-20260608-WA0053.jpg";
import client2 from "@/assets/IMG-20260608-WA0057.jpg";
import client3 from "@/assets/IMG-20260608-WA0067.jpg";
import client4 from "@/assets/IMG-20260608-WA0083.jpg";
import client5 from "@/assets/IMG-20260608-WA0089.jpg";
import client6 from "@/assets/IMG-20260608-WA0092.jpg";
import client7 from "@/assets/IMG-20260608-WA0093.jpg";
import client8 from "@/assets/IMG-20260701-WA0056.jpg";
import client9 from "@/assets/IMG-20260701-WA0057.jpg";
import client10 from "@/assets/IMG-20260701-WA0059.jpg";

const galleryImages = [
  { src: bridalProducts, alt: "Beauty Products", span: "row-span-2" },
  { src: henna1, alt: "Henna Art", span: "" },
  { src: sareeDraping, alt: "Saree Draping", span: "" },
  { src: henna2, alt: "Mehndi Design", span: "" },
  { src: garlands, alt: "Flower Garlands", span: "" },
  { src: client1, alt: "Glam party makeup with updo hairstyle", span: "" },
  { src: client2, alt: "Soft glam makeup look", span: "" },
  { src: client3, alt: "Classic bold lip makeup look", span: "" },
  { src: client4, alt: "Saree draping and styling for family event", span: "" },
  { src: client5, alt: "Graduation day makeup and hairstyling", span: "" },
  { src: client6, alt: "Classical dance performance makeup", span: "" },
  { src: client7, alt: "Traditional dance makeup and hairstyling", span: "" },
  { src: client8, alt: "Traditional ceremony makeup and styling", span: "" },
  { src: client9, alt: "Half saree ceremony styling", span: "" },
  { src: client10, alt: "Traditional bridal braid with jasmine flowers", span: "" },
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
