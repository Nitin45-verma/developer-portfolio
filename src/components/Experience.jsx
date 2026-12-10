import { motion } from 'framer-motion'
import { MapPin, Calendar } from 'lucide-react'
import SectionHeading from './SectionHeading'

const experiences = [
  {
    company: 'WE RNS IT Solutions Pvt. Ltd.',
    role: 'MERN Stack Developer Intern',
    location: 'Jaipur, Rajasthan',
    period: '6 Months',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'Git'],
    bullets: [
      'Assisted in the design, development, and maintenance of full-stack web modules using React.js components, Tailwind CSS styling, and Express.js backend logic, collaborating with senior developers to understand requirements.',
      'Developed and integrated RESTful APIs in Node.js/Express for data exchange between front-end and back-end systems, with MongoDB integration and proper data validation and query handling.',
      'Participated in code reviews, Git version control branching, component debugging, and unit-level testing, while writing clean, maintainable code following best practices and coding standards.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-section-mobile md:py-section bg-bg-secondary">
      <div className="section-container">
        <SectionHeading
          title="Experience"
          subtitle="Where I've applied my skills in real-world settings."
        />

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="card p-6 md:p-8 relative"
            >
              {/* Accent left border */}
              <div className="absolute left-0 top-6 bottom-6 w-[3px] bg-accent rounded-r-full" />

              <div className="ml-3 md:ml-4">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary">
                      {exp.role}
                    </h3>
                    <p className="text-accent text-sm font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} aria-hidden="true" />
                      {exp.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} aria-hidden="true" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2.5">
                  {exp.bullets.map((bullet, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                      className="text-sm text-text-secondary leading-relaxed flex gap-3"
                    >
                      <span className="text-accent mt-1.5 shrink-0">▸</span>
                      {bullet}
                    </motion.li>
                  ))}
                </ul>

                {/* Technologies */}
                {exp.technologies && (
                  <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-border">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-bg-primary text-text-muted text-xs border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
