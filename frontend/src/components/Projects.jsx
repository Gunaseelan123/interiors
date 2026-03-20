import { useState, useEffect } from 'react'
import api from '../services/api'

const Projects = () => {
  const [projectImages, setProjectImages] = useState([])

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await api.get('/categories/images/all')
      // Shuffle images for mixed display
      const shuffled = response.data.sort(() => Math.random() - 0.5)
      setProjectImages(shuffled)
    } catch (error) {
      console.error('Error fetching projects:', error)
      // Fallback to sample images
      setProjectImages([
        { imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80' },
        { imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80' },
        { imageUrl: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&q=80' },
        { imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80' },
        { imageUrl: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=600&q=80' },
        { imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80' },
      ])
    }
  }

  // Duplicate images for seamless infinite loop
  const duplicatedImages = projectImages.length > 0 
    ? [...projectImages, ...projectImages, ...projectImages]
    : []

  return (
    <section className="pt-16 pb-8 bg-background-secondary overflow-hidden">
      <div className="mb-8 px-4 reveal-up">
        <h2 className="text-3xl md:text-4xl font-bold text-text-heading text-center">
          Our Projects
        </h2>
        <p className="text-center mt-3 text-text-subheading text-base md:text-lg">
          A glimpse into the spaces we have transformed with custom interiors and woodwork.
        </p>
      </div>
      
      {duplicatedImages.length > 0 ? (
        <div className="relative w-full">
          <div className="flex animate-scroll-horizontal">
            {duplicatedImages.map((image, index) => {
              const imageUrl = image.imageUrl?.startsWith('http')
                ? image.imageUrl
                : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${image.imageUrl}`
              
              return (
                <div
                  key={index}
                  className="flex-shrink-0 mx-2 md:mx-4 w-[250px] md:w-[300px] items-center bg-num_bg rounded-2xl p-2 border border-primary/20 shadow-lg"
                >
                  <img
                    src={imageUrl}
                    alt={`Project ${index + 1}`}
                    className="w-full aspect-[1/1] md:h-64 lg:h-80 object-cover rounded-xl transition-transform duration-300 hover:scale-[1.02]"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400'
                    }}
                  />
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-text-description">
          Loading projects...
        </div>
      )}
    </section>
  )
}

export default Projects
