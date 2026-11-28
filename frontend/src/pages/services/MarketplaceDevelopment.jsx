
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
    title: 'Marketplace Design',
    description:
      'Create a professional marketplace with an attractive storefront and an intuitive shopping experience.',
  },
  {
    icon: Package,
    title: 'Multi-Vendor Management',
    description:
      'Allow multiple sellers to register, manage their stores and list products independently.',
  },
  {
    icon: ShoppingCart,
    title: 'Product Catalog & Shopping',
    description:
      'Organize products, categories, search, filters, shopping carts and customer ordering.',
  },
  {
    icon: CreditCard,
    title: 'Payments & Commissions',
    description:
      'Build payment workflows, platform commission rules and seller transaction records.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Marketplace',
    description:
      'Give buyers and sellers a smooth experience across desktops, tablets and mobile devices.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Administration',
    description:
      'Manage user roles, seller approvals, marketplace activities and platform access.',
  },
]

function MarketplaceDevelopment() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">
            MULTI-VENDOR MARKETPLACE DEVELOPMENT
          </span>

          <h1>
            Build a Marketplace
            <span className="gradient-text">
              {' '}That Connects Buyers & Sellers.
            </span>
          </h1>

          <p>
            We develop custom multi-vendor marketplaces inspired by platforms
            like eBay and Temu. Bring multiple sellers, product catalogs,
            customers and orders together in one powerful platform.
          </p>

          <Link to="/contact" className="btn-primary">
            Build Your Marketplace <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">
              MULTI-VENDOR SOLUTIONS
            </span>

            <h2>
              One Marketplace. Multiple Sellers. Endless Opportunities.
            </h2>
          </div>

          <p>
            A multi-vendor marketplace allows different businesses and sellers
            to offer their products through one online platform. We build
            marketplace solutions with seller registration, product listings,
            order management and administrative controls, designed around
            your business model.
          </p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">
                MARKETPLACE FEATURES
              </span>

              <h2>Everything Your Marketplace Needs</h2>

              <p>
                Powerful features for marketplace owners, sellers and
                customers in one connected platform.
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
              WHY MARKETPLACE DEVELOPMENT
            </span>

            <h2>
              Create a Platform That Helps Your Business Scale
            </h2>

            <p>
              Whether you want to build a niche marketplace or a large
              multi-vendor shopping platform, custom development gives
              you control over the features, seller experience and
              business model.
            </p>

            <ul className="about-check-list">
              <li>
                <CheckCircle2 size={18} />
                Multiple seller accounts and dashboards
              </li>

              <li>
                <CheckCircle2 size={18} />
                Centralized product and order management
              </li>

              <li>
                <CheckCircle2 size={18} />
                Configurable marketplace commission models
              </li>

              <li>
                <CheckCircle2 size={18} />
                Separate buyer, seller and admin access
              </li>

              <li>
                <CheckCircle2 size={18} />
                Flexible features for future expansion
              </li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <ShoppingCart size={42} />

              <span className="section-tag">
                MULTI-VENDOR COMMERCE
              </span>

              <h3>Many Sellers. One Shopping Experience.</h3>

              <p>
                Connect sellers, products, customers and orders
                through one centralized marketplace.
              </p>

              <div className="benefits-progress">
                <span></span>
              </div>

              <small>
                Designed around your marketplace business model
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
              START YOUR MARKETPLACE PROJECT
            </span>

            <h2>
              Have an idea for a
              <span className="gradient-text">
                {' '}multi-vendor marketplace?
              </span>
            </h2>

            <p>
              Tell us about your marketplace idea, seller requirements
              and business goals. Let's plan a platform that fits
              your vision.
            </p>

            <Link to="/contact" className="btn-primary">
              Discuss Your Marketplace
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default MarketplaceDevelopment
