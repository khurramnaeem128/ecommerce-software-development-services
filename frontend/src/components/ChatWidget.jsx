
import { useState } from 'react'
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
} from 'lucide-react'

import { services } from '../data/services'

// Keywords that help the chatbot recognize individual services.
const serviceAliases = {
  custom: [
    'custom e-commerce',
    'custom ecommerce',
    'custom store',
    'online store',
  ],
  shopify: ['shopify'],
  woocommerce: ['woocommerce', 'wordpress'],
  marketplace: [
    'marketplace',
    'multi-vendor',
    'multi vendor',
    'ebay',
    'temu',
    'etsy',
  ],
  'mobile-app': [
    'mobile app',
    'mobile application',
    'android app',
    'ios app',
  ],
  integration: [
    'api integration',
    'third-party integration',
    'third party integration',
  ],
  'payment-gateway': [
    'payment gateway',
    'online payment',
    'payment integration',
  ],
  'inventory-order': [
    'inventory',
    'order management',
    'stock management',
  ],
  automation: [
    'automation',
    'automate',
    'n8n',
    'workflow',
  ],
  chatbot: [
    'chatbot',
    'chat bot',
    'ai bot',
    'customer support bot',
  ],
  crm: [
    'crm',
    'customer management',
    'business software',
  ],
  'web-scraping': [
    'web scraping',
    'web scraping',
    'scraping',
    'competitor price',
    'price monitoring',
  ],
  seo: [
    'seo',
    'search engine optimization',
    'search optimization',
  ],
}

