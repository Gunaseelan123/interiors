import { FiAward, FiClock, FiTool, FiUsers } from 'react-icons/fi'

const FEATURES = [
  {
    title: 'Three Generations of Craft',
    desc: 'A family legacy in carpentry and interiors, bringing deep experience to every detail.',
    Icon: FiAward,
  },
  {
    title: 'End-to-End Execution',
    desc: 'From design and materials to execution and handover, everything under one roof.',
    Icon: FiTool,
  },
  {
    title: 'On-Time Delivery',
    desc: 'Planned timelines, steady progress and clear updates until completion.',
    Icon: FiClock,
  },
  {
    title: 'Personalised Support',
    desc: 'Direct interaction with our core team for honest guidance and quick decisions.',
    Icon: FiUsers,
  },
]

const WhyChooseUs = () => {
  return (
    <section className="py-16 px-4 bg-background-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 reveal-up">
          <h2 className="text-3xl md:text-4xl font-bold text-text-heading">Why Choose Us</h2>
          <p className="mt-3 text-text-subheading text-base md:text-lg">
            Reasons homeowners and businesses trust Ramakrishnan Interiors &amp; Woodworks.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ title, desc, Icon }, index) => (
            <div
              key={title}
              className="section-surface p-6 flex flex-col items-start transition-all duration-300 hover:-translate-y-2 reveal-up"
              style={{ animationDelay: `${0.08 * (index + 1)}s` }}
            >
              <div className="w-12 h-12 rounded-xl rich-gradient flex items-center justify-center mb-4 shadow-md">
                <Icon className="text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-text-subheading mb-2">{title}</h3>
              <p className="text-sm md:text-base text-text-description leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs


