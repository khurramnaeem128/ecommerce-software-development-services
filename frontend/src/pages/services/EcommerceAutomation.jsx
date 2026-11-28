
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Workflow,
  Package,
  Bell,
  Bot,
  RefreshCw,
  BarChart3,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: Workflow,
    title: 'Business Workflow Automation',
    description: 'Automate repetitive business tasks and connect different applications into organized workflows.',
  },
  {
    icon: Package,
    title: 'Order Processing Automation',
    description: 'Automate order notifications, processing steps and communication between connected systems.',
  },
  {
    icon: Bell,
    title: 'Customer Notifications',
    description: 'Trigger timely order confirmations, delivery updates and customer notifications.',
  },
  {
    icon: Bot,
    title: 'AI-Powered Support',
    description: 'Explore AI chatbot and assistant solutions to help answer customer questions and support enquiries.',
  },
  {
    icon: RefreshCw,
    title: 'Inventory Synchronization',
    description: 'Keep relevant inventory information updated across connected platforms.',
  },
  {
    icon: BarChart3,
    title: 'Business Data Automation',
    description: 'Automate data collection, reporting and information transfer between business tools.',
  },
]

function EcommerceAutomation() {
  return (
    <>
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">E-COMMERCE AUTOMATION</span>

          <h1>
            Work Smarter.
            <span className="gradient-text"> Automate Your Commerce.</span>
          </h1>

          <p>
            Streamline repetitive operations, connect your business
            applications and build smarter workflows for your online store.
          </p>

          <Link to="/contact" className="btn-primary">
            Automate Your Business <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">SMART BUSINESS OPERATIONS</span>
            <h2>Spend Less Time on Repetitive Tasks</h2>
          </div>

          <p>
            E-commerce operations involve many repeated activities,
            from order updates and inventory management to customer
            notifications. Automation connects your applications and
            helps these tasks run through structured workflows with
            less manual effort.
          </p>
        </div>
      </section>

      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">OUR AUTOMATION SERVICES</span>
              <h2>Smarter Workflows for Your Store</h2>
              <p>
                Practical automation solutions to help streamline
                everyday e-commerce operations.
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

      <section className="detail-benefits section-padding">
        <div className="container detail-benefits-grid">
          <div>
            <span className="section-tag">WHY AUTOMATION</span>
            <h2>Make Everyday Operations More Efficient</h2>

            <p>
              The right workflows help your team spend less time
              transferring information and more time focusing on
              important business activities.
            </p>

            <ul className="about-check-list">
              <li><CheckCircle2 size={18} /> Reduce repetitive manual tasks</li>
              <li><CheckCircle2 size={18} /> Connect business applications</li>
              <li><CheckCircle2 size={18} /> Improve workflow consistency</li>
              <li><CheckCircle2 size={18} /> Organize customer communication</li>
              <li><CheckCircle2 size={18} /> Support business growth</li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <Workflow size={42} />
              <span className="section-tag">SMART AUTOMATION</span>
              <h3>From Manual Tasks to Connected Workflows.</h3>
              <p>
                Connect orders, notifications, customer support
                and business applications.
              </p>
              <div className="benefits-progress">
                <span></span>
              </div>
              <small>Workflows designed around your operations</small>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section section-padding">
        <div className="container">
          <div className="cta-card">
            <span className="section-tag">LET'S AUTOMATE</span>

            <h2>
              Ready to make your
              <span className="gradient-text"> business work smarter?</span>
            </h2>

            <p>
              Tell us about the repetitive tasks and systems you want
              to connect. Let's plan your automation solution.
            </p>

            <Link to="/contact" className="btn-primary">
              Discuss Automation <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default EcommerceAutomation
