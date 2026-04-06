import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Quote } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", service: "", date: "", time: "", location: "", message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim()) {
      toast({ title: "Please fill in your name and email", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke('send-booking-emails', {
        body: formData,
      });

      if (error) throw error;

      toast({
        title: "Booking request sent! ✨",
        description: "We've sent you a confirmation email. We'll get back to you within 24 hours.",
      });
      setFormData({ name: "", email: "", phone: "", service: "", date: "", time: "", location: "", message: "" });
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = "w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <section id="contact" className="section-padding bg-card">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Book your at-home<span className="text-accent-gradient"> beauty session</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
            Fill out the form and we'll get back to you within a few hours to confirm your appointment.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4 mb-8">
              <a href="tel:+15879265524" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
                <div className="w-10 h-10 rounded-lg accent-gradient flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-sm">+1 (587) 926-5524</span>
              </a>
              <a href="mailto:priyaspurebeauty@gmail.com" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
                <div className="w-10 h-10 rounded-lg accent-gradient flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-sm">priyaspurebeauty@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 text-foreground">
                <div className="w-10 h-10 rounded-lg accent-gradient flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-sm">Edmonton, Alberta & surrounding areas</span>
              </div>
            </div>
            <div className="bg-background rounded-2xl p-6 border border-border">
              <Quote className="w-8 h-8 text-primary mb-3" />
              <p className="text-foreground text-sm italic leading-relaxed mb-4">
                "Priya made my wedding day so special. Having her come to my home took away so much stress."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full accent-gradient flex items-center justify-center text-primary-foreground font-bold text-xs">N</div>
                <div>
                  <p className="font-display font-semibold text-foreground text-sm">Neha Singh</p>
                  <p className="text-muted-foreground text-xs">Bridal Makeup & Styling</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-background rounded-2xl p-6 border border-border space-y-4"
          >
            <h3 className="font-display font-bold text-foreground text-xl mb-2">Book Your Home Visit</h3>
            <input type="text" placeholder="Full Name *" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} />
            <input type="email" placeholder="Email Address *" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} />
            <input type="tel" placeholder="Phone Number" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputClass} />
            <select value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className={inputClass}>
              <option value="">Select a service...</option>
              <option>Bridal Makeup</option>
              <option>Party Makeup</option>
              <option>Hairstyling / Hairdo</option>
              <option>Henna / Mehndi</option>
              <option>Saree Draping</option>
              <option>Jewellery Rental</option>
              <option>Complete Package</option>
              <option>Other</option>
            </select>
            <div className="grid grid-cols-2 gap-4">
              <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className={inputClass} />
              <select value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} className={inputClass}>
                <option value="">Select a time...</option>
                {["8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM"].map(t => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <input type="text" placeholder="Your Location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className={inputClass} />
            <textarea placeholder="Message" rows={3} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`${inputClass} resize-none`} />
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full accent-gradient text-primary-foreground py-3 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isSubmitting ? "Sending..." : "Request Home Visit"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
