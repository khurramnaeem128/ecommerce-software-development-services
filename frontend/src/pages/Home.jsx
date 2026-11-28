
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ShoppingCart,
  Zap,
  ShieldCheck,
  Globe,
} from 'lucide-react'

import { services } from '../data/services'

import tiktokLogo from '../assets/platform-logos/tiktok.svg'
import ebayLogo from '../assets/platform-logos/ebay.svg'
import temuLogo from '../assets/platform-logos/temu.png'
import shopifyLogo from '../assets/platform-logos/shopify.svg'
import woocommerceLogo from '../assets/platform-logos/woocommerce.svg'
import etsyLogo from '../assets/platform-logos/etsy.svg'
import bigcommerceLogo from '../assets/platform-logos/bigcommerce.svg'

const platforms = [
  { name: 'TikTok Shop', logo: tiktokLogo },
  { name: 'eBay', logo: ebayLogo },
  { name: 'Temu', logo: temuLogo },
  { name: 'Shopify', logo: shopifyLogo },
  { name: 'WooCommerce', logo: woocommerceLogo },
  { name: 'Etsy', logo: etsyLogo },
  { name: 'BigCommerce', logo: bigcommerceLogo },
]

const featuredServices = ['custom', 'shopify', 'marketplace', 'automation']
  .map((id) => services.find((service) => service.id === id))
  .filter(Boolean)

// Reusable scroll animation
const reveal = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
}

const viewportSettings = {
  once: false,
  amount: 0.15,
}

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <motion.section
        className="hero-section"
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        variants={reveal}
      >
        <div className="container hero-grid">

          <motion.div
            className="hero-content"
            variants={reveal}
          >
            <motion.span className="eyebrow" variants={reveal}>
              <span className="status-dot"></span>
              E-COMMERCE SOFTWARE DEVELOPMENT SERVICES
            </motion.span>

            <motion.h1 variants={reveal}>
              E-commerce
              <span className="gradient-text"> Software</span>
              Development Services.
            </motion.h1>

            <motion.p
              className="hero-description"
              variants={reveal}
            >
              From custom online stores to powerful e-commerce integrations,
              we create digital experiences that help businesses sell smarter,
              operate faster and grow confidently.
            </motion.p>

            <motion.div className="hero-actions" variants={reveal}>
              <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }}>
                <Link to="/contact" className="btn-primary">
                  Start Your Project <ArrowUpRight size={19} />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }}>
                <Link to="/services" className="btn-secondary">
                  Explore Services <ArrowRight size={18} />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div className="hero-trust" variants={reveal}>
              <div className="trust-item">
                <CheckCircle2 size={17} />
                Custom Solutions
              </div>

              <div className="trust-item">
                <CheckCircle2 size={17} />
                Scalable Technology
              </div>

              <div className="trust-item">
                <CheckCircle2 size={17} />
                Business Focused
              </div>
            </motion.div>
          </motion.div>

          {/* VISUAL DASHBOARD */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9, y: 25 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <div className="visual-glow"></div>

            <motion.div
              className="dashboard-card"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="dashboard-top">
                <div>
                  <span className="dashboard-label">COMMERCE OVERVIEW</span>
                  <h3>Digital Storefront</h3>
                </div>

                <span className="live-indicator">● LIVE DEMO</span>
              </div>

              <div className="dashboard-main">
                <div className="dashboard-icon">
                  <ShoppingCart size={30} />
                </div>

                <h2>Built for Growth.</h2>
                <p>One connected commerce experience.</p>

                <div className="dashboard-stats">
                  <div>
                    <span>Storefront</span>
                    <strong>Online</strong>
                  </div>

                  <div>
                    <span>Integrations</span>
                    <strong>Connected</strong>
                  </div>

                  <div>
                    <span>Experience</span>
                    <strong>Responsive</strong>
                  </div>
                </div>
              </div>

              <div className="dashboard-bottom">
                <span><Code2 size={16} /> Custom Development</span>
                <span><Zap size={16} /> Smart Workflows</span>
              </div>
            </motion.div>

            <motion.div
              className="floating-card floating-card-one"
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportSettings}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <ShieldCheck size={22} />
              <div>
                <strong>Secure Solutions</strong>
                <span>Built with care</span>
              </div>
            </motion.div>

            <motion.div
              className="floating-card floating-card-two"
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportSettings}
              transition={{ duration: 0.7, delay: 0.35 }}
            >
              <Globe size={22} />
              <div>
                <strong>Global Commerce</strong>
                <span>Ready to scale</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* PLATFORM LOGOS */}
      <motion.section
        className="platforms-section"
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        variants={reveal}
      >
        <div className="container">
          <motion.p
            className="platforms-heading"
            variants={reveal}
          >
            PLATFORMS AND ECOSYSTEMS WE WORK WITH
          </motion.p>
        </div>

        <div className="platform-marquee">
          <div className="platform-track">
            {[...platforms, ...platforms].map((platform, index) => (
              <motion.div
                className="platform-item"
                key={`${platform.name}-${index}`}
                aria-hidden={index >= platforms.length}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportSettings}
                transition={{
                  duration: 0.5,
                  delay: (index % platforms.length) * 0.06,
                }}
              >
                <img
                  src={platform.logo}
                  alt={index < platforms.length ? `${platform.name} logo` : ''}
                  loading="lazy"
                />
                <span>{platform.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* INTRO SECTION */}
      <motion.section
        className="intro-section section-padding"
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        variants={reveal}
      >
        <div className="container intro-grid">
          <motion.div variants={reveal}>
            <span className="section-tag">WHAT WE DO</span>

            <h2>
              Technology that works for your
              <span className="gradient-text"> business.</span>
            </h2>
          </motion.div>

          <motion.p variants={reveal}>
            Your online store should do more than display products.
            It should connect your customers, operations and business
            systems in one seamless experience. We build solutions
            around the way your business actually works.
          </motion.p>
        </div>
      </motion.section>

      {/* FEATURED SERVICES */}
      <motion.section
        className="services-section section-padding"
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        variants={reveal}
      >
        <div className="container">
          <motion.div
            className="section-heading"
            variants={reveal}
          >
            <div>
              <span className="section-tag">OUR EXPERTISE</span>
              <h2>Complete E-commerce Solutions</h2>
              <p>
                Everything you need to build, improve and scale your
                digital commerce business.
              </p>
            </div>

            <Link to="/services" className="text-link">
              View All Services <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <div className="services-grid">
            {featuredServices.map((service, index) => {
              const Icon = service.icon

              return (
                <motion.article
                  className="service-card"
                  key={service.id}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportSettings}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                    ease: 'easeOut',
                  }}
                  whileHover={{ y: -7 }}
                >
                  <motion.div
                    className="service-icon"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Icon size={27} />
                  </motion.div>

                  <span className="service-number">
                    0{index + 1}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.shortDescription}</p>

                  <Link to={service.path} className="service-link">
                    Explore Service <ArrowRight size={17} />
                  </Link>
                </motion.article>
              )
            })}
          </div>
        </div>
      </motion.section>

      {/* PROCESS SECTION */}
      <motion.section
        className="process-section section-padding"
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        variants={reveal}
      >
        <div className="container">
          <motion.div
            className="section-heading centered-heading"
            variants={reveal}
          >
            <span className="section-tag">HOW WE WORK</span>

            <h2>A Clear Path From Idea to Launch</h2>

            <p>
              A structured approach designed to turn your business
              requirements into a working digital solution.
            </p>
          </motion.div>

          <div className="process-grid">
            {[
              {
                number: '01',
                title: 'Discover',
                description: 'We understand your business, customers and project requirements.',
              },
              {
                number: '02',
                title: 'Plan & Design',
                description: 'We create the project structure, user experience and technical plan.',
              },
              {
                number: '03',
                title: 'Develop',
                description: 'We build your solution with the right technologies and integrations.',
              },
              {
                number: '04',
                title: 'Launch & Support',
                description: 'We test, deliver and help you move forward with confidence.',
              },
            ].map((step, index) => (
              <motion.article
                className="process-card"
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportSettings}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -6 }}
              >
                <span className="process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA SECTION */}
      <motion.section
        className="cta-section section-padding"
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        variants={reveal}
      >
        <div className="container">
          <motion.div
            className="cta-card"
            variants={reveal}
          >
            <span className="section-tag">LET'S BUILD SOMETHING GREAT</span>

            <h2>
              Have an e-commerce idea?
              <span className="gradient-text"> Let's make it happen.</span>
            </h2>

            <p>
              Tell us about your business and what you want to achieve.
              Let's explore the right digital solution for your next stage of growth.
            </p>

            <motion.div
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link to="/contact" className="btn-primary">
                Discuss Your Project <ArrowUpRight size={19} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </>
  )
}

export default Home
