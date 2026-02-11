/**
 * Our Process Page — 4-step vertical timeline.
 */
import { useEffect, useRef } from 'react'
import './Process.css'

const STEPS = [
  {
    number: '01',
    title: 'Consultation',
    description:
      'Every project begins with listening. We sit down with you to understand your vision, lifestyle, site conditions, and aspirations — translating ideas into a clear architectural brief.',
    icon: '◇',
  },
  {
    number: '02',
    title: 'Planning & Design',
    description:
      'Our design team develops detailed plans, elevations, and 3D visualisations. We consider vastu principles, natural light, ventilation, and spatial flow to create spaces that feel right.',
    icon: '△',
  },
  {
    number: '03',
    title: 'Construction',
    description:
      'With approved designs in hand, our construction team brings the vision to life. We manage every detail — materials, timelines, quality checks — so you don\'t have to.',
    icon: '□',
  },
  {
    number: '04',
    title: 'Handover',
    description:
      'The final walkthrough is our favourite moment. We hand you the keys to a finished space that exceeds expectations, backed by our commitment to lasting quality.',
    icon: '○',
  },
]

export default function Process() {
  const stepsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.2 }
    )

    stepsRef.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="process-page page-enter">
      {/* Header */}
      <header className="process-page__header">
        <div className="container">
          <span className="section-label">How We Work</span>
          <h1>Our Process</h1>
          <p className="process-page__subtitle">
            From the first conversation to the final handover — a clear,
            transparent journey designed around trust.
          </p>
        </div>
      </header>

      {/* Timeline */}
      <section className="section">
        <div className="container">
          <div className="process-timeline">
            {STEPS.map((step, idx) => (
              <div
                key={step.number}
                className="process-step fade-in"
                ref={(el) => (stepsRef.current[idx] = el)}
              >
                <div className="process-step__marker">
                  <span className="process-step__icon">{step.icon}</span>
                  {idx < STEPS.length - 1 && (
                    <div className="process-step__line" />
                  )}
                </div>
                <div className="process-step__content">
                  <span className="process-step__number">{step.number}</span>
                  <h3 className="process-step__title">{step.title}</h3>
                  <p className="process-step__desc">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing statement */}
      <section className="section process-closing">
        <div className="container">
          <div className="process-closing__inner">
            <h2>Simplicity Is Our Strength</h2>
            <p>
              We don't believe in unnecessary complexity. Our process is
              designed to be as clear and calm as the spaces we create.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
