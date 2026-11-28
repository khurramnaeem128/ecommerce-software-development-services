
const express = require('express')
const nodemailer = require('nodemailer')
require('dotenv').config()

const pool = require('../db')
const router = express.Router()

const allowedServices = [
  'Custom E-commerce Development',
  'Shopify Development',
  'WooCommerce Development',
  'Multi-Vendor Marketplace Development',
  'E-commerce Mobile App Development',
  'E-commerce API & Third-Party Integrations',
  'Payment Gateway Integration',
  'Inventory & Order Management Systems',
  'E-commerce Automation',
  'AI E-commerce Chatbot Development',
  'E-commerce CRM & Business Software',
  'Web Scraping & Competitor Price Monitoring',
  'E-commerce SEO Optimization',
  'Multiple Services',
]

const allowedTimelines = [
  'Immediately',
  'Within 2 weeks',
  'Within 1 month',
  'Within 2–3 months',
  'Flexible / Not decided',
]

const allowedBudgets = [
  'Under £1,000',
  '£1,000 - £3,000',
  '£3,000 - £5,000',
  '£5,000 - £10,000',
  '£10,000+',
  'Not sure yet',
]

router.post('/', async (req, res) => {
  try {
    const {
      name,
      email,
      company,
      website,
      service,
      budget,
      startTimeline,
      message,
    } = req.body

    // Required fields
    if (
      !name?.trim() ||
      !email?.trim() ||
      !service ||
      !startTimeline ||
      !message?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please complete all required fields.',
      })
    }

    // Field length validation
    if (
      name.trim().length > 150 ||
      email.trim().length > 255 ||
      (company && company.trim().length > 200) ||
      message.trim().length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: 'One or more fields exceed the allowed length.',
      })
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.',
      })
    }

    if (!allowedServices.includes(service)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid service.',
      })
    }

    if (!allowedTimelines.includes(startTimeline)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid project timeline.',
      })
    }

    if (budget && !allowedBudgets.includes(budget)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid budget.',
      })
    }

    // Website URL validation
    const cleanWebsite = website?.trim() || null

    if (cleanWebsite) {
      try {
        const parsedUrl = new URL(cleanWebsite)

        if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
          throw new Error('Invalid protocol')
        }
      } catch {
        return res.status(400).json({
          success: false,
          message: 'Please enter a valid website URL.',
        })
      }
    }

    // 1. Save enquiry in PostgreSQL first
    const result = await pool.query(
      `INSERT INTO project_enquiries
        (
          name,
          email,
          company,
          website,
          service,
          budget,
          start_timeline,
          message
        )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, created_at`,
      [
        name.trim(),
        email.trim().toLowerCase(),
        company?.trim() || null,
        cleanWebsite,
        service,
        budget || null,
        startTimeline,
        message.trim(),
      ]
    )

    const enquiry = result.rows[0]

    // 2. Send email notification
    let emailSent = false

    try {
      if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
        throw new Error('Gmail credentials are missing in backend .env')
      }

      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD,
        },
      })

      await transporter.sendMail({
        from: `"CommerceCraft Website" <${process.env.GMAIL_USER}>`,
        to: 'contact.khurram1@gmail.com',
        replyTo: email.trim(),
        subject: `New Project Enquiry #${enquiry.id} - ${name.trim()}`,
        text: `
NEW COMMERCECRAFT PROJECT ENQUIRY

Enquiry ID: ${enquiry.id}
Date: ${enquiry.created_at}

CUSTOMER DETAILS
Name: ${name.trim()}
Email: ${email.trim()}
Company: ${company?.trim() || 'Not provided'}
Website: ${cleanWebsite || 'Not provided'}

PROJECT DETAILS
Service: ${service}
Budget: ${budget || 'Not provided'}
Timeline: ${startTimeline}

PROJECT MESSAGE
${message.trim()}

You can reply directly to this email to contact the customer.
        `,
      })

      emailSent = true
      console.log(`Enquiry email sent successfully. ID: ${enquiry.id}`)
    } catch (emailError) {
      // Keep the database record even if email delivery fails
      console.error('Enquiry email sending failed:', emailError.message)
    }

    // 3. Respond to frontend
    return res.status(201).json({
      success: true,
      message: 'Your project enquiry has been received successfully.',
      emailSent,
      enquiry: {
        id: enquiry.id,
        createdAt: enquiry.created_at,
      },
    })
  } catch (error) {
    console.error('Enquiry submission error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to submit your enquiry. Please try again.',
    })
  }
})

module.exports = router
