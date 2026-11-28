
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Target,
  Lightbulb,
  ShieldCheck,
  Users,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Business First',
    description:
      'We focus on understanding your business goals before choosing the right technical solution.',
  },
  {
    icon: Lightbulb,
    title: 'Practical Innovation',
    description:
      'We use modern technologies to solve real problems and create useful digital experiences.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality & Reliability',
    description:
      'We prioritize clean development, thoughtful testing and dependable solutions.',
  },
  {
    icon: Users,
    title: 'Collaborative Approach',
    description:
      'We believe clear communication and teamwork lead to better project outcomes.',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

const viewportSettings = {
  once: false,
  amount: 0.2,
}

function About() {
  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="container">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <span className="section-tag">ABOUT US</span>

            <motion.h1 variants={reveal}>
              Building Better
              <span className="gradient-text">
                {' '}Digital Commerce Experiences.
              </span>
            </motion.h1>

            <motion.p variants={reveal}>
              We combine development, integration and automation to help
              businesses create better online shopping experiences and
              more efficient operations.
            </motion.p>

            <motion.div
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link to="/contact" className="btn-primary">
                Let's Work Together <ArrowUpRight size={19} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="about-intro section-padding">
        <div className="container about-intro-grid">

          <motion.div
            className="about-visual"
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="about-visual-inner">
              <span className="section-tag">OUR APPROACH</span>

              <motion.h2 variants={reveal}>
                Technology should make business
                <span className="gradient-text"> simpler.</span>
              </motion.h2>

              <div className="about-visual-decoration"></div>
            </div>
          </motion.div>

          <motion.div
            className="about-intro-content"
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="section-tag">WHO WE ARE</span>

            <motion.h2 variants={reveal}>
              More Than Just Development
            </motion.h2>

            <motion.p variants={reveal}>
              Building a successful online business takes more than
              an attractive website. It requires a connected digital
              experience that supports customers and business operations.
            </motion.p>

            <motion.p variants={reveal}>
              Our focus is on creating e-commerce websites, custom
              functionality, third-party integrations and automation
              workflows that address real business requirements.
            </motion.p>

            <ul className="about-check-list">
              {[
                'User-focused development',
                'Scalable technical solutions',
                'Connected business systems',
                'Clear project communication',
              ].map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportSettings}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                >
                  <CheckCircle2 size={18} />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

        </div>
      </section>

      {/* CORE VALUES */}
      <section className="values-section section-padding">
        <div className="container">

          <motion.div
            className="section-heading centered-heading"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <span className="section-tag">WHAT GUIDES US</span>
            <h2>Our Core Values</h2>
            <p>
              The principles behind how we approach every project
              and work with every business.
            </p>
          </motion.div>

          <div className="values-grid">
            {values.map((value, index) => {
              const Icon = value.icon

              return (
                <motion.article
                  className="value-card"
                  key={value.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportSettings}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                    ease: 'easeOut',
                  }}
                  whileHover={{
                    y: -7,
                    transition: { duration: 0.25 },
                  }}
                >
                  <motion.div
                    className="service-icon"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Icon size={27} />
                  </motion.div>

                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </motion.article>
              )
            })}
          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section section-padding">
        <div className="container">
          <motion.div
            className="cta-card"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={viewportSettings}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="section-tag">LET'S BUILD TOGETHER</span>

            <motion.h2 variants={reveal}>
              Your business deserves
              <span className="gradient-text">
                {' '}the right digital solution.
              </span>
            </motion.h2>

            <p>
              Let's discuss your goals and find a practical way
              to bring your e-commerce project to life.
            </p>

            <motion.div
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link to="/contact" className="btn-primary">
                Contact Our Team <ArrowUpRight size={19} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default About
