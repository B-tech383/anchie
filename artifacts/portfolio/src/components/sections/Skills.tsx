import { motion } from 'framer-motion';

const SKILLS = [
  {
    category: "Programming",
    items: ["PHP", "Python", "C/C++", "JavaScript", "HTML5", "CSS3"]
  },
  {
    category: "Frameworks",
    items: ["Express.js", "Tailwind CSS", "PWAs"]
  },
  {
    category: "Databases",
    items: ["MySQL", "Database Design"]
  },
  {
    category: "Infrastructure",
    items: ["Linux Administration", "System Administration"]
  },
  {
    category: "Cybersecurity",
    items: ["Network Security", "Vulnerability Assessment"]
  },
  {
    category: "Electronics",
    items: ["Proteus", "IoT", "Hardware–Software Integration"]
  }
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="skills" className="py-24 md:py-32 bg-background border-t border-border">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 md:mb-24 flex flex-col items-center text-center"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm mb-4">Competencies</span>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground">
            Core <span className="italic text-muted-foreground">Skills</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16"
        >
          {SKILLS.map((skillGroup, idx) => (
            <motion.div key={idx} variants={itemVariants} className="group">
              <h3 className="text-lg font-serif text-foreground mb-6 flex items-center gap-4">
                <span className="text-accent/50 font-sans text-sm">0{idx + 1}</span>
                {skillGroup.category}
                <div className="flex-1 h-px bg-border group-hover:bg-accent/30 transition-colors ml-4"></div>
              </h3>
              
              <ul className="space-y-3">
                {skillGroup.items.map((item, i) => (
                  <li key={i} className="flex items-start text-muted-foreground">
                    <span className="mr-3 text-accent mt-1.5">•</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
