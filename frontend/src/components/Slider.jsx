import { useState, useEffect } from 'react'
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../config/constants'
import api from '../services/api'

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [heroHeading, setHeroHeading] = useState('Crafting Excellence in Interiors & Woodworks')
  const [images, setImages] = useState([
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920&q=80',
    'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1920&q=80',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1920&q=80',
  ])

  useEffect(() => {
    fetchHeroData()
  }, [])

  const fetchHeroData = async () => {
    try {
      const [headingRes, imagesRes] = await Promise.all([
        api.get('/settings/heroHeading').catch(() => null),
        api.get('/settings/heroImages').catch(() => null),
      ])

      if (headingRes?.data?.value) {
        setHeroHeading(headingRes.data.value)
      }

      if (imagesRes?.data?.value) {
        const imageArray = Array.isArray(imagesRes.data.value) 
          ? imagesRes.data.value 
          : JSON.parse(imagesRes.data.value || '[]')
        if (imageArray.length > 0) {
          // Handle both old format (strings) and new format (objects with url and publicId)
          const imageUrls = imageArray.map(img => {
            if (typeof img === 'string') {
              return img
            }
            return img.url || img
          })
          setImages(imageUrls)
        }
      }
    } catch (error) {
      console.error('Error fetching hero data:', error)
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [images.length])

  const handleContactClick = () => {
    const message = encodeURIComponent(WHATSAPP_MESSAGE)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank')
  }

  return (
    <section className="relative min-h-screen overflow-hidden">
      {images.map((image, index) => {
        const imageUrl = typeof image === 'string' ? image : (image.url || image)
        return (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
              src={imageUrl}
            alt={`Slide ${index + 1}`}
            className={`w-full h-screen object-cover ${
              index === currentIndex ? 'hero-image-motion' : ''
            }`}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to bottom right, var(--gradient-hero-start), var(--gradient-hero-mid), var(--gradient-hero-end))',
            }}
          ></div>
        </div>
        )
      })}

      <div
        className="pointer-events-none absolute -top-12 -left-10 h-64 w-64 rounded-full blur-3xl animate-float-soft"
        style={{ backgroundColor: 'var(--brand-accent)', opacity: 0.3 }}
      />
      <div
        className="pointer-events-none absolute bottom-8 right-0 h-72 w-72 rounded-full blur-3xl animate-float-soft"
        style={{ backgroundColor: 'var(--brand-primary)', opacity: 0.4 }}
      />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-5xl">
          <div className="inline-flex items-center rounded-full border border-white/35 bg-white/15 px-4 py-1.5 text-sm text-white/95 backdrop-blur-sm reveal-up">
            Crafted Interiors Since 1997
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl lg:text-7xl font-bold text-white drop-shadow-lg reveal-up reveal-delay-1">
            {heroHeading}
          </h1>
          <p className="mt-5 text-base md:text-xl text-white/90 max-w-3xl mx-auto reveal-up reveal-delay-2">
            Custom interiors, woodworks, and installation by an experienced family team focused on quality and timely delivery.
          </p>
          <button
            onClick={handleContactClick}
            className="mt-8 rich-gradient text-white px-8 py-4 rounded-xl text-lg md:text-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 shadow-2xl animate-pulse-glow"
          >
            GET FREE QUOTE
          </button>
        </div>
      </div>
    </section>
  )
}

export default Slider
