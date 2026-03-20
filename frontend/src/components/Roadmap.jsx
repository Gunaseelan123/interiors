import { FaClipboardCheck, FaDraftingCompass, FaHandshake, FaRulerCombined, FaTools } from 'react-icons/fa'

const STEPS = [
  {
    title: 'Consultation & Site Visit',
    subtitle: 'We visit your space, take measurements, and understand your requirements.',
    Icon: FaRulerCombined,
  },
  {
    title: 'Design & Planning',
    subtitle: 'We create layouts, 3D views, and finalize the project scope with you.',
    Icon: FaDraftingCompass,
  },
  {
    title: 'Material Selection',
    subtitle: 'We help you choose boards, laminates, colors, and hardware that match your style.',
    Icon: FaClipboardCheck,
  },
  {
    title: 'Execution & Installation',
    subtitle: 'Our team handles production, on-site installation, and quality finishing.',
    Icon: FaTools,
  },
  {
    title: 'Final Handover',
    subtitle: 'We complete final checks and hand over a clean, ready-to-use space.',
    Icon: FaHandshake,
  },
]

const Roadmap = () => {
  return (
    <section className="py-16 px-4 texture-overlay">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 reveal-up">
          <h2 className="text-3xl md:text-4xl font-bold text-text-heading">How We Work</h2>
          <p className="mt-3 text-text-subheading text-base md:text-lg">
            A clear, transparent journey from consultation to final handover.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {STEPS.map((step, index) => (
              <div
                key={step.title}
                className="section-surface p-5 flex flex-col items-center text-center reveal-up"
                style={{ animationDelay: `${0.06 * (index + 1)}s` }}
              >
                <div>
                  <div className="w-24 h-24 md:w-28 md:h-28 rounded-full rich-gradient text-white flex items-center justify-center shadow-xl animate-float-soft">
                    <step.Icon className="text-3xl" />
                  </div>
                </div>

                <div className="mt-7 max-w-xs">
                  <div className="text-sm font-semibold text-text-subheading tracking-wide uppercase">
                    {step.title}
                  </div>
                  <p className="mt-2 text-sm md:text-base text-text-description">{step.subtitle}</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}

export default Roadmap
