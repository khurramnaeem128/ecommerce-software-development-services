
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  TrendingUp,
  FileText,
  Gauge,
  Link2,
  BarChart3,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: Search,
    title: 'E-commerce Keyword Research',
    description:
      'Identify relevant search terms that help customers discover your products and online store.',
  },
  {
    icon: FileText,
    title: 'Product & Category SEO',
    description:
      'Optimize product pages, category pages, headings and content for better search visibility.',
  },
  {
    icon: Gauge,
    title: 'Technical SEO',
    description:
      'Improve website structure, crawlability, indexing and technical search engine requirements.',
  },
  {
    icon: TrendingUp,
    title: 'On-Page SEO Optimization',
    description:
      'Improve page titles, meta descriptions, image information and content structure.',
  },
  {
    icon: Link2,
    title: 'Internal Linking & Site Structure',
    description:
      'Create a clear website structure that helps visitors and search engines navigate your store.',
  },
  {
    icon: BarChart3,
    title: 'SEO Performance Monitoring',
    description:
      'Review search visibility, keyword performance and website traffic using analytics tools.',
  },
]

function SEOOptimization() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero service-detail-hero">
        <div className="container">
          <span className="section-tag">
            E-COMMERCE SEO OPTIMIZATION
          </span>

          <h1>
            Get Found Online.
            <span className="gradient-text">
              {' '}Grow Your Store.
            </span>
          </h1>

          <p>
            We optimize e-commerce websites to improve search engine
            visibility, strengthen website structure and help potential
            customers discover your products through organic search.
          </p>

          <Link to="/contact" className="btn-primary">
            Improve Your Store SEO <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="detail-intro section-padding">
        <div className="container detail-intro-grid">
          <div>
            <span className="section-tag">
              SEARCH ENGINE OPTIMIZATION
            </span>

            <h2>
              Make Your E-commerce Website Easier to Discover
            </h2>
          </div>

          <p>
            A well-structured e-commerce website helps customers and
            search engines understand your products and pages. We work
            on relevant keywords, product content, technical structure
            and other SEO improvements to support your store's organic
            search visibility.
          </p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="detail-features section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-tag">
                OUR SEO SERVICES
              </span>

              <h2>SEO Solutions for Online Stores</h2>

              <p>
                Practical optimization for product pages, category
                pages and the technical foundations of your website.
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
              WHY E-COMMERCE SEO
            </span>

            <h2>
              Build a Stronger Search Presence for Your Store
            </h2>

            <p>
              SEO helps make your products and website more discoverable
              through search engines. A consistent optimization strategy
              can support long-term organic visibility and make it easier
              for potential customers to find relevant products.
            </p>

            <ul className="about-check-list">
              <li>
                <CheckCircle2 size={18} />
                Better-organized product and category pages
              </li>

              <li>
                <CheckCircle2 size={18} />
                Relevant keyword targeting
              </li>

              <li>
                <CheckCircle2 size={18} />
                Improved technical website structure
              </li>

              <li>
                <CheckCircle2 size={18} />
                Search engine indexing improvements
              </li>

              <li>
                <CheckCircle2 size={18} />
                SEO performance tracking and reporting
              </li>
            </ul>
          </div>

          <div className="benefits-visual">
            <div className="benefits-visual-card">
              <TrendingUp size={42} />

              <span className="section-tag">
                E-COMMERCE SEO
              </span>

              <h3>Better Visibility. More Opportunities.</h3>

              <p>
                Connect search keywords, optimized product pages
                and website performance through a focused SEO strategy.
              </p>

              <div className="benefits-progress">
                <span></span>
              </div>

              <small>
                Designed around your store and target audience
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
              START YOUR SEO PROJECT
            </span>

            <h2>
              Ready to improve your
              <span className="gradient-text">
                {' '}store's search visibility?
              </span>
            </h2>

            <p>
              Share your website URL, target audience and SEO goals.
              Let's identify opportunities to improve your e-commerce
              website's search visibility.
            </p>

            <Link to="/contact" className="btn-primary">
              Discuss Your SEO Project
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default SEOOptimization
