import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-card relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 md:gap-24">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              Professional <br />
              <span className="italic text-muted-foreground">Profile</span>
            </h2>
            <div className="w-12 h-px bg-accent mb-6"></div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="prose prose-lg dark:prose-invert">
              <p className="text-xl md:text-2xl leading-relaxed text-foreground font-light mb-8">
                Innovative Computer Engineering student with hands-on experience bridging software, security, and hardware.
              </p>
              
              <div className="space-y-6 text-muted-foreground text-base md:text-lg leading-relaxed">
                <p>
                  Currently a Level 400 student at the National Higher Polytechnic Institute (NAHPI), University of Bamenda, I have cultivated a multidisciplinary skill set that spans full-stack web development, cybersecurity, database management, and Linux system administration.
                </p>
                <p>
                  My expertise extends into hardware via IoT integration and electronic system design, allowing me to build solutions that connect the physical and digital worlds. I am deeply experienced in delivering client-focused software solutions, collaborating effectively in multidisciplinary teams, and leading academic initiatives.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-2 gap-8 border-t border-border pt-8">
                <div>
                  <h3 className="text-sm uppercase tracking-widest text-foreground font-medium mb-2">Education</h3>
                  <p className="text-muted-foreground">B.Eng Computer Engineering</p>
                  <p className="text-sm text-muted-foreground/70">NAHPI (Exp. 2029)</p>
                </div>
                <div>
                  <h3 className="text-sm uppercase tracking-widest text-foreground font-medium mb-2">Leadership</h3>
                  <p className="text-muted-foreground">Class Coordinator</p>
                  <p className="text-sm text-muted-foreground/70">Multidisciplinary teams</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
