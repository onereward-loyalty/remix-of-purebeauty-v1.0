import { Instagram, Phone, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-foreground text-background py-12 px-6">
    <div className="container max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="Pure Beauty by Priya" className="w-9 h-9 rounded-full object-cover" />
            <span className="font-display font-bold text-lg">Pure Beauty</span>
          </div>
          <p className="text-background/60 text-sm leading-relaxed">Premium at-home beauty services in Edmonton, Alberta. Bringing luxury beauty to your doorstep.</p>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4">Quick Links</h4>
          <div className="space-y-2">
            {["Services", "About", "Reviews", "Gallery", "FAQ", "Contact"].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="block text-background/60 hover:text-background text-sm transition-colors">{l}</a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4">Contact</h4>
          <div className="space-y-3">
            <a href="tel:+15879265524" className="flex items-center gap-2 text-background/60 hover:text-background text-sm transition-colors">
              <Phone className="w-4 h-4" /> +1 (587) 926-5524
            </a>
            <a href="mailto:priyaspurebeauty@gmail.com" className="flex items-center gap-2 text-background/60 hover:text-background text-sm transition-colors">
              <Mail className="w-4 h-4" /> priyaspurebeauty@gmail.com
            </a>
            <a href="https://instagram.com/purebeautybypriya" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-background/60 hover:text-background text-sm transition-colors">
              <Instagram className="w-4 h-4" /> @purebeautybypriya
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 pt-6 text-center">
        <p className="text-background/40 text-xs">
          © 2026 Pure Beauty by Priya. All rights reserved. Created by{" "}
          <a
            href="https://eliteaistudio.ca"
            target="_blank"
            rel="noopener noreferrer"
            className="text-background/60 hover:text-background underline transition-colors"
          >
            EliteAI Studio
          </a>
          .
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
