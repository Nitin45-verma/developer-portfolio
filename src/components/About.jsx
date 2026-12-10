import { motion } from 'framer-motion'
import { Briefcase, Globe, Server, Languages, Trophy } from 'lucide-react'
import SectionHeading from './SectionHeading'

const highlights = [
  {
    icon: Briefcase,
    title: '1 Year MERN Experience',
    desc: 'Professional course + 6-month industry internship',
  },
  {
    icon: Globe,
    title: 'Client-Facing Projects',
    desc: 'Independently shipped live websites for paying clients',
  },
  {
    icon: Server,
    title: 'Full Stack & Deployment',
    desc: 'React.js frontend, Express/MongoDB APIs & AWS EC2',
  },
]

const personalDetails = [
  {
    icon: Languages,
    label: 'Languages',
    value: 'Hindi (Native), English (Professional Working Proficiency)',
  },
  {
    icon: Trophy,
    label: 'Hobbies',
    value: 'Playing Cricket, Watching Cricket Match Analysis',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

export default function About() {
  return (
    <section id="about" className="py-section-mobile md:py-section bg-bg-secondary">
      <div className="section-container">
        <SectionHeading
          title="About Me"
          subtitle="Getting things built — from concept to deployed product."
        />

        <div className="grid md:grid-cols-5 gap-10 md:gap-14 items-start">
          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="md:col-span-3 space-y-4"
          >
            <p className="text-text-secondary leading-relaxed">
              I'm a <span className="text-text-primary font-medium">Full Stack Web Developer (MERN Stack)</span> with
              1 year of hands-on experience — combining a comprehensive professional software development course
              and a <span className="text-text-primary font-medium">6-month industry internship at WE RNS IT Solutions Pvt. Ltd.</span> —
              alongside a track record of independently shipping production-ready web applications.
            </p>
            <p className="text-text-secondary leading-relaxed">
              I specialize in building responsive user interfaces with React.js and Tailwind CSS, designing
              secure and scalable REST APIs using Node.js and Express.js, and managing database infrastructure
              with MongoDB. I'm comfortable with Git/GitHub workflows, AWS cloud deployment (EC2 &amp; PM2),
              and am currently building foundational knowledge of <span className="text-text-primary font-medium">TypeScript</span>.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Enthusiastic about optimizing server-side performance, technical SEO, and leveraging
              AI-assisted development workflows to deliver reliable, maintainable software — whether
              working remotely or on-site from Jaipur.
            </p>

            {/* Languages & Hobbies */}
            <div className="pt-2 grid sm:grid-cols-2 gap-3">
              {personalDetails.map((detail) => (
                <div
                  key={detail.label}
                  className="rounded-lg border border-border bg-bg-card/60 px-4 py-3 flex items-start gap-3"
                >
                  <detail.icon size={16} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-0.5">
                      {detail.label}
                    </p>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {detail.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="md:col-span-2 space-y-4"
          >
            {highlights.map((item) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className="card p-5 flex gap-4 items-start"
              >
                <div className="p-2.5 rounded-lg bg-accent/10 text-accent shrink-0">
                  <item.icon size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-text-primary mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
