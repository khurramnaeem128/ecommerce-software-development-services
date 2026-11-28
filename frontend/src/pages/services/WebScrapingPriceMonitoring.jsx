
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Globe,
  Database,
  BarChart3,
  RefreshCw,
  FileSpreadsheet,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: Search,
    title: 'Product Data Collection',
    description:
      'Collect publicly available product information, descriptions, prices and other relevant details from supported websites.',
  },
  {
    icon: Globe,
    title: 'Competitor Price Monitoring',
    description:
      'Track publicly available competitor product prices to understand market changes and pricing trends.',
  },
  {
    icon: Database,
    title: 'Product Data Extraction',
    description:
      'Extract and organize relevant product information into structured datasets for analysis.',
  },
  {
    icon: RefreshCw,
    title: 'Automated Data Collection',
    description:
      'Schedule supported data collection workflows to keep product and competitor information updated.',
  },
  {
    icon: BarChart3,
    title: 'Price Comparison & Analysis',
    description:
      'Compare collected product prices and review changes to support informed business decisions.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Reports & Data Integration',
    description:
      'Organize collected information in spreadsheets, databases and connected business dashboards.',
  },
]

function WebScrapingPriceMonitoring() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">
            E-COMMERCE WEB SCRAPING & PRICE MONITORING
          </span>

          <h1>
            Understand the Market.
            <span className="gradient-text">
              {' '}Make Smarter Decisions.
            </span>
          </h1>

          <p>
            We develop web scraping and price monitoring solutions
            for e-commerce businesses. Collect publicly available
            product information, compare competitor prices and
            organize market data for better business insights.
          </p>

          <Link to="/contact" className="btn-primary">
            Discuss Your Data Project <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">
              E-COMMERCE DATA SOLUTIONS
            </span>

            <h2>
              Turn Product and Competitor Data Into Useful Insights
            </h2>
          </div>

          <p>
            E-commerce businesses need accurate information to understand
            product availability, pricing and market activity. We build
            data collection solutions that gather publicly accessible
            information from supported websites and organize it into
            structured reports, spreadsheets or business systems.
          </p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">
                DATA COLLECTION CAPABILITIES
              </span>

              <h2>Useful Data Tools for E-commerce Businesses</h2>

              <p>
                Collect, organize and analyze product and pricing
                information through customized data solutions.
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
              WHY E-COMMERCE DATA SOLUTIONS
            </span>

            <h2>
              Make Better Decisions With Organized Market Data
            </h2>

            <p>
              Structured product and pricing information can help
              your business understand competitor activity, review
              pricing trends and make more informed decisions.
            </p>

            <ul className="about-check-list">
              <li>
                <CheckCircle2 size={18} />
                Collect publicly available product information
              </li>

              <li>
                <CheckCircle2 size={18} />
                Monitor competitor pricing changes
              </li>

              <li>
                <CheckCircle2 size={18} />
                Organize information in structured datasets
              </li>

              <li>
                <CheckCircle2 size={18} />
                Automate supported data collection workflows
              </li>

              <li>
                <CheckCircle2 size={18} />
                Connect reports with business tools
              </li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <BarChart3 size={42} />

              <span className="section-tag">
                E-COMMERCE DATA INSIGHTS
              </span>

              <h3>Product Data. Pricing Trends. Clearer Insights.</h3>

              <p>
                Bring product information and competitor pricing
                into one organized view for your business.
              </p>

              <div className="benefits-progress">
                <span></span>
              </div>

              <small>
                Designed around your data requirements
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
              START YOUR DATA PROJECT
            </span>

            <h2>
              Ready to understand your
              <span className="gradient-text">
                {' '}e-commerce market better?
              </span>
            </h2>

            <p>
              Tell us which product information, competitor websites
              and pricing details you want to monitor. Let's plan
              a suitable data collection solution.
            </p>

            <Link to="/contact" className="btn-primary">
              Discuss Your Data Project
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default WebScrapingPriceMonitoring
