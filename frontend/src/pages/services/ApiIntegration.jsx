
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Plug,
  CreditCard,
  Truck,
  Database,
  RefreshCw,
  Network,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: CreditCard,
    title: 'Payment Gateway Integration',
    description: 'Connect supported payment services to process online transactions.',
  },
  {
    icon: Truck,
    title: 'Shipping API Integration',
    description: 'Connect shipping providers to support delivery, tracking and order updates.',
  },
  {
    icon: Database,
    title: 'CRM & ERP Integration',
    description: 'Connect customer and business management systems with your online store.',
  },
  {
    icon: RefreshCw,
    title: 'Data Synchronization',
    description: 'Exchange relevant product, customer and order information between platforms.',
  },
  {
    icon: Network,
    title: 'Third-Party API Integration',
    description: 'Connect external platforms and services to extend your store functionality.',
  },
  {
    icon: Plug,
    title: 'Custom API Development',
    description: 'Develop API endpoints to connect applications and support custom workflows.',
  },
]

function ApiIntegration() {
  return (
    <>
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">E-COMMERCE API INTEGRATION</span>

          <h1>
            Connect Your Systems.
            <span className="gradient-text"> Simplify Your Business.</span>
          </h1>

          <p>
            Connect your e-commerce store with payment providers,
            shipping services, business applications and external
            platforms through reliable API integrations.
          </p>

          <Link to="/contact" className="btn-primary">
            Discuss Your Integration <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">CONNECTED COMMERCE</span>
            <h2>Bring Your Business Systems Together</h2>
          </div>

          <p>
            Modern e-commerce businesses often rely on several platforms
            to manage payments, orders, inventory, shipping and customers.
            API integration allows these systems to communicate and share
            information, reducing disconnected processes and manual work.
          </p>
        </div>
      </section>

      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">INTEGRATION SERVICES</span>
              <h2>Connect the Tools Your Business Uses</h2>
              <p>
                Practical integration solutions for a more connected
                e-commerce operation.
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
            <span className="section-tag">WHY API INTEGRATION</span>
            <h2>A More Connected E-commerce Ecosystem</h2>

            <p>
              Well-planned integrations help your platforms exchange
              information and support smoother business operations.
            </p>

            <ul className="about-check-list">
              <li><CheckCircle2 size={18} /> Reduced manual data entry</li>
              <li><CheckCircle2 size={18} /> Connected business applications</li>
              <li><CheckCircle2 size={18} /> More consistent information</li>
              <li><CheckCircle2 size={18} /> Streamlined operational workflows</li>
              <li><CheckCircle2 size={18} /> Flexible system connectivity</li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <Network size={42} />
              <span className="section-tag">CONNECTED SYSTEMS</span>
              <h3>Everything Working Together.</h3>
              <p>
                Connect your store, payments, shipping and business
                applications through integrated systems.
              </p>
              <div className="benefits-progress">
                <span></span>
              </div>
              <small>Designed for connected operations</small>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section section-padding">
        <div className="container">
          <div className="cta-card">
            <span className="section-tag">CONNECT YOUR BUSINESS</span>

            <h2>
              Need your platforms to
              <span className="gradient-text"> work together?</span>
            </h2>

            <p>
              Tell us which systems you use and what you want to connect.
              Let's discuss a practical integration solution.
            </p>

            <Link to="/contact" className="btn-primary">
              Start an Integration Project <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default ApiIntegration
