
import {
  Code2,
  ShoppingBag,
  Blocks,
  Workflow,
  Plug,
  Store,
  Smartphone,
  CreditCard,
  Package,
  Bot,
  Users,
  Search,
  TrendingUp,
} from 'lucide-react'

export const services = [
  // 1. Custom E-commerce Development
  {
    id: 'custom',
    category: 'E-commerce Development',
    title: 'Custom E-commerce Development',
    shortDescription:
      'Tailor-made online stores designed around your business goals, customers and growth strategy.',
    description:
      'We develop custom e-commerce platforms with unique designs, powerful functionality and scalable architecture.',
    icon: Code2,
    features: [
      'Custom storefront design',
      'Product and inventory management',
      'Shopping cart and checkout',
      'Secure payment integration',
      'Responsive development',
      'Performance optimization',
    ],
    path: '/services/custom-ecommerce-development',
  },

  // 2. Shopify Development
  {
    id: 'shopify',
    category: 'E-commerce Development',
    title: 'Shopify Development',
    shortDescription:
      'Professional Shopify stores with custom themes, integrations and conversion-focused experiences.',
    description:
      'Launch or improve your Shopify store with custom functionality, beautiful storefronts and reliable integrations.',
    icon: ShoppingBag,
    features: [
      'Shopify store setup',
      'Custom theme development',
      'Shopify app integration',
      'Product configuration',
      'Payment and shipping setup',
      'Store optimization',
    ],
    path: '/services/shopify-development',
  },

  // 3. WooCommerce Development
  {
    id: 'woocommerce',
    category: 'E-commerce Development',
    title: 'WooCommerce Development',
    shortDescription:
      'Flexible WordPress-powered stores built for product management and business growth.',
    description:
      'We create feature-rich WooCommerce stores with custom layouts, plugins and business integrations.',
    icon: Blocks,
    features: [
      'WooCommerce store setup',
      'Custom WordPress themes',
      'Plugin development',
      'Payment gateway integration',
      'Product management',
      'Store maintenance',
    ],
    path: '/services/woocommerce-development',
  },

  // 4. Multi-Vendor Marketplace Development
  {
    id: 'marketplace',
    category: 'E-commerce Development',
    title: 'Multi-Vendor Marketplace Development',
    shortDescription:
      'Build online marketplaces inspired by eBay, Temu and Etsy, connecting multiple sellers with customers.',
    description:
      'We develop multi-vendor marketplace platforms with seller dashboards, product listings, commission management and centralized order processing.',
    icon: Store,
    features: [
      'Multi-vendor seller registration',
      'Individual seller dashboards',
      'Product listings and catalog management',
      'Commission and revenue management',
      'Customer accounts and order tracking',
      'Marketplace administration',
    ],
    path: '/services/marketplace-development',
  },

  // 5. E-commerce Mobile App Development
  {
    id: 'mobile-app',
    category: 'E-commerce Development',
    title: 'E-commerce Mobile App Development',
    shortDescription:
      'Create mobile shopping applications that let customers browse products and shop from anywhere.',
    description:
      'We build mobile commerce applications with user-friendly shopping experiences, secure checkout and store integrations.',
    icon: Smartphone,
    features: [
      'Android and iOS app development',
      'Product browsing and search',
      'Customer accounts and profiles',
      'Shopping cart and checkout',
      'Push notifications',
      'Store and API integration',
    ],
    path: '/services/mobile-app-development',
  },

  // 6. E-commerce API Integration
  {
    id: 'integration',
    category: 'E-commerce Functionality & Integrations',
    title: 'E-commerce API & Third-Party Integrations',
    shortDescription:
      'Connect your store with payment gateways, shipping providers, CRMs and external business platforms.',
    description:
      'We connect your e-commerce ecosystem through reliable APIs and third-party integrations to keep your business systems working together.',
    icon: Plug,
    features: [
      'Payment provider integration',
      'Shipping and delivery APIs',
      'CRM and ERP integration',
      'Marketplace integrations',
      'Third-party software connections',
      'Automated data synchronization',
    ],
    path: '/services/ecommerce-api-integration',
  },

  // 7. Payment Gateway Integration
  {
    id: 'payment-gateway',
    category: 'E-commerce Functionality & Integrations',
    title: 'Payment Gateway Integration',
    shortDescription:
      'Give customers a secure and convenient checkout experience with integrated payment solutions.',
    description:
      'We integrate suitable payment providers into your e-commerce platform to support secure transactions and reliable payment processing.',
    icon: CreditCard,
    features: [
      'Payment gateway setup',
      'Card payment integration',
      'Digital wallet integration',
      'Checkout customization',
      'Payment status and transaction handling',
      'Payment error handling',
    ],
    path: '/services/payment-gateway-integration',
  },

  // 8. Inventory & Order Management
  {
    id: 'inventory-order',
    category: 'E-commerce Functionality & Integrations',
    title: 'Inventory & Order Management Systems',
    shortDescription:
      'Manage products, stock levels, customer orders and fulfillment from one connected system.',
    description:
      'We develop inventory and order management solutions to help e-commerce businesses organize stock, process orders and manage operations.',
    icon: Package,
    features: [
      'Real-time inventory tracking',
      'Product and stock management',
      'Order processing dashboard',
      'Low-stock notifications',
      'Shipping and fulfillment tracking',
      'Inventory synchronization',
    ],
    path: '/services/inventory-order-management',
  },

  // 9. E-commerce Automation
  {
    id: 'automation',
    category: 'E-commerce Functionality & Automation',
    title: 'E-commerce Automation',
    shortDescription:
      'Automate repetitive store operations, order processing, customer notifications and business workflows.',
    description:
      'We help e-commerce businesses streamline operations through intelligent workflows and integrations using automation tools such as n8n.',
    icon: Workflow,
    features: [
      'Order processing automation',
      'Inventory synchronization',
      'Customer email notifications',
      'Abandoned cart workflows',
      'AI-powered workflow options',
      'Business process integration',
    ],
    path: '/services/ecommerce-automation',
  },

  // 10. AI Chatbot Development
  {
    id: 'chatbot',
    category: 'AI & Customer Experience',
    title: 'AI E-commerce Chatbot Development',
    shortDescription:
      'Provide intelligent customer support, product recommendations and shopping assistance using AI chatbots.',
    description:
      'We develop AI-powered e-commerce chatbots that help customers find products, answer questions and get assistance throughout their shopping journey.',
    icon: Bot,
    features: [
      'AI-powered customer support',
      'Product recommendation chatbot',
      'Order status assistance',
      'Frequently asked questions automation',
      'Website chat integration',
      'Customer inquiry management',
    ],
    path: '/services/chatbot-development',
  },

  // 11. CRM & Custom Business Software
  {
    id: 'crm',
    category: 'AI & Customer Experience',
    title: 'E-commerce CRM & Business Software',
    shortDescription:
      'Manage customer relationships, sales activities and business operations with custom software.',
    description:
      'We develop e-commerce-focused CRM systems and business applications to organize customer information, manage sales and improve business operations.',
    icon: Users,
    features: [
      'Customer relationship management',
      'Customer and sales dashboards',
      'Customer history and records',
      'Lead and inquiry management',
      'Order and sales reports',
      'Custom admin dashboards',
    ],
    path: '/services/crm-development',
  },

  // 12. Web Scraping & Competitor Price Monitoring
  {
    id: 'web-scraping',
    category: 'E-commerce Data & Growth',
    title: 'Web Scraping & Competitor Price Monitoring',
    shortDescription:
      'Collect publicly available product information and monitor competitor prices to support better business decisions.',
    description:
      'We build data collection and price monitoring solutions that help e-commerce businesses track product information, compare prices and organize market insights.',
    icon: Search,
    features: [
      'Product data collection',
      'Competitor price monitoring',
      'Product comparison',
      'Automated data extraction',
      'Data organization and reporting',
      'Google Sheets and API integration',
    ],
    path: '/services/web-scraping-price-monitoring',
  },

  // 13. E-commerce SEO Optimization
  {
    id: 'seo',
    category: 'E-commerce Data & Growth',
    title: 'E-commerce SEO Optimization',
    shortDescription:
      'Improve your online store visibility and help potential customers discover your products through search engines.',
    description:
      'We optimize e-commerce websites for search engines with technical improvements, keyword research and product-focused SEO strategies.',
    icon: TrendingUp,
    features: [
      'E-commerce keyword research',
      'Product page SEO',
      'Category page optimization',
      'Technical SEO improvements',
      'Website speed optimization',
      'Meta titles and descriptions',
      'Search engine indexing',
    ],
    path: '/services/seo-optimization',
  },
]
