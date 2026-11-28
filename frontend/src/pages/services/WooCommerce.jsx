
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingCart,
  Blocks,
  Palette,
  CreditCard,
  Package,
  Settings,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: ShoppingCart,
    title: 'WooCommerce Store Setup',
    description: 'Configure your WordPress store, products, categories and essential store settings.',
  },
  {
    icon: Palette,
    title: 'Custom Store Design',
    description: 'Create a storefront that reflects your brand and provides a smooth shopping experience.',
  },
  {
    icon: Blocks,
    title: 'Plugin Integration',
    description: 'Extend your store with suitable WooCommerce extensions and third-party tools.',
  },
  {
    icon: CreditCard,
    title: 'Payment Integration',
    description: 'Connect supported payment gateways to simplify customer transactions.',
  },
  {
    icon: Package,
    title: 'Product Management',
    description: 'Organize products, variations, inventory, pricing and product categories.',
  },
  {
    icon: Settings,
    title: 'Store Maintenance',
    description: 'Support store updates, troubleshooting and ongoing improvements.',
  },
]

function WooCommerce() {
  return (
    <>
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">WOOCOMMERCE DEVELOPMENT</span>

          <h1>
            Flexible Online Stores
            <span className="gradient-text"> Powered by WooCommerce.</span>
          </h1>

          <p>
            Build a customizable WordPress-powered online store with
            the functionality, design and integrations your business needs.
          </p>

          <Link to="/contact" className="btn-primary">
            Build Your WooCommerce Store <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">WORDPRESS E-COMMERCE</span>
            <h2>Take Control of Your Online Store</h2>
          </div>

          <p>
            WooCommerce transforms WordPress into a flexible e-commerce
            platform. We help businesses configure, customize and extend
            their stores with practical functionality and integrations
            tailored to their requirements.
          </p>
        </div>
      </section>

      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">OUR WOOCOMMERCE SERVICES</span>
              <h2>Complete WooCommerce Development</h2>
              <p>
                The essential tools and functionality for a professional
                WordPress-powered shopping experience.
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
            <span className="section-tag">WHY WOOCOMMERCE</span>
            <h2>Flexible Commerce Within WordPress</h2>

            <p>
              WooCommerce offers businesses control over their online
              store and access to the wider WordPress ecosystem.
            </p>

            <ul className="about-check-list">
              <li><CheckCircle2 size={18} /> Flexible store customization</li>
              <li><CheckCircle2 size={18} /> WordPress content management</li>
              <li><CheckCircle2 size={18} /> Extensive plugin ecosystem</li>
              <li><CheckCircle2 size={18} /> Product and inventory control</li>
              <li><CheckCircle2 size={18} /> Third-party integrations</li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <Blocks size={42} />
              <span className="section-tag">WOOCOMMERCE SOLUTIONS</span>
              <h3>Commerce with More Flexibility.</h3>
              <p>
                Bring your WordPress website and online store
                together in one flexible platform.
              </p>
              <div className="benefits-progress">
                <span></span>
              </div>
              <small>Built around your store requirements</small>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section section-padding">
        <div className="container">
          <div className="cta-card">
            <span className="section-tag">START YOUR WOOCOMMERCE PROJECT</span>

            <h2>
              Let's build a store that
              <span className="gradient-text"> works for you.</span>
            </h2>

            <p>
              Tell us about your WordPress website and e-commerce
              requirements. We'll help you plan the right solution.
            </p>

            <Link to="/contact" className="btn-primary">
              Discuss Your Project <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default WooCommerce