const technologyReply = `We use modern technologies for e-commerce software development.

FRONTEND:
React, Next.js, JavaScript and Tailwind CSS.

BACKEND:
Node.js, Express.js, Python and FastAPI.

DATABASES:
PostgreSQL, MongoDB and MySQL.

E-COMMERCE PLATFORMS:
Shopify, WooCommerce and custom-built platforms.

MOBILE DEVELOPMENT:
React Native.

AI & CHATBOTS:
LLM integrations, AI APIs and Retrieval-Augmented Generation (RAG).

AUTOMATION:
n8n, Webhooks and workflow automation.

APIs & PAYMENTS:
REST APIs, GraphQL, Stripe and PayPal.

DATA SOLUTIONS:
Python, Selenium, BeautifulSoup and Scrapy.

SEO:
Technical SEO, on-page SEO and Google Search Console.

We select the appropriate technology stack according to each project's requirements. You can explore the Technologies page for more details.`

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState('')

  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! Welcome to CommerceCraft. We provide e-commerce software development, AI chatbot and automation solutions. How can we help with your project today?',
    },
  ])

  const getReply = (question) => {
    const text = question.toLowerCase().trim()

    // 1. Total number of services
    if (
      (text.includes('how many') ||
        text.includes('number of') ||
        text.includes('total')) &&
      (text.includes('service') || text.includes('offer') || text.includes('provide'))
    ) {
      return `CommerceCraft currently offers ${services.length} e-commerce software development services. These include store development, marketplace solutions, mobile apps, AI chatbots, automation, integrations, SEO and more. Ask me to list all our services.`
    }

    // 2. Show all 13 services
    if (
      text.includes('all services') ||
      text.includes('list services') ||
      text.includes('list all') ||
      text.includes('what services') ||
      text.includes('services do you provide') ||
      text.includes('services do you offer')
    ) {
      const serviceList = services
        .map((service, index) => `${index + 1}. ${service.title}`)
        .join('\n')

      return `We provide ${services.length} e-commerce-focused services:\n\n${serviceList}\n\nVisit our Services page to explore each service in detail.`
    }

    // 3. Technology questions
    if (
      text.includes('technolog') ||
      text.includes('tech stack') ||
      text.includes('programming language') ||
      text.includes('framework') ||
      text.includes('tools do you use')
    ) {
      return technologyReply
    }

    // 4. Pricing questions
    if (
      text.includes('price') ||
      text.includes('cost') ||
      text.includes('budget') ||
      text.includes('quotation') ||
      text.includes('quote')
    ) {
      return 'Project pricing depends on your requirements, features, technology and complexity. Please visit our Contact page and share your project details. Our team can discuss a suitable quotation.'
    }

    // 5. Project timeline questions
    if (
      text.includes('how long') ||
      text.includes('timeline') ||
      text.includes('duration') ||
      text.includes('delivery time') ||
      text.includes('when can')
    ) {
      return 'Project timelines depend on the size and complexity of your requirements. Tell us about your project, and we can discuss an estimated development schedule.'
    }

    // 6. Match individual services
    const requestedService = services.find((service) => {
      const aliases = serviceAliases[service.id] || []

      return aliases.some((alias) => text.includes(alias))
    })

    if (requestedService) {
      return `Yes! We provide ${requestedService.title}.\n\n${requestedService.shortDescription}\n\nSome of its capabilities include:\n${requestedService.features.slice(0, 4).map((feature) => `• ${feature}`).join('\n')}\n\nVisit our Services page to explore this service, or contact our team to discuss your requirements.`
    }

    // 7. Project and contact questions
    if (
      text.includes('contact') ||
      text.includes('email') ||
      text.includes('talk to') ||
      text.includes('speak to') ||
      text.includes('get in touch')
    ) {
      return 'You can contact the CommerceCraft team through our Contact page. Share your name, email, required service, estimated budget, preferred project start timeline and existing website URL. We can then discuss your project requirements.'
    }

    // 8. Existing website questions
    if (
      text.includes('existing website') ||
      text.includes('my website') ||
      text.includes('website url') ||
      text.includes('current website')
    ) {
      return 'We can review your existing website and discuss improvements, redesign, new features, integrations, performance and SEO. Share your website URL through our Contact page.'
    }

    // 9. General greetings
    if (
      text === 'hello' ||
      text === 'hi' ||
      text === 'hey' ||
      text.includes('good morning') ||
      text.includes('good afternoon')
    ) {
      return 'Hello! Welcome to CommerceCraft. Are you planning to build a new online store, develop a marketplace, add AI chatbot functionality or improve an existing e-commerce business?'
    }

    // 10. General service questions
    if (
      text.includes('service') ||
      text.includes('what do you do') ||
      text.includes('what do you provide') ||
      text.includes('what do you offer')
    ) {
      return `We provide ${services.length} e-commerce software development services. These cover custom stores, Shopify, WooCommerce, marketplaces, mobile apps, AI chatbots, automation, integrations and SEO. Ask me to list all 13 services.`
    }

    // 11. Default response
    return 'Thanks for your question! I can help with our 13 e-commerce services, technologies, AI chatbots, automation, project pricing enquiries and project timelines. You can also visit our Contact page to discuss your requirements with our team.'
  }

  const handleSend = (event) => {
    event.preventDefault()

    if (!message.trim()) return

    const userMessage = message.trim()
    const botReply = getReply(userMessage)

    setMessages((previous) => [
      ...previous,
      { sender: 'user', text: userMessage },
      { sender: 'bot', text: botReply },
    ])

    setMessage('')
  }

  return (
    <div className="chat-widget">

      {/* CHAT WINDOW */}
      {isOpen && (
        <div className="chat-window">

          {/* CHAT HEADER */}
          <div className="chat-header">
            <div className="chat-header-info">
              <span className="chat-bot-icon">
                <Bot size={22} />
              </span>

              <div>
                <h3>CommerceCraft Assistant</h3>
                <span>Here to help you</span>
              </div>
            </div>

            <button
              className="chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X size={21} />
            </button>
          </div>

          {/* CHAT MESSAGES */}
          <div className="chat-messages">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`chat-message ${
                  item.sender === 'user'
                    ? 'user-message'
                    : 'bot-message'
                }`}
              >
                <span className="message-avatar">
                  {item.sender === 'user'
                    ? <User size={16} />
                    : <Bot size={16} />}
                </span>

                <p style={{ whiteSpace: 'pre-line' }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* CHAT INPUT */}
          <form
            className="chat-input-area"
            onSubmit={handleSend}
          >
            <input
              type="text"
              placeholder="Ask about our services..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              aria-label="Type your message"
            />

            <button
              type="submit"
              aria-label="Send message"
              disabled={!message.trim()}
            >
              <Send size={18} />
            </button>
          </form>

        </div>
      )}

      {/* CHAT TOGGLE BUTTON */}
      <button
        className="chat-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen
          ? <X size={25} />
          : <MessageCircle size={25} />}
      </button>

    </div>
  )
}

export default ChatWidget
