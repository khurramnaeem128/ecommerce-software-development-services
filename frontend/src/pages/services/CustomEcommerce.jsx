
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingCart,
  Palette,
  CreditCard,
  Package,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: Palette,
    title: 'Custom Storefront Design',
    description: 'Unique storefront layouts designed around your brand and customer experience.',
  },
  {
    icon: ShoppingCart,
    title: 'Shopping Cart & Checkout',
    description: 'Smooth shopping journeys with intuitive carts and streamlined checkout experiences.',
  },
  {
    icon: Package,
    title: 'Product Management',
    description: 'Manage products, categories, inventory, pricing and product variations.',
  },
  {
    icon: CreditCard,
    title: 'Payment Integration',
    description: 'Connect suitable payment gateways for convenient and secure transactions.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Development',
    description: 'Deliver a consistent shopping experience across desktop, tablet and mobile.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Performance',
    description: 'Build with attention to application security, reliability and performance.',
  },
]

function CustomEcommerce() {
  return (
    <>
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">CUSTOM E-COMMERCE DEVELOPMENT</span>

          <h1>
            Your Store.
            <span className="gradient-text"> Your Vision. </span>
            Our Technology.
          </h1>

          <p>
            We build custom e-commerce websites tailored to your business,
            products and customers. Get the flexibility to create the
            shopping experience your brand needs.
          </p>

          <Link to="/contact" className="btn-primary">
            Build Your Online Store <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">CUSTOM-BUILT SOLUTIONS</span>
            <h2>
              An E-commerce Platform Designed Around Your Business
            </h2>
          </div>

          <p>
            Every business has different requirements. A custom e-commerce
            platform gives you greater control over design, functionality,
            integrations and the way customers interact with your store.
            We develop solutions that can evolve as your business grows.
          </p>
        </div>
      </section>

      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">WHAT'S INCLUDED</span>
              <h2>Everything Your Store Needs</h2>
              <p>
                Core capabilities to create a complete and useful
                online shopping experience.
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
            <span className="section-tag">WHY CUSTOM DEVELOPMENT</span>
            <h2>Built for Your Requirements, Ready for Growth</h2>

            <p>
              Custom development gives your business the freedom to
              build beyond standard templates and predefined features.
            </p>

            <ul className="about-check-list">
              <li><CheckCircle2 size={18} /> Flexible business functionality</li>
              <li><CheckCircle2 size={18} /> Brand-focused user experience</li>
              <li><CheckCircle2 size={18} /> Custom third-party integrations</li>
              <li><CheckCircle2 size={18} /> Scalable application architecture</li>
              <li><CheckCircle2 size={18} /> Greater control over your platform</li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <ShoppingCart size={42} />
              <span className="section-tag">YOUR DIGITAL STORE</span>
              <h3>One Platform. Endless Possibilities.</h3>
              <p>
                Bring products, customers, payments and business
                operations together.
              </p>
              <div className="benefits-progress">
                <span></span>
              </div>
              <small>Designed around your business goals</small>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section section-padding">
        <div className="container">
          <div className="cta-card">
            <span className="section-tag">START YOUR PROJECT</span>
            <h2>
              Ready to build your
              <span className="gradient-text"> custom online store?</span>
            </h2>
            <p>
              Tell us about your products, business requirements and goals.
              Let's plan the right e-commerce solution.
            </p>
            <Link to="/contact" className="btn-primary">
              Get a Project Consultation <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default CustomEcommerce
