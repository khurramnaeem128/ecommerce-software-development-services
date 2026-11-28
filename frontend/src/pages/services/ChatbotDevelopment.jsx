
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  MessageCircle,
  ShoppingBag,
  Package,
  Headphones,
  Zap,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: Bot,
    title: 'AI-Powered Customer Support',
    description:
      'Build intelligent chatbots that answer customer questions and provide assistance around the clock.',
  },
  {
    icon: ShoppingBag,
    title: 'Product Recommendations',
    description:
      'Help customers discover relevant products based on their questions, interests and shopping needs.',
  },
  {
    icon: Package,
    title: 'Order Status Assistance',
    description:
      'Allow customers to ask about their orders, delivery updates and purchase information.',
  },
  {
    icon: MessageCircle,
    title: 'Automated FAQ Responses',
    description:
      'Answer common questions about products, payments, shipping, returns and store policies.',
  },
  {
    icon: Headphones,
    title: 'Customer Inquiry Management',
    description:
      'Collect customer inquiries and connect conversations with your existing support process.',
  },
  {
    icon: ShieldCheck,
    title: 'Website & Store Integration',
    description:
      'Connect chatbot functionality with your website, product information and suitable business systems.',
  },
]

function ChatbotDevelopment() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">
            AI E-COMMERCE CHATBOT DEVELOPMENT
          </span>

          <h1>
            Smarter Customer Support.
            <span className="gradient-text">
              {' '}Better Shopping Experiences.
            </span>
          </h1>

          <p>
            We develop AI-powered chatbots for e-commerce businesses
            to answer customer questions, recommend products, assist
            with orders and automate routine support conversations.
          </p>

          <Link to="/contact" className="btn-primary">
            Build Your AI Chatbot <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">
              INTELLIGENT CUSTOMER SUPPORT
            </span>

            <h2>
              Make Your Online Store More Helpful With AI
            </h2>
          </div>

          <p>
            Customers often need quick answers before and after making
            a purchase. An e-commerce chatbot can help them find products,
            understand store policies and get order information without
            waiting for a support representative. We build chatbot
            experiences around your store's products and customer needs.
          </p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">
                CHATBOT CAPABILITIES
              </span>

              <h2>AI Features for Your E-commerce Business</h2>

              <p>
                Useful conversational tools to support customers
                throughout their shopping journey.
              </p>
            </div>
          </div>

          <div className="detail-features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon

              return (
                <motion.article
                  className="detail-feature-card"
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <div className="service-icon">
                    <Icon size={26} />
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="detail-benefits section-padding">
        <div className="container detail-benefits-grid">
          <div>
            <span className="section-tag">
              WHY AI CHATBOT DEVELOPMENT
            </span>

            <h2>
              Support Customers at Every Step of Their Shopping Journey
            </h2>

            <p>
              An AI chatbot can make it easier for customers to get
              information and help your team manage repetitive questions.
              Its capabilities can be tailored to your store and connected
              systems.
            </p>

            <ul className="about-check-list">
              <li>
                <CheckCircle2 size={18} />
                Faster responses to common questions
              </li>

              <li>
                <CheckCircle2 size={18} />
                Product discovery and recommendations
              </li>

              <li>
                <CheckCircle2 size={18} />
                Automated order-related assistance
              </li>

              <li>
                <CheckCircle2 size={18} />
                Consistent answers based on store information
              </li>

              <li>
                <CheckCircle2 size={18} />
                Integration with e-commerce workflows
              </li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <Bot size={42} />

              <span className="section-tag">
                AI CUSTOMER ASSISTANT
              </span>

              <h3>Helpful Conversations. Smarter Shopping.</h3>

              <p>
                Connect customer questions, product information
                and shopping assistance through one chatbot.
              </p>

              <div className="benefits-progress">
                <span></span>
              </div>

              <small>
                Designed around your store and customers
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section section-padding">
        <div className="container">
          <div className="cta-card">
            <span className="section-tag">
              START YOUR AI CHATBOT PROJECT
            </span>

            <h2>
              Ready to make your
              <span className="gradient-text">
                {' '}store smarter?
              </span>
            </h2>

            <p>
              Tell us about your products, customer support needs
              and store platform. Let's plan an AI chatbot that
              supports your e-commerce business.
            </p>

            <Link to="/contact" className="btn-primary">
              Discuss Your Chatbot Project
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default ChatbotDevelopment
