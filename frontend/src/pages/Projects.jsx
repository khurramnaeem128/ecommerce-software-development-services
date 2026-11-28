
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight } from 'lucide-react'

const projects = [
  {
    number: '01',
    category: 'CUSTOM E-COMMERCE',
    title: 'Modern Fashion Store',
    description:
      'A modern shopping experience featuring product discovery, responsive layouts and a streamlined checkout journey.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    visual: 'fashion',
    image:
      'https://images.unsplash.com/photo-1570857502809-08184874388e?fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE4fHx8ZW58MHx8fHx8&ixlib=rb-4.1.0&q=60&w=3000',
    imageAlt: 'Modern fashion retail store with clothing displays',
  },
  {
    number: '02',
    category: 'SHOPIFY DEVELOPMENT',
    title: 'Premium Lifestyle Store',
    description:
      'A tailored Shopify storefront designed to present products beautifully and make shopping simple.',
    tags: ['Shopify', 'Liquid', 'JavaScript'],
    visual: 'lifestyle',
    image:
      'https://images.unsplash.com/photo-1723641275834-ea3562ae46d9?auto=format&blend=000000&blend-alpha=10&blend-mode=normal&blend-w=1&crop=faces%2Cedges&fit=crop&h=630&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzQ0NjI1NDU1fA&ixlib=rb-4.0.3&mark=https%3A%2F%2Fimages.unsplash.com%2Fopengraph%2Flogo.png&mark-align=top%2Cleft&mark-pad=50&mark-w=64&q=60&w=1200',
    imageAlt: 'Minimal premium lifestyle and home interior',
  },
  {
    number: '03',
    category: 'E-COMMERCE AUTOMATION',
    title: 'Smart Order Management',
    description:
      'An automated workflow concept for order notifications, customer communication and business operations.',
    tags: ['n8n', 'APIs', 'Webhooks'],
    visual: 'automation',
    image:
      'https://log.wheeley.in/assets/ecommerce-brSXbhGf.png',
    imageAlt: 'E-commerce warehouse order processing and fulfilment',
  },
]

const reveal = {
  hidden: {
    opacity: 0,
    y: 35,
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
    y: 40,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

function Projects() {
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
            OUR WORK
          </motion.span>

          <motion.h1 variants={reveal}>
            Digital Experiences
            <span className="gradient-text">
              {' '}That Make an Impact.
            </span>
          </motion.h1>

          <motion.p variants={reveal}>
            Explore examples of the e-commerce experiences and business
            solutions we can create for modern brands.
          </motion.p>
        </div>
      </motion.section>

      {/* PROJECTS SECTION */}
      <section className="projects-section section-padding">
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
                SELECTED PROJECT CONCEPTS
              </span>

              <h2>Solutions in Focus</h2>

              <p>
                Different approaches to building better online shopping
                experiences and smarter business operations.
              </p>
            </div>
          </motion.div>

          {/* PROJECT CARDS */}
          <motion.div
            className="projects-grid"
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
          >
            {projects.map((project) => (
              <motion.article
                className="project-card"
                key={project.number}
                variants={cardReveal}
                whileHover={{
                  y: -9,
                  transition: {
                    duration: 0.25,
                  },
                }}
              >
                {/* PROJECT IMAGE */}
                <div
                  className={`project-visual project-visual-${project.visual}`}
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    minHeight: '260px',
                    height: '260px',
                    background: '#17213d',
                  }}
                >
                  <motion.img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    initial={{ scale: 1.08, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={viewportSettings}
                    transition={{
                      duration: 0.8,
                      ease: 'easeOut',
                    }}
                    whileHover={{ scale: 1.06 }}
                    style={{
                      width: '100%',
                      height: '100%',
                      position: 'absolute',
                      inset: 0,
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />

                  {/* IMAGE OVERLAY */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(8, 15, 35, 0.42), transparent 45%, rgba(8, 15, 35, 0.18))',
                      pointerEvents: 'none',
                    }}
                  />

                  <motion.span
                    className="project-visual-label"
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportSettings}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    style={{
                      position: 'absolute',
                      top: '18px',
                      left: '18px',
                      zIndex: 2,
                    }}
                  >
                    PROJECT CONCEPT {project.number}
                  </motion.span>
                </div>

                {/* PROJECT CONTENT */}
                <div className="project-content">
                  <span className="section-tag">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag, index) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={viewportSettings}
                        transition={{
                          duration: 0.4,
                          delay: index * 0.08,
                        }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <motion.section
        className="cta-section section-padding"
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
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
          <motion.div
            className="cta-card"
            variants={reveal}
          >
            <motion.span
              className="section-tag"
              variants={reveal}
            >
              YOUR PROJECT COULD BE NEXT
            </motion.span>

            <motion.h2 variants={reveal}>
              Let's create something
              <span className="gradient-text">
                {' '}remarkable.
              </span>
            </motion.h2>

            <motion.p variants={reveal}>
              Have a project in mind? Tell us what you're planning
              and let's discuss how we can bring it to life.
            </motion.p>

            <motion.div
              variants={reveal}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link to="/contact" className="btn-primary">
                Start a Project
                <ArrowUpRight size={19} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </>
  )
}

export default Projects
