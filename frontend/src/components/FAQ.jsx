import { useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'

const QUESTIONS = [
  {
    q: 'How does the interior process start?',
    a: 'We begin with a site visit where we measure your space, understand your lifestyle and budget, and note all requirements.',
  },
  {
    q: 'Do you charge for the site visit or planning?',
    a: 'Basic site visit and initial planning discussion are usually complimentary. Detailed drawings and 3D views are shared once the project is confirmed.',
  },
  {
    q: 'Can I choose materials and finishes?',
    a: 'Yes. During the material selection stage we show you boards, laminates, colors, hardware and finishes, and guide you to the best options for durability and look.',
  },
  {
    q: 'How long will my project take?',
    a: 'Timelines depend on size, but a typical modular interior project takes 4-8 weeks from confirmation to final handover, including production and installation.',
  },
  {
    q: 'Do you provide warranty or after-sales support?',
    a: 'We stand behind our workmanship and materials. Any genuine issues after handover are inspected and addressed as per our service and warranty terms.',
  },
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index))
  }

  return (
    <section className="bg-background-primary py-16 px-4 texture-overlay">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 reveal-up">
          <h2 className="text-3xl md:text-4xl font-bold text-text-heading">FAQs About Our Process</h2>
          <p className="mt-3 text-text-subheading text-base md:text-lg">
            Clear answers to common questions from site visit to handover.
          </p>
        </div>

        <div className="space-y-3">
          {QUESTIONS.map((item, index) => {
            const isOpen = index === openIndex
            return (
              <div
                key={item.q}
                className="border border-primary/20 rounded-2xl bg-white/95 shadow-sm overflow-hidden reveal-up"
                style={{ animationDelay: `${0.06 * (index + 1)}s` }}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between px-4 md:px-6 py-4 md:py-5 text-left hover:bg-num_bg transition-colors"
                >
                  <span className="font-semibold text-text-subheading text-sm md:text-base">
                    {item.q}
                  </span>
                  <FiChevronDown
                    className={`ml-3 text-primary transition-transform ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 md:px-6 pb-4 md:pb-5 text-sm md:text-base text-text-description border-t border-primary/10">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQ
