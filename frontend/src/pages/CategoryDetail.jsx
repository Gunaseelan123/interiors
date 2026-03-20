import { useState, useEffect } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import { FiArrowLeft, FiX } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import api from '../services/api'
import { BUSINESS_NAME, WHATSAPP_NUMBER, MOBILE_NUMBER } from '../config/constants'

const CategoryDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const [category, setCategory] = useState(null)
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(null)

  /* ================= FETCH ================= */

  useEffect(() => {
    fetchCategoryDetails()
  }, [id])

  const fetchCategoryDetails = async () => {
    try {
      const [categoryRes, imagesRes] = await Promise.all([
        api.get(`/categories/${id}`).catch(() => null),
        api.get(`/categories/${id}/images`).catch(() => null),
      ])

      if (categoryRes) setCategory(categoryRes.data)
      if (imagesRes) setImages(imagesRes.data)
    } catch (error) {
      console.error('Error fetching category details:', error)
    } finally {
      setLoading(false)
    }
  }

  /* ================= POPUP ================= */

  const openImagePopup = (image) => {
    const imageUrl = image.imageUrl.startsWith('http')
      ? image.imageUrl
      : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${image.imageUrl}`

    setSelectedImage({ ...image, fullUrl: imageUrl })
  }

  const closeImagePopup = () => setSelectedImage(null)

  /* ================= AUTO OPEN FROM LINK ================= */

  useEffect(() => {
    const imageId = searchParams.get('image')
    if (!imageId || images.length === 0) return

    const found = images.find(img => img._id === imageId)
    if (found) {
      openImagePopup(found)
    }
  }, [images, searchParams])

  /* ================= WHATSAPP ================= */

  const handleWhatsappShare = (image) => {
    const phone = WHATSAPP_NUMBER.replace(/\D/g, '')

    const deepLink = `${window.location.origin}/category/${id}?image=${image._id}`

    const message = `

Hi, I'm interested in this ${category?.name?.toLowerCase()} design.

Design ID: ${image.displayId}
Category: ${category?.name}

I'd like to know more about:
• Design concept & suitability
• Customization possibilities
• Process & next steps

Design link:${deepLink}`.trim()

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  /* ================= UI ================= */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-text-secondary">
          Loading...
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="min-h-screen pt-10 pb-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <button
              onClick={() => navigate('/categories')}
              className="mb-5 inline-flex items-center font-medium gap-2 hover:underline text-black"
            >
              <FiArrowLeft /> Back to Categories
            </button>
            <h1 className="text-4xl md:text-5xl font-bold text-primary">
              {category?.name || 'Category'}
            </h1>
          </div>

          {images.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-text-secondary">
                No images found in this category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {images.map((image) => {
                const imageUrl = image.imageUrl.startsWith('http')
                  ? image.imageUrl
                  : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${image.imageUrl}`

                return (
                  <div
                    key={image._id}
                    onClick={() => openImagePopup(image)}
                    className="relative rounded-[4px] overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer bg-gray-100"
                  >
                    <div className="aspect-[1/1.3] md:aspect-square bg-proj flex items-center justify-center">
                      <img
                        src={imageUrl}
                        alt={image.name || 'Category image'}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400'
                        }}
                      />
                      {/* Watermark Overlay - Always Visible */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center  pointer-events-none">
                        <div className="text-[#ffffffd0] uppercase text-[6px] md:text-sm font-semibold text-center px-2 drop-shadow-lg">
                          {BUSINESS_NAME}
                        </div>
                        <div className="text-[#ffffffd0] text-[6px] md:text-sm font-semibold mt-1 drop-shadow-lg">
                          {MOBILE_NUMBER}
                        </div>
                      </div>
                    </div>
                    {/* Image ID Badge */}
                    <div className="absolute top-2 left-2 text-white text-xs font-bold px-[4px] py-[2px] sm:px-2 sm:py-1 rounded bg-primary">
                      {image.displayId || `ID: ${image._id.toString().slice(-4)}`}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>


      {selectedImage && (
        <div
          className="fixed  inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={closeImagePopup}
        >
          <div className="relative  flex flex-col items-center justify-center w-full max-w-6xl max-h-[90vh]">
            <div className="relative ">
              <img
                src={selectedImage.fullUrl}
                alt="Preview"
                className="max-w-full max-h-[90vh] rounded-md object-contain border-2 border-primary"
                onClick={(e) => e.stopPropagation()}
              />


              {/* close button */}
              <button
                onClick={closeImagePopup}
                className="absolute top-4 right-4 text-white bg-black bg-opacity-50 rounded-full p-2"
              >
                <FiX size={22} />
              </button>



              {/* WATERMARK */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="text-[#ffffffd0] uppercase text-[8px] md:text-sm font-semibold text-center px-2 drop-shadow-lg">
                  {BUSINESS_NAME}
                </div>
                <div className="text-[#ffffffd0] text-[8px] md:text-sm font-semibold mt-1 drop-shadow-lg">
                  {MOBILE_NUMBER}
                </div>
              </div>

              {/* Image ID Badge */}
              <div className="absolute top-2 left-2 text-white text-xs font-bold px-2 py-1 rounded bg-primary">
                {selectedImage.displayId || `ID: ${selectedImage._id.toString().slice(-4)}`}
              </div>
            </div>

            {/* WHATSAPP BUTTON */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleWhatsappShare(selectedImage)
              }}
              className="mt-3 flex items-center gap-2 px-4 py-2 rounded-full text-white font-semibold bg-[#25D366] hover:bg-[#20BA5A] transition-colors"
            >
              <FaWhatsapp size={24} />
              To Know About It
            </button>
          </div>
        </div>
      )}

    </>
  )
}


export default CategoryDetail











