
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
} from 'lucide-react'

import { courses } from '../data/courses'

function Courses() {
  return (
    <>
      {/* COURSES HERO */}
      <section className="page-hero">
        <div className="container">
          <span className="section-tag">
            COMMERCECRAFT TRAINING PROGRAMS
          </span>

          <h1>
            Learn Practical Skills.
            <span className="gradient-text">
              {' '}Build Your Future.
            </span>
          </h1>

          <p>
            Develop practical e-commerce, AI automation, SEO and
            digital marketing skills through professional training
            programs designed for beginners and aspiring professionals.
          </p>

          <Link to="/contact" className="btn-primary">
            Enquire About Courses
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      {/* COURSE INTRODUCTION */}
      <section className="intro-section section-padding">
        <div className="container intro-grid">
          <div>
            <span className="section-tag">
              LEARN WITH COMMERCECRAFT
            </span>

            <h2>
              Practical Training for
              <span className="gradient-text">
                {' '}Real-World Skills.
              </span>
            </h2>
          </div>

          <p>
            Explore learning programs covering online selling,
            marketplace management, artificial intelligence,
            search engine optimization and digital marketing.
            Our goal is to help learners develop practical skills
            they can apply to real business projects.
          </p>
        </div>
      </section>

      {/* ALL COURSES */}
      <section className="courses-section section-padding">
        <div className="container">

          <div className="section-heading">
            <div>
              <span className="section-tag">
                OUR COURSES
              </span>

              <h2>Explore Our Training Programs</h2>

              <p>
                Choose a course and explore the skills and topics
                covered in each training program.
              </p>
            </div>
          </div>

          <div className="courses-grid">
            {courses.map((course, index) => {
              const Icon = course.icon

              return (
                <motion.article
                  className="course-card"
                  key={course.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.08,
                  }}
                >
                  <div className="course-card-top">
                    <div className="course-icon">
                      <Icon size={28} />
                    </div>

                    <span className="course-number">
                      COURSE {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3>{course.title}</h3>

                  <p className="course-description">
                    {course.shortDescription}
                  </p>

                  <div className="course-topics">
                    <strong>What You'll Learn</strong>

                    <ul>
                      {course.topics.map((topic) => (
                        <li key={topic}>
                          <CheckCircle2 size={16} />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/contact"
                    state={{ course: course.title }}
                    className="course-link"
                  >
                    Enquire About This Course
                    <ArrowRight size={17} />
                  </Link>
                </motion.article>
              )
            })}
          </div>

        </div>
      </section>

      {/* WHY LEARN WITH US */}
      <section className="process-section section-padding">
        <div className="container">

          <div className="section-heading centered-heading">
            <span className="section-tag">
              LEARNING APPROACH
            </span>

            <h2>Learn Skills You Can Put Into Practice</h2>

            <p>
              Our training programs focus on practical knowledge
              and skills relevant to modern e-commerce businesses.
            </p>
          </div>

          <div className="process-grid">
            {[
              {
                number: '01',
                title: 'Choose Your Course',
                description:
                  'Select a training program based on your interests and career goals.',
              },
              {
                number: '02',
                title: 'Learn the Fundamentals',
                description:
                  'Understand the essential concepts, platforms and tools.',
              },
              {
                number: '03',
                title: 'Develop Practical Skills',
                description:
                  'Work through relevant exercises and practical learning activities.',
              },
              {
                number: '04',
                title: 'Apply Your Knowledge',
                description:
                  'Use your skills to work on business tasks and real-world scenarios.',
              },
            ].map((step) => (
              <motion.div
                className="process-card"
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <span className="process-number">
                  {step.number}
                </span>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* COURSE ENQUIRY CTA */}
      <section className="cta-section section-padding">
        <div className="container">
          <div className="cta-card">

            <GraduationCap
              size={42}
              style={{ color: 'var(--cyan)', margin: '0 auto 18px' }}
            />

            <span className="section-tag">
              START LEARNING WITH US
            </span>

            <h2>
              Ready to Develop Your
              <span className="gradient-text">
                {' '}Professional Skills?
              </span>
            </h2>

            <p>
              Tell us which course interests you.
              Contact our team for course information,
              availability and enrollment details.
            </p>

            <Link to="/contact" className="btn-primary">
              Contact Us About Courses
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>
      </section>
    </>
  )
}

export default Courses
