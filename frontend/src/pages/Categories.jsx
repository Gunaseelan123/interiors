import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import api from '../services/api'

const Categories = () => {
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
      
      // Fetch first image for each category and filter out empty ones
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
      // Fallback to sample data
      setCategories([
        { _id: '1', name: 'Sofa', imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80' },
        { _id: '2', name: 'Wardrobe', imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80' },
        { _id: '3', name: 'Kitchen Dining', imageUrl: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80' },
        { _id: '4', name: 'Bedroom', imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80' },
        { _id: '5', name: 'Living Room', imageUrl: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80' },
        { _id: '6', name: 'Office', imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80' },
        { _id: '7', name: 'Others', imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleCategoryClick = (categoryId) => {
    navigate(`/category/${categoryId}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Loading categories...</div>
      </div>
    )
  }

  return (
    <div className=" py-10 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="text-primary hover:underline mb-4 inline-flex items-center gap-2"
          >
            <FiArrowLeft /> Back to Home
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-primary">All Categories</h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <div
              key={category._id}
              onClick={() => handleCategoryClick(category._id)}
              className="group cursor-pointer relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="aspect-square relative">
                <img
                  src={category.imageUrl || 'https://via.placeholder.com/400'}
                  alt={category.name}
                  className="w-full h-full object-fill"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                <div className="md:hidden absolute bottom-2 left-2">
                  <span className="text-white font-semibold uppercase text-sm drop-shadow-lg">
                    {category.name}
                  </span>
                </div>
              </div>
              
              <div className="hidden md:block p-3 bg-white">
                <h3 className="text-primary font-semibold text-center">{category.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Categories

