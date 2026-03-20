import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE, CONTACT_INFO } from '../config/constants'
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi"
import { FaWhatsapp } from "react-icons/fa"


const ContactUs = () => {
  const handleContactClick = () => {
    const message = encodeURIComponent(WHATSAPP_MESSAGE)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank')
  }

  return (
    <section id="contact-us" className="py-16 px-4 scroll-mt-20 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(120deg, var(--gradient-hero-start), var(--gradient-hero-end)), url("https://images.unsplash.com/photo-1616594039964-3f8f0a45f8f0?auto=format&fit=crop&w=1800&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 glass-panel rounded-3xl p-6 md:p-10">
          <h2 className="text-3xl md:text-4xl font-bold text-text-heading text-center mb-3 reveal-up">
            Contact Us
          </h2>
          <p className="text-center text-text-subheading mb-10 reveal-up reveal-delay-1">
            Visit us, call us, or message us for a free consultation on your project.
          </p>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Map */}
            <div className="w-full h-64 md:h-96 rounded-2xl overflow-hidden shadow-xl border border-white/40 reveal-up">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.1528254426757!2d78.11001521069369!3d11.6835795417586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf112097d61a5%3A0xa5056833256a7db4!2sRamakrishnan%20Interiors%20%26%20Woodworks!5e0!3m2!1sen!2sin!4v1766635139584!5m2!1sen!2sin"


                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              ></iframe>
            </div>

            {/* Contact Information */}
            <div className="flex flex-col justify-center space-y-6 reveal-up reveal-delay-1">

              <div className="section-surface p-4 md:p-5">
                <h3 className="text-xl md:text-2xl font-bold text-text-subheading mb-3 flex items-center gap-2">
                  <FiMapPin className="text-primary" />
                  Location
                </h3>
                <p className="text-text-description text-base md:text-lg">
                  {CONTACT_INFO.address.street},<br />
                  {CONTACT_INFO.address.area},<br />
                  {CONTACT_INFO.address.city} {CONTACT_INFO.address.pincode},<br />
                  {CONTACT_INFO.address.state}, {CONTACT_INFO.address.country}
                </p>
              </div>

              <div className="section-surface p-4 md:p-5">
                <h3 className="text-xl md:text-2xl font-bold text-text-subheading mb-3 flex items-center gap-2">
                  <FiPhone className="text-primary" />
                  Phone
                </h3>
                <div className="space-y-2">
                  {CONTACT_INFO.phone.map((phone, index) => (
                    <a
                      key={index}
                      href={`tel:${phone.replace(/\s/g, '')}`}
                      className="flex items-center gap-2 text-text-description text-base md:text-lg hover:text-primary transition-colors"
                    >
                      <FiPhone className="text-sm text-primary" />
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="section-surface p-4 md:p-5">
                <h3 className="text-xl md:text-2xl font-bold text-text-subheading mb-3 flex items-center gap-2">
                  <FiMail className="text-primary" />
                  Email
                </h3>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-2 text-text-description text-base md:text-lg hover:text-primary transition-colors"
                >
                  <FiMail className="text-sm text-primary" />
                  {CONTACT_INFO.email}
                </a>
              </div>

              <button
                onClick={handleContactClick}
                className="flex items-center justify-center gap-3 rich-gradient text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.01] shadow-xl w-full md:w-auto"
              >
                <FaWhatsapp className="text-[18px] sm:text-2xl" />
                BOOK A FREE CONSULTATION
              </button>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactUs
