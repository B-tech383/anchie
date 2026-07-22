import { motion } from 'framer-motion';

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-32 bg-card border-t border-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 md:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              Academic <br />
              <span className="italic text-muted-foreground">Background</span>
            </h2>
            <div className="w-12 h-px bg-accent"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="border-l border-border pl-8 py-4 relative"
          >
            <div className="absolute left-[-4px] top-6 w-2 h-2 rounded-full bg-accent"></div>
            
            <span className="text-sm font-medium tracking-widest uppercase text-accent mb-2 block">
              Expected Graduation: 2028/2029
            </span>
            <h3 className="text-2xl md:text-3xl font-serif text-foreground mb-3">
              Bachelor of Engineering in Computer Engineering
            </h3>
            <p className="text-lg text-muted-foreground">
              National Higher Polytechnic Institute (NAHPI) <br/>
              University of Bamenda
            </p>
            
            <div className="mt-8 pt-8 border-t border-border flex gap-12">
              <div>
                <span className="block text-sm uppercase tracking-widest text-muted-foreground mb-2">Languages</span>
                <p className="text-foreground">English <span className="text-muted-foreground text-sm ml-1">(Fluent)</span></p>
                <p className="text-foreground mt-1">French <span className="text-muted-foreground text-sm ml-1">(Beginner)</span></p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
