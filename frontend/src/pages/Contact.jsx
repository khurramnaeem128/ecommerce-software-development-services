
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  MessageCircle,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const initialFormData = {
  name: '',
  email: '',
  company: '',
  website: '',
  service: '',
  budget: '',
  startTimeline: '',
  message: '',
}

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

const leftReveal = {
  hidden: {
    opacity: 0,
    x: -35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
}

const rightReveal = {
  hidden: {
    opacity: 0,
    x: 35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
}

function Contact() {
  const [formData, setFormData] = useState(initialFormData)
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setSubmitError('')
  }

  // Submit client enquiry to the backend
  const handleSubmit = async (event) => {
    event.preventDefault()

    if (isSubmitting) return

    setIsSubmitting(true)
    setSubmitError('')

    try {
      const response = await fetch(`${API_URL}/api/enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.message || 'Unable to submit your enquiry.'
        )
      }

      // Show success only after the backend confirms saving
      setSubmitted(true)

    } catch (error) {
      console.error('Project enquiry submission error:', error)

      setSubmitError(
        error.message ||
        'Unable to connect to our server. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setFormData(initialFormData)
    setSubmitted(false)
    setSubmitError('')
  }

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
            GET IN TOUCH
          </motion.span>

          <motion.h1 variants={reveal}>
            Let's Discuss Your
            <span className="gradient-text">
              {' '}Next Project.
            </span>
          </motion.h1>

          <motion.p variants={reveal}>
            Tell us about your business, your goals and the e-commerce
            solution you're looking for. Let's start a conversation.
          </motion.p>
        </div>
      </motion.section>

      {/* CONTACT SECTION */}
      <section className="contact-section section-padding">
        <div className="container contact-grid">

          {/* CONTACT INFORMATION */}
          <motion.div
            className="contact-info"
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            variants={leftReveal}
          >
            <motion.span variants={reveal} className="section-tag">
              LET'S CONNECT
            </motion.span>

            <motion.h2 variants={reveal}>
              Have a project in mind?
            </motion.h2>

            <motion.p variants={reveal}>
              Whether you're launching a new store, building a marketplace,
              improving an existing platform or automating your operations,
              we'd like to hear about your plans.
            </motion.p>

            <motion.div
              className="contact-info-list"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.15,
                  },
                },
              }}
            >

              <motion.div
                className="contact-info-item"
                variants={reveal}
              >
                <motion.span
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Mail size={22} />
                </motion.span>

                <div>
                  <strong>Email</strong>
                  <p>hello@commercecraft.com</p>
                </div>
              </motion.div>

              <motion.div
                className="contact-info-item"
                variants={reveal}
              >
                <motion.span
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <MessageCircle size={22} />
                </motion.span>

                <div>
                  <strong>Project Enquiries</strong>
                  <p>Share your requirements using the form.</p>
                </div>
              </motion.div>

              <motion.div
                className="contact-info-item"
                variants={reveal}
              >
                <motion.span
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <MapPin size={22} />
                </motion.span>

                <div>
                  <strong>Working Worldwide</strong>
                  <p>United Kingdom & International Clients</p>
                </div>
              </motion.div>

            </motion.div>

            <motion.div
              className="contact-note"
              variants={reveal}
            >
              <CheckCircle2 size={19} />

              <p>
                Clear project requirements help us understand your goals
                and recommend the right e-commerce solution.
              </p>
            </motion.div>
          </motion.div>

          {/* PROJECT ENQUIRY FORM */}
          <motion.div
            className="contact-form-wrapper"
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            variants={rightReveal}
          >

            {submitted ? (
              <motion.div
                className="form-success"
                initial={{ opacity: 0, y: 25, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                >
                  <CheckCircle2 size={52} />
                </motion.div>

                <h2>Enquiry Received!</h2>

                <p>
                  Thank you for contacting CommerceCraft.
                  Your project information has been successfully
                  submitted and saved. Our team will review
                  your requirements.
                </p>

                <motion.button
                  type="button"
                  className="btn-primary"
                  onClick={handleReset}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Submit Another Enquiry
                </motion.button>
              </motion.div>
            ) : (
              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >

                {/* FORM HEADING */}
                <motion.div
                  className="form-heading"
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
                  <motion.span
                    className="section-tag"
                    variants={reveal}
                  >
                    PROJECT ENQUIRY
                  </motion.span>

                  <motion.h2 variants={reveal}>
                    Tell Us About Your Project
                  </motion.h2>

                  <motion.p variants={reveal}>
                    Complete the details below to get started.
                  </motion.p>
                </motion.div>

                {/* NAME AND EMAIL */}
                <div className="form-row">

                  <div className="form-group">
                    <label htmlFor="name">
                      Full Name *
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      maxLength={150}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">
                      Email Address *
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      maxLength={255}
                      required
                    />
                  </div>

                </div>

                {/* COMPANY */}
                <div className="form-group">
                  <label htmlFor="company">
                    Company / Business Name
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Your company name"
                    value={formData.company}
                    onChange={handleChange}
                    maxLength={200}
                  />
                </div>

                {/* EXISTING WEBSITE */}
                <div className="form-group">
                  <label htmlFor="website">
                    Current Website URL
                  </label>

                  <input
                    id="website"
                    name="website"
                    type="url"
                    placeholder="https://www.yourwebsite.com"
                    value={formData.website}
                    onChange={handleChange}
                  />

                  <small>
                    Share your existing website so we can review it.
                    Leave blank if you need a completely new website.
                  </small>
                </div>

                {/* SERVICE AND BUDGET */}
                <div className="form-row">

                  <div className="form-group">
                    <label htmlFor="service">
                      Service Required *
                    </label>

                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a service</option>

                      <option value="Custom E-commerce Development">
                        Custom E-commerce Development
                      </option>

                      <option value="Shopify Development">
                        Shopify Development
                      </option>

                      <option value="WooCommerce Development">
                        WooCommerce Development
                      </option>

                      <option value="Multi-Vendor Marketplace Development">
                        Multi-Vendor Marketplace Development
                      </option>

                      <option value="E-commerce Mobile App Development">
                        E-commerce Mobile App Development
                      </option>

                      <option value="E-commerce API & Third-Party Integrations">
                        E-commerce API & Third-Party Integrations
                      </option>

                      <option value="Payment Gateway Integration">
                        Payment Gateway Integration
                      </option>

                      <option value="Inventory & Order Management Systems">
                        Inventory & Order Management Systems
                      </option>

                      <option value="E-commerce Automation">
                        E-commerce Automation
                      </option>

                      <option value="AI E-commerce Chatbot Development">
                        AI E-commerce Chatbot Development
                      </option>

                      <option value="E-commerce CRM & Business Software">
                        E-commerce CRM & Business Software
                      </option>

                      <option value="Web Scraping & Competitor Price Monitoring">
                        Web Scraping & Competitor Price Monitoring
                      </option>

                      <option value="E-commerce SEO Optimization">
                        E-commerce SEO Optimization
                      </option>

                      <option value="Multiple Services">
                        Multiple Services
                      </option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="budget">
                      Estimated Budget
                    </label>

                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      <option value="">Select your budget</option>

                      <option value="Under £1,000">
                        Under £1,000
                      </option>

                      <option value="£1,000 - £3,000">
                        £1,000 - £3,000
                      </option>

                      <option value="£3,000 - £5,000">
                        £3,000 - £5,000
                      </option>

                      <option value="£5,000 - £10,000">
                        £5,000 - £10,000
                      </option>

                      <option value="£10,000+">
                        £10,000+
                      </option>

                      <option value="Not sure yet">
                        Not sure yet
                      </option>
                    </select>
                  </div>

                </div>

                {/* PROJECT START TIMELINE */}
                <div className="form-group">
                  <label htmlFor="startTimeline">
                    When Would You Like to Start? *
                  </label>

                  <select
                    id="startTimeline"
                    name="startTimeline"
                    value={formData.startTimeline}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select your preferred start timeline
                    </option>

                    <option value="Immediately">
                      Immediately
                    </option>

                    <option value="Within 2 weeks">
                      Within 2 weeks
                    </option>

                    <option value="Within 1 month">
                      Within 1 month
                    </option>

                    <option value="Within 2–3 months">
                      Within 2–3 months
                    </option>

                    <option value="Flexible / Not decided">
                      Flexible / Not decided
                    </option>
                  </select>
                </div>

                {/* PROJECT DETAILS */}
                <div className="form-group">
                  <label htmlFor="message">
                    Project Details *
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Tell us about your project, requirements and goals..."
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={5000}
                    required
                  ></textarea>
                </div>

                {/* ERROR MESSAGE */}
                {submitError && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '9px',
                      color: '#ff9292',
                      fontSize: '12px',
                      lineHeight: 1.6,
                      marginBottom: '15px',
                    }}
                  >
                    <AlertCircle size={18} />
                    {submitError}
                  </motion.div>
                )}

                {/* SUBMIT BUTTON */}
                <motion.button
                  type="submit"
                  className="btn-primary form-submit"
                  disabled={isSubmitting}
                  whileHover={
                    !isSubmitting
                      ? { y: -3, scale: 1.02 }
                      : {}
                  }
                  whileTap={
                    !isSubmitting
                      ? { scale: 0.98 }
                      : {}
                  }
                >
                  {isSubmitting
                    ? 'Sending Enquiry...'
                    : 'Send Project Enquiry'}

                  <Send size={18} />
                </motion.button>

                <p className="form-disclaimer">
                  Your enquiry will be securely submitted to
                  CommerceCraft for review. Email notifications
                  will be configured separately.
                </p>

              </form>
            )}

          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Contact
