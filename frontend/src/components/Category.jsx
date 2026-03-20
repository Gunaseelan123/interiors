import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import api from '../services/api'

const Category = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories')
      const categoriesData = response.data

      // Fetch images for each category and filter out empty ones
      const categoriesWithImages = await Promise.all(
        categoriesData.map(async (category) => {
          try {
            const imagesResponse = await api.get(`/categories/${category._id}/images`)
            const images = imagesResponse.data
            if (images && images.length > 0) {
              const firstImageUrl = images[0].imageUrl
              return {
                ...category,
                imageUrl: firstImageUrl.startsWith('http')
                  ? firstImageUrl
                  : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${firstImageUrl}`,
                hasImages: true,
              }
            }
            return { ...category, hasImages: false }
          } catch (error) {
            return { ...category, hasImages: false }
          }
        })
      )

      // Filter out categories with no images
      const filteredCategories = categoriesWithImages.filter(cat => cat.hasImages)
      setCategories(filteredCategories)
    } catch (error) {
      console.error('Error fetching categories:', error)
      setCategories([])
    } finally {
      setLoading(false)
    }
  }

  const handleCategoryClick = (categoryId) => {
    navigate(`/category/${categoryId}`)
  }

  if (loading) {
    return (
      <div className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center text-text-secondary">
          Loading categories...
        </div>
      </div>
    )
  }

  if (categories.length === 0) {
    return null
  }

  return (
    <section className="pt-16 px-4 texture-overlay">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8 reveal-up">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Top Category
          </h2>
          <button
            onClick={() => navigate('/categories')}
            className="font-semibold text-lg flex items-center gap-2 text-primary hover:gap-3 transition-all duration-300"
          >
            View All <FiArrowRight />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.slice(0, 8).map((category, index) => (
            <div
              key={category._id}
              onClick={() => handleCategoryClick(category._id)}
              className="group cursor-pointer relative overflow-hidden rounded-2xl shadow-lg border border-primary/20 transition-all duration-300 transform hover:-translate-y-1.5 hover:shadow-2xl reveal-up"
              style={{ animationDelay: `${0.05 * (index + 1)}s` }}
            >
              <div className="aspect-square relative">
                <img
                  src={category.imageUrl || 'https://via.placeholder.com/400'}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"></div>

                {/* Mobile: Name overlay bottom-left */}
                <div className="md:hidden absolute bottom-2 left-2">
                  <span className="text-white font-semibold uppercase text-sm drop-shadow-lg">
                    {category.name}
                  </span>
                </div>
              </div>

              {/* Desktop: Name below image */}
              <div className="hidden md:block p-3 bg-background-primary">
                <h3 className="font-semibold text-center text-primary tracking-wide">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Category
