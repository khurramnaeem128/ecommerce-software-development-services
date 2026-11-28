
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Palette,
  Puzzle,
  CreditCard,
  Search,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: ShoppingBag,
    title: 'Shopify Store Setup',
    description: 'Set up your Shopify store with essential configurations, collections and product pages.',
  },
  {
    icon: Palette,
    title: 'Custom Theme Development',
    description: 'Create a branded storefront with custom layouts and a polished shopping experience.',
  },
  {
    icon: Puzzle,
    title: 'App & Plugin Integration',
    description: 'Connect suitable Shopify apps and third-party tools to extend store functionality.',
  },
  {
    icon: CreditCard,
    title: 'Payment & Shipping Setup',
    description: 'Configure supported payment methods and shipping options for your business.',
  },
  {
    icon: Search,
    title: 'Store Optimization',
    description: 'Improve storefront usability, page structure and performance.',
  },
  {
    icon: TrendingUp,
    title: 'Store Growth Features',
    description: 'Add useful features to support customer engagement and business operations.',
  },
]

function Shopify() {
  return (
    <>
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">SHOPIFY DEVELOPMENT</span>

          <h1>
            Launch a Powerful
            <span className="gradient-text"> Shopify Store.</span>
          </h1>

          <p>
            Build a professional Shopify storefront with custom design,
            useful integrations and a smooth shopping experience.
          </p>

          <Link to="/contact" className="btn-primary">
            Start Your Shopify Project <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">SHOPIFY SOLUTIONS</span>
            <h2>Your Brand Deserves a Better Online Store</h2>
          </div>

          <p>
            Shopify provides a flexible platform for selling products online.
            We help businesses create customized Shopify experiences,
            configure their stores and connect the tools they need to operate
            efficiently.
          </p>
        </div>
      </section>

      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">OUR SHOPIFY SERVICES</span>
              <h2>Everything for Your Shopify Store</h2>
              <p>
                From the initial setup to custom functionality,
                we help shape your Shopify store around your business.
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
            <span className="section-tag">WHY SHOPIFY</span>
            <h2>A Flexible Platform for Modern Commerce</h2>

            <p>
              Shopify brings store management, product sales and
              business tools together in one platform.
            </p>

            <ul className="about-check-list">
              <li><CheckCircle2 size={18} /> Centralized store management</li>
              <li><CheckCircle2 size={18} /> Customizable storefront experience</li>
              <li><CheckCircle2 size={18} /> App ecosystem and integrations</li>
              <li><CheckCircle2 size={18} /> Product and inventory management</li>
              <li><CheckCircle2 size={18} /> Flexible store functionality</li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <ShoppingBag size={42} />
              <span className="section-tag">SHOPIFY EXPERIENCE</span>
              <h3>Your Store, Your Brand, Your Way.</h3>
              <p>
                Create a consistent shopping experience
                that reflects your business identity.
              </p>
              <div className="benefits-progress">
                <span></span>
              </div>
              <small>Designed for modern online retail</small>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section section-padding">
        <div className="container">
          <div className="cta-card">
            <span className="section-tag">LET'S BUILD YOUR SHOPIFY STORE</span>

            <h2>
              Ready to create your
              <span className="gradient-text"> Shopify experience?</span>
            </h2>

            <p>
              Share your store requirements and let's discuss
              the right Shopify solution for your business.
            </p>

            <Link to="/contact" className="btn-primary">
              Discuss Your Shopify Project <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Shopify
