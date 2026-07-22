import { motion } from 'framer-motion';
import { Mail, Github, Phone, MapPin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background pt-24 pb-12 border-t border-border relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid md:grid-cols-2 gap-16 mb-24"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-8">
              Let's create <br />
              <span className="italic text-muted-foreground">together.</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-md mb-10">
              Available for freelance opportunities, full-time roles, and collaborations on innovative projects.
            </p>
            <a
              href="mailto:anchiebrandon383@gmail.com"
              className="inline-flex items-center justify-center px-8 py-4 bg-foreground text-background hover:bg-accent hover:text-accent-foreground transition-all duration-300 text-sm font-medium tracking-widest uppercase group"
            >
              Get in Touch
              <ArrowUp className="ml-2 w-4 h-4 rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          <div className="flex flex-col md:items-end justify-center">
            <div className="space-y-6">
              <a href="mailto:anchiebrandon383@gmail.com" className="group flex items-center gap-4 text-foreground hover:text-accent transition-colors">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:border-accent transition-colors">
                  <Mail size={18} />
                </div>
                <span className="text-lg">anchiebrandon383@gmail.com</span>
              </a>
              
              <a href="tel:+237650179275" className="group flex items-center gap-4 text-foreground hover:text-accent transition-colors">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:border-accent transition-colors">
                  <Phone size={18} />
                </div>
                <span className="text-lg">+237 650 179 275</span>
              </a>
              
              <div className="group flex items-center gap-4 text-foreground">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center">
                  <MapPin size={18} />
                </div>
                <span className="text-lg">Bamenda, Cameroon</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xl font-serif font-semibold tracking-wide text-foreground">
            ABA.
          </div>
          
          <p className="text-sm text-muted-foreground uppercase tracking-widest text-center">
            © {new Date().getFullYear()} Anchie Brandon Awuro. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6">
            <a 
              href="https://github.com/Btech383" 
              target="_blank" 
              rel="noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            
            <button 
              onClick={scrollToTop}
              className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Decorative large background text */}
      <div className="absolute -bottom-20 left-0 right-0 overflow-hidden pointer-events-none opacity-5 flex justify-center -z-10">
        <span className="text-[15vw] font-serif font-bold whitespace-nowrap">BRANDON</span>
      </div>
    </footer>
  );
}
