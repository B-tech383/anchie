import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const PROJECTS = [
  {
    name: "Mavoranix",
    link: "https://mavoranix.com",
    displayLink: "mavoranix.com",
    description: "Full-stack web application designed with modern principles and robust back-end architecture.",
    tags: ["Full-Stack", "Web App"]
  },
  {
    name: "IoT Hospital Management System",
    description: "IoT-integrated hospital management platform bridging physical sensors with real-time digital monitoring systems.",
    tags: ["IoT", "Hardware Integration", "Dashboard"]
  },
  {
    name: "Medical Consultation System",
    description: "Team project for medical consultation facilitating patient-doctor interactions and digital health records.",
    tags: ["Team Lead", "Healthcare", "Web App"]
  },
  {
    name: "Wé Inventory Management",
    description: "Comprehensive inventory management system. Built for BCC Challenge and awarded 3rd Place.",
    tags: ["Award Winning", "Database Design", "System Admin"]
  }
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <section id="projects" className="py-24 md:py-32 bg-background border-t border-border">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="text-accent font-medium tracking-widest uppercase text-sm mb-4 block">Selected Work</span>
            <h2 className="text-3xl md:text-5xl font-serif text-foreground">
              Featured <span className="italic text-muted-foreground">Projects</span>
            </h2>
          </div>
          <div className="w-full md:w-1/3 h-px bg-border"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8 lg:gap-12"
        >
          {PROJECTS.map((project, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="group border border-border bg-card p-8 md:p-10 hover:border-accent/50 transition-colors duration-500 flex flex-col h-full"
            >
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[11px] uppercase tracking-widest text-muted-foreground border border-border px-3 py-1 bg-background/50">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-2xl font-serif text-foreground mb-4">{project.name}</h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {project.description}
                </p>
              </div>

              {project.link ? (
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-medium text-foreground hover:text-accent transition-colors self-start"
                >
                  <ExternalLink size={16} />
                  {project.displayLink}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted-foreground/50 self-start">
                  Internal Project
                </span>
              )}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
