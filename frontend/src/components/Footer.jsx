import { CONTACT_INFO, SOCIAL_MEDIA } from '../config/constants'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa'

const socialItems = [
  {
    key: 'facebook',
    label: 'Facebook',
    href: SOCIAL_MEDIA.facebook,
    Icon: FaFacebookF,
  },
  {
    key: 'instagram',
    label: 'Instagram',
    href: SOCIAL_MEDIA.instagram,
    Icon: FaInstagram,
  },
  {
    key: 'twitter',
    label: 'Twitter',
    href: SOCIAL_MEDIA.twitter,
    Icon: FaTwitter,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: SOCIAL_MEDIA.linkedin,
    Icon: FaLinkedinIn,
  },
  {
    key: 'youtube',
    label: 'YouTube',
    href: SOCIAL_MEDIA.youtube,
    Icon: FaYoutube,
  },
]

const Footer = () => {
  const year = new Date().getFullYear()

  const addressLines = [
    CONTACT_INFO.address.street,
    CONTACT_INFO.address.area,
    `${CONTACT_INFO.address.city} ${CONTACT_INFO.address.pincode}`,
    `${CONTACT_INFO.address.state}, ${CONTACT_INFO.address.country}`,
  ].filter(Boolean)

  return (
    <footer className="relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(140deg, var(--gradient-footer-start), var(--gradient-footer-end)), url("https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?auto=format&fit=crop&w=1800&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 py-14 text-white">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="reveal-up">
            <div className="text-2xl font-bold tracking-wide">Ramakrishnan Interiors</div>
            <p className="mt-3 text-white/85 leading-relaxed">
              Crafting timeless interiors and woodworks with generations of expertise. Let&apos;s
              build a space that feels like home.
            </p>

            <div className="mt-6">
              <div className="text-sm font-semibold text-white/90">Follow us</div>
              <div className="mt-3 flex flex-wrap gap-3">
                {socialItems
                  .filter((item) => typeof item.href === 'string' && item.href.trim().length > 0)
                  .map(({ key, label, href, Icon }) => (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      title={label}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 hover:border-white/35 transition-colors text-white"
                    >
                      <Icon className="text-lg" />
                    </a>
                  ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 reveal-up reveal-delay-1">
            <div>
              <div className="flex items-center gap-2 text-lg font-bold text-white">
                <FiMapPin />
                Address
              </div>
              <div className="mt-3 text-white/85">
                {addressLines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-lg font-bold text-white">
                <FiPhone />
                Phone
              </div>
              <div className="mt-3 space-y-2">
                {CONTACT_INFO.phone.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 text-white/85 hover:text-white transition-colors"
                  >
                    <FiPhone className="text-sm text-white/90" />
                    <span>{phone}</span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-lg font-bold text-white">
                <FiMail />
                Email
              </div>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="mt-3 inline-flex items-center gap-2 text-white/85 hover:text-white transition-colors"
              >
                <FiMail className="text-sm text-white/90" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:pl-8 reveal-up reveal-delay-2">
            <div className="rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm p-6">
              <div className="text-lg font-bold text-white">Need a free consultation?</div>
              <p className="mt-2 text-white/85">
                Call us and we&apos;ll help you plan your interior project with clear guidance and
                pricing.
              </p>
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${CONTACT_INFO.phone?.[0]?.replace?.(/\s/g, '') ?? ''}`}
                  className="inline-flex items-center justify-center rounded-xl bg-white text-primary px-5 py-3 font-semibold hover:opacity-90 transition-opacity"
                >
                  Call now
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center justify-center rounded-xl bg-black/20 text-white px-5 py-3 font-semibold hover:bg-black/30 transition-colors border border-white/15"
                >
                  Email us
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/20 flex flex-col sm:flex-row gap-2 items-center justify-between text-sm text-white/80">
          <div>(c) {year} Ramakrishnan Interiors. All rights reserved.</div>
          <div className="text-center sm:text-right">Made with care in Salem.</div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

