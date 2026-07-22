import { motion } from 'framer-motion';
import { Github, Mail, Phone, MapPin } from 'lucide-react';
import profilePhoto from '@assets/_storage_emulated_0_Android_data_com.miui.gallery_cache_Securi_1784707200928.png';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

export default function Hero() {
  return (
    <section 
      id="top" 
      className="min-h-[100dvh] flex items-center pt-24 pb-12 relative overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-[1fr_400px] gap-12 md:gap-24 items-center"
        >
          <div className="order-2 md:order-1 flex flex-col items-start max-w-3xl">
            <motion.div variants={itemVariants} className="mb-4">
              <span className="text-accent font-medium tracking-widest uppercase text-sm flex items-center gap-2">
                <span className="w-8 h-px bg-accent inline-block"></span>
                Portfolio
              </span>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.1] text-foreground mb-6"
            >
              Anchie Brandon <br className="hidden md:block" />
              <span className="italic font-light text-muted-foreground">Awuro</span>
            </motion.h1>
            
            <motion.div variants={itemVariants} className="space-y-4 mb-10">
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                Full-Stack Developer · Cybersecurity Enthusiast · System Administrator · IoT Developer
              </p>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <MapPin size={16} />
                  Bamenda, Cameroon
                </span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-6">
              <a
                href="mailto:anchiebrandon383@gmail.com"
                className="group flex items-center gap-3 text-sm uppercase tracking-widest font-medium border-b border-foreground pb-1 hover:text-accent hover:border-accent transition-colors"
              >
                <Mail size={16} className="group-hover:text-accent transition-colors" />
                Email Me
              </a>
              
              <a
                href="https://github.com/Btech383"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 text-sm uppercase tracking-widest font-medium border-b border-transparent pb-1 hover:text-accent transition-colors"
              >
                <Github size={16} className="text-muted-foreground group-hover:text-accent transition-colors" />
                GitHub
              </a>

              <a
                href="tel:+237650179275"
                className="group flex items-center gap-3 text-sm uppercase tracking-widest font-medium border-b border-transparent pb-1 hover:text-accent transition-colors"
              >
                <Phone size={16} className="text-muted-foreground group-hover:text-accent transition-colors" />
                +237 650 179 275
              </a>
            </motion.div>
          </div>

          <motion.div 
            variants={itemVariants}
            className="order-1 md:order-2 flex justify-center md:justify-end"
          >
            <div className="relative">
              {/* Subtle decorative background element */}
              <div className="absolute inset-0 bg-accent/10 translate-x-4 translate-y-4 rounded-sm -z-10 hidden md:block"></div>
              
              <div className="relative w-64 h-80 md:w-full md:h-[500px] overflow-hidden rounded-sm bg-muted border border-border">
                {profilePhoto ? (
                  <img
                    src={profilePhoto}
                    alt="Anchie Brandon Awuro"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground font-serif italic">
                    Portrait
                  </div>
                )}
              </div>
              
              <div className="absolute -left-6 -bottom-6 w-32 h-32 border-l border-b border-accent opacity-50 hidden md:block"></div>
              <div className="absolute -right-6 -top-6 w-32 h-32 border-r border-t border-accent opacity-50 hidden md:block"></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
        <div className="w-px h-12 bg-border relative overflow-hidden">
          <motion.div 
            className="w-full h-full bg-foreground"
            animate={{ 
              y: ['-100%', '100%']
            }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "linear"
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
