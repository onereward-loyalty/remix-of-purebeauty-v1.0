import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Pranitha", service: "Bridal Makeup & Styling", initial: "P", text: "Priya came to my home for my bridal makeup and I couldn't have been happier! She made me feel so relaxed and beautiful. Every guest complimented my look!" },
  { name: "Nisha", service: "Party Makeup", initial: "N", text: "The convenience of having professional makeup done at home is priceless. Priya's attention to detail and use of quality products really shows in the results." },
  { name: "Madhura", service: "Bridal Henna", initial: "M", text: "The henna designs were absolutely stunning. Priya's artistry is next level - intricate, detailed, and she was so patient with all my requests." },
  { name: "Sameera", service: "Jewellery Rental", initial: "S", text: "Rented jewellery from Pure Beauty for my sister's wedding. Beautiful collection and Priya helped me pick the perfect pieces to match my outfit!" },
  { name: "Himaja", service: "Full Styling Package", initial: "H", text: "I booked Priya for my engagement party. She did my makeup, hair and saree draping all at my home. Total game changer - highly recommend!" },
  { name: "Aruna", service: "Saree Draping", initial: "A", text: "Best at-home beauty service I've ever experienced! The saree draping was flawless and Priya made me feel like a star." },
  { name: "Akshaya", service: "Hairstyling & Hairdo", initial: "A", text: "Priya did the most elegant hairstyle for my reception. She understood exactly what I wanted and executed it perfectly!" },
  { name: "Vinitha", service: "Outfit Styling", initial: "V", text: "Amazing outfit styling for my engagement. Priya coordinated everything from jewellery to draping - I looked absolutely stunning!" },
  { name: "Kadambari", service: "Bridal Makeup & Styling", initial: "K", text: "Priya's bridal package was worth every penny. She transformed me completely and I felt like a queen on my wedding day!" },
  { name: "Rukshana", service: "Party Makeup", initial: "R", text: "Booked Priya for a family function and she did an incredible job. The makeup lasted all night and I got so many compliments!" },
  { name: "Bhandavi", service: "Garlands", initial: "B", text: "The garlands Priya arranged for our wedding were absolutely beautiful. Fresh flowers, stunning designs - exactly what we envisioned!" },
  { name: "Chantal", service: "Bridal Henna", initial: "C", text: "Priya's henna work is pure artistry. The intricate designs she created for my wedding were beyond my expectations. Highly recommend!" },
  { name: "Shymala", service: "Full Styling Package", initial: "S", text: "From makeup to saree draping to hairstyling - Priya handled everything with such grace and professionalism. A true artist!" },
];

const ReviewsSection = () => (
  <section id="reviews" className="section-padding bg-card">
    <div className="container max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <p className="section-subtitle">Reviews</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Loved by<span className="text-accent-gradient"> our clients</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-background rounded-2xl p-6"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-foreground text-sm leading-relaxed mb-5">"{r.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full accent-gradient flex items-center justify-center text-primary-foreground font-bold text-xs">
                {r.initial}
              </div>
              <div>
                <h5 className="font-display font-semibold text-foreground text-sm">{r.name}</h5>
                <p className="text-muted-foreground text-xs">{r.service}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ReviewsSection;
