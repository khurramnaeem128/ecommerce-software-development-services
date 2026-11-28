
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  UserPlus,
  ClipboardList,
  MessageCircle,
  BarChart3,
  ShoppingBag,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Customer Management',
    description:
      'Store and organize customer profiles, contact information, purchase history and important business records.',
  },
  {
    icon: UserPlus,
    title: 'Lead & Inquiry Management',
    description:
      'Collect customer inquiries, organize potential customers and track sales opportunities.',
  },
  {
    icon: ShoppingBag,
    title: 'Sales & Order Tracking',
    description:
      'Connect customer records with purchases, orders and sales activities.',
  },
  {
    icon: MessageCircle,
    title: 'Customer Communication',
    description:
      'Organize customer interactions, follow-ups and communication history in one place.',
  },
  {
    icon: ClipboardList,
    title: 'Custom Admin Dashboard',
    description:
      'Manage customers, sales activities and business information through a centralized dashboard.',
  },
  {
    icon: BarChart3,
    title: 'Reports & Business Insights',
    description:
      'Review customer activity, sales performance and business information through useful reports.',
  },
]

function CRMDevelopment() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">
            E-COMMERCE CRM & CUSTOM BUSINESS SOFTWARE
          </span>

          <h1>
            Know Your Customers.
            <span className="gradient-text">
              {' '}Manage Your Business Better.
            </span>
          </h1>

          <p>
            We develop custom CRM systems and business software
            that help e-commerce companies organize customer
            information, manage sales activities and understand
            their business operations.
          </p>

          <Link to="/contact" className="btn-primary">
            Build Your CRM System <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">
              CUSTOMER & BUSINESS MANAGEMENT
            </span>

            <h2>
              Bring Customer Relationships and Business Activities Together
            </h2>
          </div>

          <p>
            As an e-commerce business grows, customer information,
            inquiries and sales activities can become difficult to
            manage across separate tools. A custom CRM system helps
            centralize these records and gives your team a clearer
            view of customer relationships and business operations.
          </p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">
                CRM DEVELOPMENT FEATURES
              </span>

              <h2>Software Designed Around Your Business</h2>

              <p>
                Custom tools for customer records, sales activities,
                communication and business reporting.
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
              WHY CUSTOM CRM DEVELOPMENT
            </span>

            <h2>
              Make Customer and Sales Management Easier
            </h2>

            <p>
              Custom business software can be designed around your
              team's actual workflow instead of forcing your business
              to adapt to a generic system.
            </p>

            <ul className="about-check-list">
              <li>
                <CheckCircle2 size={18} />
                Organized customer information
              </li>

              <li>
                <CheckCircle2 size={18} />
                Centralized inquiry and lead management
              </li>

              <li>
                <CheckCircle2 size={18} />
                Connected customer and order records
              </li>

              <li>
                <CheckCircle2 size={18} />
                Custom dashboards and reports
              </li>

              <li>
                <CheckCircle2 size={18} />
                Integration with existing e-commerce systems
              </li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <Users size={42} />

              <span className="section-tag">
                CUSTOMER MANAGEMENT
              </span>

              <h3>Every Customer. One Connected View.</h3>

              <p>
                Bring customer profiles, inquiries, purchases
                and business activities together in one system.
              </p>

              <div className="benefits-progress">
                <span></span>
              </div>

              <small>
                Built around your business processes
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
              START YOUR CRM PROJECT
            </span>

            <h2>
              Ready to organize your
              <span className="gradient-text">
                {' '}customer operations?
              </span>
            </h2>

            <p>
              Tell us about your customers, sales process and
              management requirements. Let's plan a custom
              CRM solution for your e-commerce business.
            </p>

            <Link to="/contact" className="btn-primary">
              Discuss Your CRM Project
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default CRMDevelopment
