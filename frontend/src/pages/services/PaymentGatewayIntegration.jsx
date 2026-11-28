
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CreditCard,
  Wallet,
  ShieldCheck,
  ShoppingCart,
  Receipt,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: CreditCard,
    title: 'Payment Gateway Integration',
    description:
      'Connect your online store with suitable payment providers to accept customer payments.',
  },
  {
    icon: Wallet,
    title: 'Digital Wallet Integration',
    description:
      'Support suitable digital wallet payment options for convenient online checkout.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payment Processing',
    description:
      'Implement payment integrations with attention to security requirements and provider guidelines.',
  },
  {
    icon: ShoppingCart,
    title: 'Checkout Customization',
    description:
      'Create a smooth checkout experience with clear payment options and customer-friendly steps.',
  },
  {
    icon: Receipt,
    title: 'Transaction Management',
    description:
      'Handle payment confirmations, transaction records and order payment statuses.',
  },
  {
    icon: RefreshCw,
    title: 'Refunds & Payment Status',
    description:
      'Connect supported refund workflows and payment status updates with your order system.',
  },
]

function PaymentGatewayIntegration() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">
            E-COMMERCE PAYMENT GATEWAY INTEGRATION
          </span>

          <h1>
            Simple, Secure
            <span className="gradient-text">
              {' '}Online Payment Experiences.
            </span>
          </h1>

          <p>
            We integrate payment gateways into e-commerce websites
            and applications, helping customers complete purchases
            through convenient and reliable checkout experiences.
          </p>

          <Link to="/contact" className="btn-primary">
            Integrate Payments <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">
              ONLINE PAYMENT SOLUTIONS
            </span>

            <h2>
              Make Checkout Convenient for Your Customers
            </h2>
          </div>

          <p>
            A reliable payment experience is an important part of every
            online store. We connect e-commerce platforms with suitable
            payment providers and configure checkout workflows around
            your business, customers and supported payment methods.
          </p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">
                PAYMENT INTEGRATION FEATURES
              </span>

              <h2>Everything Your Checkout Needs</h2>

              <p>
                Connect payment services with your shopping cart,
                orders and e-commerce operations.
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
              WHY PAYMENT INTEGRATION
            </span>

            <h2>
              Give Customers a Smoother Way to Pay
            </h2>

            <p>
              Integrating the right payment solution helps connect
              the checkout process with your store's order management
              system and makes payment handling easier to manage.
            </p>

            <ul className="about-check-list">
              <li>
                <CheckCircle2 size={18} />
                Convenient online checkout
              </li>

              <li>
                <CheckCircle2 size={18} />
                Suitable payment provider connections
              </li>

              <li>
                <CheckCircle2 size={18} />
                Payment confirmation and order updates
              </li>

              <li>
                <CheckCircle2 size={18} />
                Transaction and refund workflows
              </li>

              <li>
                <CheckCircle2 size={18} />
                Integration with your existing store
              </li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <CreditCard size={42} />

              <span className="section-tag">
                ONLINE PAYMENTS
              </span>

              <h3>A Connected Checkout Experience.</h3>

              <p>
                Bring customers, payment providers and order
                information together in one connected workflow.
              </p>

              <div className="benefits-progress">
                <span></span>
              </div>

              <small>
                Configured around your business requirements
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
              START YOUR PAYMENT INTEGRATION PROJECT
            </span>

            <h2>
              Ready to improve your
              <span className="gradient-text">
                {' '}online checkout?
              </span>
            </h2>

            <p>
              Tell us about your e-commerce platform, target market
              and preferred payment methods. Let's discuss the right
              payment integration for your store.
            </p>

            <Link to="/contact" className="btn-primary">
              Discuss Payment Integration
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default PaymentGatewayIntegration
