import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import SectionHeading from './SectionHeading'
import SpecularButton from './SpecularButton'

const projects = [
  {
    title: 'S Kumar Decor',
    tagline: 'Business Web Platform',
    badge: 'Live Project',
    description:
      'Independently designed, developed, and deployed a production-grade business website from scratch for a real, paying wedding and decoration client — featuring responsive Tailwind CSS layouts, Framer Motion animations, and complete technical SEO (JSON-LD schema, XML sitemap, and Google Search Console indexing) improving search visibility and Core Web Vitals.',
    differentiator: 'Real paying client project shipped end-to-end with production technical SEO.',
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'JSON-LD', 'Technical SEO'],
    liveUrl: 'https://www.skumarevent.in/',
  },
  {
    title: 'Kushank Tour & Travel',
    tagline: 'Travel Services Website',
    badge: 'Client Project',
    description:
      'Designed, developed, and deployed a responsive website for a real client’s private driver service in Jaipur (airport transfers, corporate trips, sightseeing, outstation) with direct WhatsApp and phone booking, on-page SEO (titles, meta descriptions, Open Graph tags, indexing directives), and Google Business Profile & website verification setup.',
    differentiator: 'Live client project with direct WhatsApp/phone booking and local SEO targeting.',
    tech: ['Responsive Web Design', 'Technical SEO', 'Open Graph', 'Google Business Profile', 'Vercel'],
    liveUrl: 'https://kushank-travels.vercel.app',
  },
  {
    title: 'HomeBudget',
    tagline: 'Housewives Expense Tracker',
    badge: 'Live Project',
    description:
      'Mobile-first household expense tracker enabling users to record daily expenses, track monthly budgets, and view financial summaries and analytics across devices. Built with secure RESTful APIs featuring Google OAuth 2.0 sign-in, an email OTP flow (Nodemailer/Gmail SMTP), JWT-protected routes, and a backend deployed on a self-configured AWS EC2 Ubuntu server using PM2.',
    differentiator: 'Self-deployed on AWS EC2 Ubuntu with PM2, Google OAuth 2.0, and Email OTP.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'AWS EC2 (PM2)', 'Google OAuth 2.0', 'JWT', 'Nodemailer'],
    liveUrl: 'https://home-exp.vercel.app',
  },
  {
    title: 'Real Estate Platform',
    tagline: 'Full Stack Property Marketplace',
    badge: 'Live Project',
    description:
      'Full-stack real estate marketplace enabling users to list, browse, search, filter, and buy or sell properties with image uploads. Built with complete ownership of the UI, scalable RESTful APIs, MongoDB schemas for property, user, and transaction data, and a role-gated admin panel for managing listings, users, and platform content.',
    differentiator: 'Complete buy/sell workflow, image uploads, and role-gated admin panel.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'JWT'],
    liveUrl: 'https://nitin-real-state.vercel.app',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Projects() {
  return (
    <section id="projects" className="py-section-mobile md:py-section">
      <div className="section-container">
        <SectionHeading
          title="Featured Projects"
          subtitle="Real-world applications I've designed, built, and deployed."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="card p-6 md:p-8 group"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    {project.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-accent/10 text-accent border border-accent/25">
                        {project.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-accent/80 mt-1">
                    {project.tagline}
                  </p>
                </div>
                <SpecularButton
                  as="a"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 self-start"
                  size="sm"
                  aria-label={`View ${project.title} live site`}
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  View Live Site
                </SpecularButton>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Differentiator */}
              <p className="text-xs text-accent/90 font-medium mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                {project.differentiator}
              </p>

              {/* Tech stack tags */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-bg-secondary text-text-muted text-xs border border-border"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
