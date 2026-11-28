
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Smartphone,
  ShoppingBag,
  CreditCard,
  Package,
  Bell,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: Smartphone,
    title: 'Android & iOS Applications',
    description:
      'Build mobile shopping applications for Android and iOS devices with a user-friendly experience.',
  },
  {
    icon: ShoppingBag,
    title: 'Mobile Shopping Experience',
    description:
      'Allow customers to browse products, explore categories and discover products through mobile apps.',
  },
  {
    icon: Package,
    title: 'Product & Order Management',
    description:
      'Connect product catalogs, inventory information and customer orders with your e-commerce system.',
  },
  {
    icon: CreditCard,
    title: 'Mobile Payment Integration',
    description:
      'Integrate suitable payment providers to support convenient and secure mobile checkout.',
  },
  {
    icon: Bell,
    title: 'Push Notifications',
    description:
      'Send order updates, delivery notifications, promotions and important customer messages.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Performance',
    description:
      'Build reliable mobile experiences with attention to data protection, app performance and usability.',
  },
]

function MobileAppDevelopment() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">
            E-COMMERCE MOBILE APP DEVELOPMENT
          </span>

          <h1>
            Take Your Store
            <span className="gradient-text">
              {' '}Into Every Customer's Pocket.
            </span>
          </h1>

          <p>
            We develop e-commerce mobile applications that help businesses
            reach customers through convenient shopping experiences.
            Bring your products, payments and orders together in a
            mobile-friendly platform.
          </p>

          <Link to="/contact" className="btn-primary">
            Build Your Shopping App <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">
              MOBILE COMMERCE SOLUTIONS
            </span>

            <h2>
              Make Shopping Easier With a Dedicated Mobile App
            </h2>
          </div>

          <p>
            Customers increasingly use mobile devices to discover products,
            compare options and place orders. A dedicated shopping application
            can provide a more convenient experience with mobile navigation,
            saved customer accounts, notifications and integrated checkout.
            We build mobile solutions around your store and business needs.
          </p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">
                APP DEVELOPMENT FEATURES
              </span>

              <h2>Everything Your Shopping App Needs</h2>

              <p>
                Useful mobile capabilities that connect your customers
                with your products and e-commerce operations.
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
              WHY MOBILE APP DEVELOPMENT
            </span>

            <h2>
              Give Your Customers a Better Way to Shop
            </h2>

            <p>
              A mobile shopping app can extend your existing online store
              and create another convenient way for customers to interact
              with your business.
            </p>

            <ul className="about-check-list">
              <li>
                <CheckCircle2 size={18} />
                Convenient shopping on mobile devices
              </li>

              <li>
                <CheckCircle2 size={18} />
                Connected products and inventory
              </li>

              <li>
                <CheckCircle2 size={18} />
                Faster access to customer accounts
              </li>

              <li>
                <CheckCircle2 size={18} />
                Order and delivery notifications
              </li>

              <li>
                <CheckCircle2 size={18} />
                Integration with your existing store
              </li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <Smartphone size={42} />

              <span className="section-tag">
                MOBILE COMMERCE
              </span>

              <h3>Your Store, Ready for Mobile Shopping.</h3>

              <p>
                Bring products, customers, checkout and order
                information together in one mobile experience.
              </p>

              <div className="benefits-progress">
                <span></span>
              </div>

              <small>
                Designed around your customers' mobile experience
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
              START YOUR MOBILE APP PROJECT
            </span>

            <h2>
              Ready to bring your
              <span className="gradient-text">
                {' '}store to mobile?
              </span>
            </h2>

            <p>
              Tell us about your online store, target customers
              and mobile app requirements. Let's plan the right
              mobile commerce solution.
            </p>

            <Link to="/contact" className="btn-primary">
              Discuss Your App Project
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default MobileAppDevelopment
