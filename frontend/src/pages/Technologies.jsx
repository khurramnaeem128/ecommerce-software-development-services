
import { motion } from 'framer-motion'
import {
  Code2,
  Database,
  Cloud,
  Layers,
  Smartphone,
  Zap,
} from 'lucide-react'

const technologyGroups = [
  {
    category: 'FRONTEND DEVELOPMENT',
    icon: Code2,
    description: 'Modern interfaces and responsive shopping experiences.',
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
  },
  {
    category: 'BACKEND DEVELOPMENT',
    icon: Database,
    description: 'Reliable server-side applications and business logic.',
    technologies: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs'],
  },
  {
    category: 'DATABASES',
    icon: Layers,
    description: 'Structured data storage and efficient information management.',
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
  },
  {
    category: 'E-COMMERCE PLATFORMS',
    icon: Smartphone,
    description: 'Flexible platforms for building and managing online stores.',
    technologies: ['Shopify', 'WooCommerce', 'WordPress', 'Custom Platforms'],
  },
  {
    category: 'INTEGRATIONS & AUTOMATION',
    icon: Zap,
    description: 'Connected systems and automated business workflows.',
    technologies: ['n8n', 'Webhooks', 'Payment APIs', 'Shipping APIs', 'Third-party APIs'],
  },
  {
    category: 'CLOUD & DEVELOPMENT TOOLS',
    icon: Cloud,
    description: 'Tools for development, collaboration and deployment.',
    technologies: ['Git', 'GitHub', 'Vercel', 'VS Code', 'Postman'],
  },
]

const reveal = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
}

const viewportSettings = {
  once: false,
  amount: 0.15,
}

const cardReveal = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
}

function Technologies() {
  return (
    <>
      {/* PAGE HERO */}
      <motion.section
        className="page-hero"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        <div className="container">
          <motion.span
            className="section-tag"
            variants={reveal}
          >
            OUR TECHNOLOGY STACK
          </motion.span>

          <motion.h1 variants={reveal}>
            The Right Technology for
            <span className="gradient-text">
              {' '}Better Commerce.
            </span>
          </motion.h1>

          <motion.p variants={reveal}>
            We select modern, reliable technologies to create secure,
            scalable and high-performing e-commerce experiences.
          </motion.p>
        </div>
      </motion.section>

      {/* TECHNOLOGY SECTION */}
      <section className="technology-section section-padding">
        <div className="container">

          {/* SECTION HEADING */}
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            variants={reveal}
          >
            <div>
              <span className="section-tag">
                TOOLS & TECHNOLOGIES
              </span>

              <h2>Our Development Ecosystem</h2>

              <p>
                A carefully selected technology stack for different
                business requirements and project needs.
              </p>
            </div>
          </motion.div>

          {/* TECHNOLOGY CARDS */}
          <motion.div
            className="technology-grid"
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
          >
            {technologyGroups.map((group) => {
              const Icon = group.icon

              return (
                <motion.article
                  className="technology-card"
                  key={group.category}
                  variants={cardReveal}
                  whileHover={{
                    y: -8,
                    transition: {
                      duration: 0.25,
                    },
                  }}
                >
                  <motion.div
                    className="technology-icon"
                    whileHover={{
                      scale: 1.12,
                      rotate: 6,
                    }}
                    transition={{ duration: 0.25 }}
                  >
                    <Icon size={27} />
                  </motion.div>

                  <span className="section-tag">
                    {group.category}
                  </span>

                  <h3>
                    {group.category
                      .toLowerCase()
                      .replace(/\b\w/g, (letter) => letter.toUpperCase())}
                  </h3>

                  <p>{group.description}</p>

                  <div className="technology-tags">
                    {group.technologies.map((technology, index) => (
                      <motion.span
                        key={technology}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={viewportSettings}
                        transition={{
                          duration: 0.35,
                          delay: index * 0.05,
                        }}
                      >
                        {technology}
                      </motion.span>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </motion.div>

        </div>
      </section>
    </>
  )
}

export default Technologies
