import { motion } from "framer-motion";

const posts = [
  { title: "5 Bridal Makeup Tips for a Flawless Wedding Day", category: "Bridal", time: "4 min read", desc: "From prepping your skin weeks before to choosing the right foundation - these tips will make sure you glow on your big day.", image: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&h=400&fit=crop" },
  { title: "How to Make Your Henna Last Longer", category: "Henna", time: "3 min read", desc: "Want your mehndi to stay dark and vibrant for weeks? Follow these expert aftercare tips for the best results.", image: "https://images.unsplash.com/photo-1591228127791-8e2eaef098d3?w=600&h=400&fit=crop" },
  { title: "Choosing the Perfect Hairstyle for Your Outfit", category: "Hairstyling", time: "5 min read", desc: "Whether you're wearing a saree, lehenga, or Western dress - here's how to pick a hairstyle that complements your look.", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop" },
];

const BlogSection = () => (
  <section id="blog" className="section-padding bg-background">
    <div className="container max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <p className="section-subtitle">Beauty Tips</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Expert beauty<span className="text-accent-gradient"> advice</span>
        </h2>
        <p className="text-muted-foreground mt-3">Tips and tricks from Priya to help you look and feel your best</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-2xl overflow-hidden group cursor-pointer"
          >
            <div className="overflow-hidden h-48">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="accent-gradient text-primary-foreground text-xs px-3 py-0.5 rounded-full">{p.category}</span>
                <span className="text-xs text-muted-foreground">{p.time}</span>
              </div>
              <h4 className="font-display font-semibold text-foreground mb-2">{p.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BlogSection;
