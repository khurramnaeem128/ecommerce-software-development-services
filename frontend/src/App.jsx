
import { Routes, Route } from 'react-router-dom'

// Layout
import MainLayout from './layouts/MainLayout'

// Main Website Pages
import Home from './pages/Home'
import Services from './pages/Services'
import Technologies from './pages/Technologies'
import Courses from './pages/Courses'
import Projects from './pages/Projects'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

// Existing Service Pages
import CustomEcommerce from './pages/services/CustomEcommerce'
import Shopify from './pages/services/Shopify'
import WooCommerce from './pages/services/WooCommerce'
import ApiIntegration from './pages/services/ApiIntegration'
import EcommerceAutomation from './pages/services/EcommerceAutomation'

// New Service Pages
import MarketplaceDevelopment from './pages/services/MarketplaceDevelopment'
import MobileAppDevelopment from './pages/services/MobileAppDevelopment'
import ChatbotDevelopment from './pages/services/ChatbotDevelopment'
import PaymentGatewayIntegration from './pages/services/PaymentGatewayIntegration'
import InventoryOrderManagement from './pages/services/InventoryOrderManagement'
import CRMDevelopment from './pages/services/CRMDevelopment'
import WebScrapingPriceMonitoring from './pages/services/WebScrapingPriceMonitoring'
import SEOOptimization from './pages/services/SEOOptimization'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>

        {/* Main Website Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/technologies" element={<Technologies />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Existing Service Routes */}
        <Route
          path="/services/custom-ecommerce-development"
          element={<CustomEcommerce />}
        />

        <Route
          path="/services/shopify-development"
          element={<Shopify />}
        />

        <Route
          path="/services/woocommerce-development"
          element={<WooCommerce />}
        />

        <Route
          path="/services/ecommerce-api-integration"
          element={<ApiIntegration />}
        />

        <Route
          path="/services/ecommerce-automation"
          element={<EcommerceAutomation />}
        />

        {/* New Service Routes */}
        <Route
          path="/services/marketplace-development"
          element={<MarketplaceDevelopment />}
        />

        <Route
          path="/services/mobile-app-development"
          element={<MobileAppDevelopment />}
        />

        <Route
          path="/services/chatbot-development"
          element={<ChatbotDevelopment />}
        />

        <Route
          path="/services/payment-gateway-integration"
          element={<PaymentGatewayIntegration />}
        />

        <Route
          path="/services/inventory-order-management"
          element={<InventoryOrderManagement />}
        />

        <Route
          path="/services/crm-development"
          element={<CRMDevelopment />}
        />

        <Route
          path="/services/web-scraping-price-monitoring"
          element={<WebScrapingPriceMonitoring />}
        />

        <Route
          path="/services/seo-optimization"
          element={<SEOOptimization />}
        />

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>
  )
}

export default App
