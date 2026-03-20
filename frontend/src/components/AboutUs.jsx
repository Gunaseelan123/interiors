const AboutUs = () => {
  return (
    <section id="about-us" className="relative py-16 px-4 scroll-mt-20 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(160deg, var(--gradient-section-overlay-start), var(--gradient-section-overlay-end)), url("https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div
        className="pointer-events-none absolute top-12 left-10 w-32 h-32 rounded-full blur-3xl animate-float-soft"
        style={{ backgroundColor: 'var(--brand-accent)', opacity: 0.28 }}
      />
      <div
        className="pointer-events-none absolute bottom-8 right-10 w-36 h-36 rounded-full blur-3xl animate-float-soft"
        style={{ backgroundColor: 'var(--brand-primary)', opacity: 0.3 }}
      />

      <div className="relative max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-text-heading text-center mb-12 reveal-up">
          About Us
        </h2>

        <div className="max-w-5xl mx-auto px-6 reveal-up reveal-delay-1">
          <p className="text-text-description text-base md:text-lg leading-relaxed text-center">
            Blending three generations of fine woodworking with modern interior design, we create
            spaces that are both beautiful and deeply practical. Since 1997, our family has
            specialized in custom furniture, interiors, and detailed woodwork that bring warmth,
            character, and long-lasting quality to every home and business we touch.
          </p>
        </div>

        <div className="max-w-lg mx-auto mt-10 reveal-up reveal-delay-2">
          <div className="text-center glass-panel rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow">
            <div className="mb-6 relative">
              <div className="absolute inset-0 bg-primary/20 rounded-2xl transform rotate-3"></div>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80"
                alt="Founder"
                className="relative w-full h-64 md:h-80 rounded-2xl object-cover mx-auto shadow-xl"
              />
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-text-subheading mb-2">Founder</h3>
            <p className="text-text-subheading font-semibold mb-1">Ramakrishnan</p>
            <p className="text-text-description text-sm md:text-base">
              As born carpenters, we pour our passion and expertise into every project, ensuring
              exceptional quality and craftsmanship.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
