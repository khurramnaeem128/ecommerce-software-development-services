
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'

import { services } from '../data/services'

const serviceCategories = [
  {
    title: 'E-commerce Development',
    description:
      'Build powerful online stores, custom shopping platforms and scalable multi-vendor marketplaces.',
    category: 'E-commerce Development',
  },
  {
    title: 'E-commerce Functionality & Integrations',
    description:
      'Improve your store with payment systems, integrations and professional inventory management.',
    category: 'E-commerce Functionality & Integrations',
  },
  {
    title: 'E-commerce Automation',
    description:
      'Streamline repetitive store operations and connect your business workflows.',
    category: 'E-commerce Functionality & Automation',
  },
  {
    title: 'AI & Customer Experience',
    description:
      'Improve customer relationships and shopping experiences with AI chatbots and custom business software.',
    category: 'AI & Customer Experience',
  },
  {
    title: 'E-commerce Data & Growth',
    description:
      'Improve search visibility, monitor competitors and make better decisions using e-commerce data.',
    category: 'E-commerce Data & Growth',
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
    y: 35,
    scale: 0.97,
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

function Services() {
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
            OUR E-COMMERCE SERVICES
          </motion.span>

          <motion.h1 variants={reveal}>
            E-commerce Software
            <span className="gradient-text">
              {' '}Development Services.
            </span>
          </motion.h1>

          <motion.p variants={reveal}>
            From custom online stores and multi-vendor marketplaces
            to AI-powered customer support and business automation,
            we build e-commerce solutions that help businesses grow.
          </motion.p>

          <motion.div variants={reveal}>
            <Link to="/contact" className="btn-primary">
              Discuss Your Project <ArrowUpRight size={19} />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* ALL SERVICE CATEGORIES */}
      <section className="all-services-section section-padding">
        <div className="container">

          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            variants={reveal}
          >
            <div>
              <span className="section-tag">
                WHAT WE OFFER
              </span>

              <h2>
                Complete E-commerce Solutions
              </h2>

              <p>
                Explore our e-commerce development, integrations,
                automation and digital growth services.
              </p>
            </div>
          </motion.div>

          {/* CATEGORY SECTIONS */}
          {serviceCategories.map((category, categoryIndex) => {
            const categoryServices = services.filter(
              (service) => service.category === category.category
            )

            if (categoryServices.length === 0) {
              return null
            }

            return (
              <motion.section
                className="service-category-block"
                key={category.category}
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
                <motion.div
                  className="section-heading"
                  variants={reveal}
                >
                  <div>
                    <span className="section-tag">
                      CATEGORY 0{categoryIndex + 1}
                    </span>

                    <h2>{category.title}</h2>

                    <p>{category.description}</p>
                  </div>
                </motion.div>

                <motion.div
                  className="services-grid"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.12,
                      },
                    },
                  }}
                >
                  {categoryServices.map((service) => {
                    const Icon = service.icon
                    const serviceNumber = services.indexOf(service) + 1

                    return (
                      <motion.article
                        className="service-card service-page-card"
                        key={service.id}
                        variants={cardReveal}
                        whileHover={{
                          y: -8,
                          transition: {
                            duration: 0.25,
                          },
                        }}
                      >
                        <motion.div
                          className="service-icon"
                          whileHover={{
                            scale: 1.1,
                            rotate: 5,
                          }}
                          transition={{ duration: 0.25 }}
                        >
                          <Icon size={28} />
                        </motion.div>

                        <span className="service-number">
                          SERVICE {String(serviceNumber).padStart(2, '0')}
                        </span>

                        <h3>{service.title}</h3>

                        <p>{service.description}</p>

                        <ul className="service-feature-list">
                          {service.features.slice(0, 4).map((feature) => (
                            <li key={feature}>
                              <CheckCircle2 size={16} />
                              {feature}
                            </li>
                          ))}
                        </ul>

                        <Link
                          to={service.path}
                          className="service-link"
                        >
                          View Service Details
                          <ArrowRight size={17} />
                        </Link>
                      </motion.article>
                    )
                  })}
                </motion.div>
              </motion.section>
            )
          })}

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
              YOUR NEXT STEP
            </motion.span>

            <motion.h2 variants={reveal}>
              Ready to grow your
              <span className="gradient-text">
                {' '}e-commerce business?
              </span>
            </motion.h2>

            <motion.p variants={reveal}>
              Tell us about your online store, marketplace or business idea.
              We'll help you identify the right technology and development
              approach for your project.
            </motion.p>

            <motion.div variants={reveal}>
              <Link to="/contact" className="btn-primary">
                Start Your Project
                <ArrowUpRight size={19} />
              </Link>
            </motion.div>

          </motion.div>
        </div>
      </motion.section>
    </>
  )
}

export default Services
