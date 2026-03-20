import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FiMenu, FiX, FiPhone } from 'react-icons/fi'
import { MOBILE_NUMBER } from '../config/constants'

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    setIsAdmin(!!token)
  }, [location])

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true
    if (path !== '/' && location.pathname.startsWith(path)) return true
    return false
  }

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      window.location.href = '/'
      setTimeout(() => {
        const element = document.getElementById(sectionId)
        if (element) {
          const headerHeight = 80 // Approximate header height
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
          const offsetPosition = elementPosition - headerHeight
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          })
        }
      }, 100)
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        const headerHeight = 80 // Approximate header height
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
        const offsetPosition = elementPosition - headerHeight
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        })
      }
    }
    setMobileMenuOpen(false)
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="text-2xl md:text-3xl font-bold text-primary">
              Ramakrishnan Interiors
            </div>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-primary"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                if (location.pathname === '/') {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                } else {
                  window.location.href = '/'
                }
              }}
              className={`transition-colors text-[18px] font-medium ${
                isActive('/') ? 'font-semibold text-primary' : 'text-text-primary'
              }`}
            >
              Home
            </a>
            <button
              onClick={() => scrollToSection('about-us')}
              className={`transition-colors text-[18px] font-medium ${
                isActive('/about') ? 'font-semibold text-primary' : 'text-text-primary'
              }`}
            >
              About Us
            </button>
            <button
              onClick={() => scrollToSection('contact-us')}
              className={`transition-colors text-[18px] font-medium ${
                isActive('/contact') ? 'font-semibold text-primary' : 'text-text-primary'
              }`}
            >
              Contact Us
            </button>
            {/* <button
              onClick={() => scrollToSection('find-design')}
              className={`transition-colors text-[18px] font-medium ${
                isActive('/find-design') ? 'font-semibold text-primary' : 'text-text-primary'
              }`}
            >
              Find Your Design
            </button> */}
            {isAdmin ? (
              <Link
                to="/admin/dashboard"
                className="transition-colors text-[18px] font-medium text-text-primary hover:text-primary"
              >
                Admin Panel
              </Link>
            ) : (
              <Link
                to="/admin/login"
                className="transition-colors text-[18px] font-medium text-text-primary hover:text-primary"
              >
                Admin Login
              </Link>
            )}
            <a
              href={`tel:${MOBILE_NUMBER.replace(/\s/g, '')}`}
              className="flex items-center gap-2 text-[20px] font-bold hover:opacity-80 transition-opacity text-primary"
            >
              <FiPhone className='text-[25px] '/>
              <span>{MOBILE_NUMBER}</span>
            </a>
          </nav>
        </div>

        {/* Mobile Menu - Slides from Right */}
        <div
          className={`md:hidden fixed top-0 right-0 h-full w-64 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex justify-between items-center p-4 border-b">
            <span className="font-bold text-primary">Menu</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-text-primary"
            >
              <FiX size={24} />
            </button>
          </div>
          <nav className="flex flex-col p-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                setMobileMenuOpen(false)
                if (location.pathname === '/') {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                } else {
                  window.location.href = '/'
                }
              }}
              className={`py-3 transition-colors text-[17px] font-semibold ${
                isActive('/') ? 'text-primary' : 'text-text-primary'
              }`}
            >
              Home
            </a>
            <button
              onClick={() => scrollToSection('about-us')}
              className="text-left py-3 transition-colors text-[17px] font-semibold text-text-primary"
            >
              About Us
            </button>
            <button
              onClick={() => scrollToSection('contact-us')}
              className="text-left py-3 transition-colors text-[17px] font-semibold text-text-primary"
            >
              Contact Us
            </button>
            {/* <button
              onClick={() => scrollToSection('find-design')}
              className="text-left py-3 transition-colors text-[17px] font-semibold text-text-primary"
            >
              Find Your Design
            </button> */}
            {isAdmin ? (
              <Link
                to="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="text-left py-3 transition-colors text-[17px] font-semibold text-text-primary"
              >
                Admin Panel
              </Link>
            ) : (
              <Link
                to="/admin/login"
                onClick={() => setMobileMenuOpen(false)}
                className="text-left py-3 transition-colors text-[17px] font-semibold text-text-primary"
              >
                Admin Login
              </Link>
            )}
            <a
              href={`tel:${MOBILE_NUMBER.replace(/\s/g, '')}`}
              className="flex items-center justify-center gap-2 font-semibold py-3 bg-num_bg rounded-xl mt-5 text-primary"
            >
              <FiPhone className='text-primary text-[20px] '/>
              <span className='text-[17px] font-bold'>{MOBILE_NUMBER}</span>
            </a>
          </nav>
        </div>

        {/* Overlay when menu is open */}
        {mobileMenuOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </div>
    </header>
  )
}

export default Header
