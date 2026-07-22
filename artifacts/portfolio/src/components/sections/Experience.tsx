import { motion } from 'framer-motion';

const EXPERIENCE = [
  {
    title: "Cybersecurity Intern",
    company: "Skye8",
    location: "Bamenda",
    duration: "Internship",
    description: "Supported cybersecurity operations, vulnerability assessments, and implementation of security best practices.",
  },
  {
    title: "Software Development Trainee",
    company: "Traitz Tech",
    duration: "3 Months",
    description: "Completed intensive software engineering training with practical web application development.",
  },
  {
    title: "Software Freelancer",
    company: "Self-Employed",
    duration: "Present",
    description: "Design and develop websites, full-stack applications, Progressive Web Applications (PWAs), and custom software solutions for clients.",
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-card border-t border-border">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 md:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4 sticky top-32">
              Work <br />
              <span className="italic text-muted-foreground">Experience</span>
            </h2>
            <div className="w-12 h-px bg-accent mb-6 sticky top-48"></div>
          </motion.div>

          <div className="space-y-16">
            {EXPERIENCE.map((job, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.1 * idx, ease: "easeOut" }}
                className="relative pl-8 md:pl-0"
              >
                {/* Timeline line - mobile only */}
                <div className="absolute left-0 top-2 bottom-0 w-px bg-border md:hidden"></div>
                <div className="absolute left-[-4px] top-2.5 w-2 h-2 rounded-full bg-accent md:hidden"></div>
                
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 mb-4">
                  <h3 className="text-xl md:text-2xl font-serif text-foreground">{job.title}</h3>
                  <div className="hidden md:block flex-1 h-px bg-border/50"></div>
                  <span className="text-sm font-medium tracking-widest uppercase text-accent">
                    {job.company}
                  </span>
                </div>
                
                <div className="text-sm text-muted-foreground/70 uppercase tracking-wider mb-4 flex items-center gap-3">
                  <span>{job.duration}</span>
                  {job.location && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-border"></span>
                      <span>{job.location}</span>
                    </>
                  )}
                </div>
                
                <p className="text-muted-foreground leading-relaxed md:text-lg">
                  {job.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
