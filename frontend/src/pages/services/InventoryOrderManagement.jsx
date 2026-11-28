
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Package,
  Boxes,
  ClipboardList,
  Truck,
  Bell,
  BarChart3,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: Package,
    title: 'Product & Stock Management',
    description:
      'Organize product information, categories, stock quantities and product variations.',
  },
  {
    icon: Boxes,
    title: 'Real-Time Inventory Tracking',
    description:
      'Track available stock and inventory changes as products are sold, received or updated.',
  },
  {
    icon: ClipboardList,
    title: 'Order Management Dashboard',
    description:
      'View, organize and manage customer orders from one centralized dashboard.',
  },
  {
    icon: Truck,
    title: 'Shipping & Fulfillment Tracking',
    description:
      'Connect order processing with shipping providers and monitor delivery progress.',
  },
  {
    icon: Bell,
    title: 'Low-Stock Notifications',
    description:
      'Receive alerts when products reach defined stock levels so your team can plan replenishment.',
  },
  {
    icon: BarChart3,
    title: 'Inventory Reports & Analytics',
    description:
      'Review stock levels, order activity and product performance through organized reports.',
  },
]

function InventoryOrderManagement() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">
            E-COMMERCE INVENTORY & ORDER MANAGEMENT
          </span>

          <h1>
            Manage Your Stock.
            <span className="gradient-text">
              {' '}Simplify Every Order.
            </span>
          </h1>

          <p>
            We develop inventory and order management systems that help
            e-commerce businesses organize products, monitor stock,
            process customer orders and manage fulfillment operations.
          </p>

          <Link to="/contact" className="btn-primary">
            Build Your Management System <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">
              INVENTORY & ORDER SOLUTIONS
            </span>

            <h2>
              Bring Your Products, Stock and Orders Together
            </h2>
          </div>

          <p>
            Managing products and customer orders across different
            systems can become difficult as an online store grows.
            We build centralized inventory and order management
            solutions to help businesses track stock, organize
            transactions and coordinate fulfillment more efficiently.
          </p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">
                SYSTEM CAPABILITIES
              </span>

              <h2>Everything You Need to Manage Store Operations</h2>

              <p>
                Practical tools for organizing product inventory,
                customer orders and fulfillment workflows.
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
              WHY INVENTORY & ORDER MANAGEMENT
            </span>

            <h2>
              Keep Your E-commerce Operations Organized
            </h2>

            <p>
              A connected management system helps your team understand
              what is in stock, which orders need attention and how
              products move through your business.
            </p>

            <ul className="about-check-list">
              <li>
                <CheckCircle2 size={18} />
                Centralized product and inventory records
              </li>

              <li>
                <CheckCircle2 size={18} />
                Organized customer order management
              </li>

              <li>
                <CheckCircle2 size={18} />
                Stock level monitoring and alerts
              </li>

              <li>
                <CheckCircle2 size={18} />
                Connected shipping and fulfillment workflows
              </li>

              <li>
                <CheckCircle2 size={18} />
                Clear operational reports and insights
              </li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <Package size={42} />

              <span className="section-tag">
                STORE OPERATIONS
              </span>

              <h3>Products, Inventory & Orders in One Place.</h3>

              <p>
                Connect stock information, customer purchases and
                fulfillment activities through one management system.
              </p>

              <div className="benefits-progress">
                <span></span>
              </div>

              <small>
                Designed around your store's operations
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
              START YOUR PROJECT
            </span>

            <h2>
              Ready to organize your
              <span className="gradient-text">
                {' '}store operations?
              </span>
            </h2>

            <p>
              Tell us about your products, inventory process and
              order management requirements. Let's plan a system
              that supports your e-commerce business.
            </p>

            <Link to="/contact" className="btn-primary">
              Discuss Your Management System
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default InventoryOrderManagement
