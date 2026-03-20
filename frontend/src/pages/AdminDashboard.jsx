import { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { FiEdit2, FiTrash2, FiDownload, FiX, FiArrowLeft, FiMenu } from 'react-icons/fi'
import { HiOutlinePhotograph } from 'react-icons/hi'
import api from '../services/api'
import jsPDF from 'jspdf'

const AdminDashboard = () => {
    const [categories, setCategories] = useState([])
    const [selectedCategory, setSelectedCategory] = useState('')
    const [images, setImages] = useState([])
    const [loading, setLoading] = useState(false)
    const [showModal, setShowModal] = useState(false)
    const [editingCategory, setEditingCategory] = useState(null)
    const [editCategoryName, setEditCategoryName] = useState('')
    const [editCategoryDesc, setEditCategoryDesc] = useState('')
    const [editIdPrefix, setEditIdPrefix] = useState('')
    const [isDragging, setIsDragging] = useState(false)
    const [heroHeading, setHeroHeading] = useState('')
    const [heroImages, setHeroImages] = useState([])
    const [showHeroModal, setShowHeroModal] = useState(false)
    const [showHeroImagesModal, setShowHeroImagesModal] = useState(false)
    const [showBottomMenu, setShowBottomMenu] = useState(false)
    const heroImageInputRef = useRef(null)
    const fileInputRef = useRef(null)
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem('adminToken')
        if (!token) {
            navigate('/admin/login')
            return
        }
        fetchCategories()
        fetchHeroHeading()
        fetchHeroImages()
    }, [navigate])

    useEffect(() => {
        if (selectedCategory) {
            fetchImages()
        }
    }, [selectedCategory, editIdPrefix])



    // new
    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories')
            const sortedCategories = response.data.sort((a, b) => {
                if (a.name === 'Others') return 1
                if (b.name === 'Others') return -1
                return a.name.localeCompare(b.name)
            })

            setCategories(sortedCategories)

            // 🔥 restore previously selected category
            const savedCategoryId = localStorage.getItem('selectedCategoryId')

            if (savedCategoryId) {
                const exists = sortedCategories.find(cat => cat._id === savedCategoryId)
                if (exists) {
                    setSelectedCategory(savedCategoryId)
                    return
                }
            }

            // fallback (only if nothing saved / deleted)
            if (sortedCategories.length > 0) {
                setSelectedCategory(sortedCategories[0]._id)
            }
        } catch (error) {
            console.error('Error fetching categories:', error)
        }
    }




    const fetchImages = async () => {
        if (!selectedCategory) return
        try {
            const response = await api.get(`/categories/${selectedCategory}/images`)
            const sortedImages = response.data.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
            setImages(sortedImages)
        } catch (error) {
            console.error('Error fetching images:', error)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('adminToken')
        localStorage.removeItem('adminUser')
        navigate('/admin/login')
    }

    const openAddModal = () => {
        setEditingCategory(null)
        setEditCategoryName('')
        setEditCategoryDesc('')
        setEditIdPrefix('')
        setShowModal(true)
    }

    const openEditModal = (category) => {
        setEditingCategory(category)
        setEditCategoryName(category.name)
        setEditCategoryDesc(category.description || '')
        setEditIdPrefix(category.idPrefix || '')
        setShowModal(true)
    }

    const closeModal = () => {
        setShowModal(false)
        setEditingCategory(null)
        setEditCategoryName('')
        setEditCategoryDesc('')
        setEditIdPrefix('')
    }




    // new
    const [categoryError, setCategoryError] = useState('')


    const validateCategory = ({ name, idPrefix, excludeId = null }) => {
        const nameExists = categories.some(cat =>
            (!excludeId || cat._id !== excludeId) &&
            cat.name.trim().toLowerCase() === name.trim().toLowerCase()
        )

        if (nameExists) return 'Category name already exists'

        const prefixExists = categories.some(cat =>
            (!excludeId || cat._id !== excludeId) &&
            cat.idPrefix?.trim().toUpperCase() === idPrefix.trim().toUpperCase()
        )

        if (prefixExists) return 'ID Prefix already exists'

        return ''
    }



    const handleCreateCategory = async (e) => {
        e.preventDefault()
        setCategoryError('')

        if (!editCategoryName.trim()) {
            setCategoryError('Category name is required')
            return
        }

        if (!editIdPrefix.trim()) {
            setCategoryError('ID Prefix is required')
            return
        }

        const errorMsg = validateCategory({
            name: editCategoryName,
            idPrefix: editIdPrefix,
        })

        if (errorMsg) {
            setCategoryError(errorMsg)
            return
        }

        setLoading(true)
        try {
            await api.post('/categories', {
                name: editCategoryName.trim(),
                description: editCategoryDesc,
                idPrefix: editIdPrefix.trim().toUpperCase(),
            })
            closeModal()
            fetchCategories()
        } catch (error) {
            setCategoryError(error.response?.data?.message || 'Failed to create category')
        } finally {
            setLoading(false)
        }
    }




    const handleEditCategory = async (e) => {
        e.preventDefault()
        setCategoryError('')

        if (!editCategoryName.trim()) {
            setCategoryError('Category name is required')
            return
        }

        if (!editIdPrefix.trim()) {
            setCategoryError('ID Prefix is required')
            return
        }

        const errorMsg = validateCategory({
            name: editCategoryName,
            idPrefix: editIdPrefix,
            excludeId: editingCategory._id,
        })

        if (errorMsg) {
            setCategoryError(errorMsg)
            return
        }

        setLoading(true)
        try {
            await api.put(`/categories/${editingCategory._id}`, {
                name: editCategoryName.trim(),
                description: editCategoryDesc,
                idPrefix: editIdPrefix.trim().toUpperCase(),
            })
            closeModal()
            fetchCategories()
        } catch (error) {
            setCategoryError(error.response?.data?.message || 'Failed to update category')
        } finally {
            setLoading(false)
        }
    }





    const handleDeleteCategory = async (categoryId) => {
        // if (!confirm('Are you sure? This will delete the category and all its images!')) return

        setLoading(true)
        try {
            await api.delete(`/categories/${categoryId}`)
            if (selectedCategory === categoryId) {
                setSelectedCategory('')
                setImages([])
            }
            fetchCategories()
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete category')
        } finally {
            setLoading(false)
        }
    }

    const handleDragOver = (e) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        setIsDragging(false)
        const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'))
        if (files.length > 0 && selectedCategory) {
            handleFileUpload(files)
        } else if (!selectedCategory) {
            alert('Please select a category first')
        }
    }

    const handleFileInput = (e) => {
        const files = Array.from(e.target.files)
        if (files.length > 0) {
            handleFileUpload(files)
        }
    }

    const handleFileUpload = async (files) => {
        if (!selectedCategory) {
            alert('Please select a category first')
            return
        }

        setLoading(true)
        try {
            const uploadPromises = files.map(file => {
                const formData = new FormData()
                formData.append('image', file)
                formData.append('categoryId', selectedCategory)
                formData.append('name', file.name)
                return api.post('/images', formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                })
            })

            await Promise.all(uploadPromises)
            fetchImages()
            if (fileInputRef.current) {
                fileInputRef.current.value = ''
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to upload images')
        } finally {
            setLoading(false)
        }
    }

    const handleDeleteImage = async (imageId) => {
        try {
            await api.delete(`/images/${imageId}`)
            fetchImages()
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete image')
        }
    }


    const fetchHeroHeading = async () => {
        try {
            const response = await api.get('/settings/heroHeading')
            if (response.data && response.data.value) {
                setHeroHeading(response.data.value)
            } else {
                setHeroHeading('Crafting Excellence in Interiors & Woodworks')
            }
        } catch (error) {
            console.error('Error fetching hero heading:', error)
            setHeroHeading('Crafting Excellence in Interiors & Woodworks')
        }
    }

    const fetchHeroImages = async () => {
        try {
            const response = await api.get('/settings/heroImages')
            if (response.data && response.data.value) {
                const imageArray = Array.isArray(response.data.value) 
                    ? response.data.value 
                    : JSON.parse(response.data.value || '[]')
                
                // Handle both old format (strings) and new format (objects)
                const formattedImages = imageArray.map(img => {
                    if (typeof img === 'string') {
                        return { url: img, publicId: null }
                    }
                    return img
                })
                
                setHeroImages(formattedImages.length > 0 ? formattedImages : [
                    { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80', publicId: null },
                    { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920&q=80', publicId: null },
                    { url: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1920&q=80', publicId: null },
                    { url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1920&q=80', publicId: null },
                ])
            } else {
                setHeroImages([
                    { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80', publicId: null },
                    { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920&q=80', publicId: null },
                    { url: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1920&q=80', publicId: null },
                    { url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1920&q=80', publicId: null },
                ])
            }
        } catch (error) {
            console.error('Error fetching hero images:', error)
            setHeroImages([
                { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80', publicId: null },
                { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920&q=80', publicId: null },
                { url: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1920&q=80', publicId: null },
                { url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1920&q=80', publicId: null },
            ])
        }
    }

    const handleSaveHeroHeading = async () => {
        setLoading(true)
        try {
            await api.post('/settings', {
                key: 'heroHeading',
                value: heroHeading,
            })
            setShowHeroModal(false)
            alert('Hero heading updated successfully!')
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to update hero heading')
        } finally {
            setLoading(false)
        }
    }

    const handleHeroImageUpload = async (e) => {
        const files = Array.from(e.target.files)
        if (files.length === 0) return

        setLoading(true)
        try {
            const formData = new FormData()
            files.forEach(file => {
                formData.append('images', file)
            })

            const response = await api.post('/settings/hero-images/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            })

            if (response.data && response.data.images) {
                // Ensure format is consistent
                const formattedImages = response.data.images.map(img => {
                    if (typeof img === 'string') {
                        return { url: img, publicId: null }
                    }
                    return img
                })
                setHeroImages(formattedImages)
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to upload images')
        } finally {
            setLoading(false)
            if (heroImageInputRef.current) {
                heroImageInputRef.current.value = ''
            }
        }
    }

    const handleRemoveHeroImage = async (index) => {
        if (heroImages.length > 1) {
            setLoading(true)
            try {
                // Call delete endpoint which handles Cloudinary deletion
                const response = await api.delete(`/settings/hero-images/${index}`)
                
                if (response.data && response.data.images) {
                    // Ensure format is consistent
                    const formattedImages = response.data.images.map(img => {
                        if (typeof img === 'string') {
                            return { url: img, publicId: null }
                        }
                        return img
                    })
                    setHeroImages(formattedImages)
                }
            } catch (error) {
                alert(error.response?.data?.message || 'Failed to remove image')
            } finally {
                setLoading(false)
            }
        } else {
            alert('At least one image is required')
        }
    }

    const handleSaveHeroImages = async () => {
        setLoading(true)
        try {
            await api.post('/settings', {
                key: 'heroImages',
                value: JSON.stringify(heroImages),
            })
            setShowHeroImagesModal(false)
            alert('Hero images updated successfully!')
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to update hero images')
        } finally {
            setLoading(false)
        }
    }

    const handleDownloadPDF = async () => {
        if (!selectedCategory || images.length === 0) {
            alert('No images to download')
            return
        }

        const category = categories.find(cat => cat._id === selectedCategory)
        const pdf = new jsPDF('p', 'mm', 'a4')
        const pageWidth = pdf.internal.pageSize.getWidth()
        const pageHeight = pdf.internal.pageSize.getHeight()
        const margin = 10
        const imagesPerRow = 2
        const imagesPerCol = 4
        const imgWidth = (pageWidth - margin * (imagesPerRow + 1)) / imagesPerRow
        const imgHeight = (pageHeight - margin * (imagesPerCol + 1) - 20) / imagesPerCol // 20 for ID text

        setLoading(true)
        try {
            let currentPage = 0
            let imageIndex = 0

            for (let i = 0; i < images.length; i++) {
                const image = images[i]
                // const imageUrl = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${image.imageUrl}`

                const imageUrl = image.imageUrl.startsWith('http')
                    ? image.imageUrl
                    : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${image.imageUrl}`



                // Calculate position in grid
                const row = Math.floor(imageIndex % (imagesPerRow * imagesPerCol) / imagesPerRow)
                const col = imageIndex % imagesPerRow

                // Add new page if needed
                if (imageIndex % (imagesPerRow * imagesPerCol) === 0 && imageIndex > 0) {
                    pdf.addPage()
                    currentPage++
                }

                const x = margin + col * (imgWidth + margin)
                const y = margin + row * (imgHeight + margin + 5) + 5 // 5 for ID text

                // Load and add image
                const img = new window.Image()
                img.crossOrigin = 'anonymous'

                await new Promise((resolve, reject) => {
                    img.onload = () => {
                        try {
                            // Scale image to fit grid cell
                            const scale = Math.min(imgWidth / img.width, imgHeight / img.height)
                            const finalWidth = img.width * scale
                            const finalHeight = img.height * scale
                            const xOffset = x + (imgWidth - finalWidth) / 2
                            const yOffset = y

                            pdf.addImage(imageUrl, 'JPEG', xOffset, yOffset, finalWidth, finalHeight)

                            // Add ID text below image
                            pdf.setFontSize(8)
                            pdf.setTextColor(0, 0, 0)
                            pdf.text(image.displayId || `ID: ${i + 1}`, x + imgWidth / 2, y + finalHeight + 3, {
                                align: 'center',
                            })

                            resolve()
                        } catch (error) {
                            reject(error)
                        }
                    }
                    img.onerror = () => resolve() // Skip failed images
                    img.src = imageUrl
                })

                imageIndex++
            }

            pdf.save(`${category?.name || 'images'}-${new Date().getTime()}.pdf`)
        } catch (error) {
            console.error('Error generating PDF:', error)
            alert('Failed to generate PDF. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 pb-24 md:pb-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-4">
                        <Link
                            to="/"
                            className="flex items-center gap-2 text-text-primary hover:text-primary transition-colors"
                        >
                            <FiArrowLeft size={20} />
                            <span className="hidden md:inline text-sm font-medium">Back to Home</span>
                        </Link>
                        <h1 className="text-2xl md:text-3xl font-bold text-primary">Admin Dashboard</h1>
                    </div>
                    {/* Desktop Menu */}
                    <div className="hidden md:flex gap-3">
                        <button
                            onClick={() => setShowHeroModal(true)}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
                        >
                            Edit Hero Heading
                        </button>
                        <button
                            onClick={() => setShowHeroImagesModal(true)}
                            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center gap-2"
                        >
                            Edit Hero Images
                        </button>
                    <button
                        onClick={handleLogout}
                        className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 flex items-center gap-2"
                    >
                        Logout
                        </button>
                    </div>
                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setShowBottomMenu(true)}
                        className="md:hidden bg-primary text-white p-3 rounded-lg hover:bg-[#6d5632]"
                        aria-label="Open menu"
                    >
                        <FiMenu size={24} />
                    </button>
                </div>

                <div className="grid md:grid-cols-4 gap-6">
                    {/* Categories Section */}
                    <div className="md:col-span-1">
                        <div className="bg-white rounded-lg shadow-lg p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-bold text-primary">Categories</h2>
                                <button
                                    onClick={openAddModal}
                                    className="bg-primary text-white px-3 py-1 rounded-lg text-sm hover:bg-[#6d5632] flex items-center gap-1"
                                >
                                    <span>+</span> Add
                                </button>
                            </div>

                            <div className="space-y-2 max-h-96 overflow-y-auto">
                                {categories.map((category) => (
                                    <div
                                        key={category._id}
                                        className={`flex items-center justify-between p-2 rounded-lg cursor-pointer ${selectedCategory === category._id
                                            ? 'bg-primary text-white'
                                            : 'bg-gray-100 hover:bg-gray-200'
                                            }`}
                                        // old
                                        // onClick={() => setSelectedCategory(category._id)}
                                        // new
                                        onClick={() => {
                                            setSelectedCategory(category._id)
                                            localStorage.setItem('selectedCategoryId', category._id)
                                        }}

                                    >
                                        <span className="flex-1 text-left text-sm font-medium">{category.name}</span>
                                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                                            <button
                                                onClick={() => openEditModal(category)}
                                                className={`p-1 rounded hover:bg-opacity-20 ${selectedCategory === category._id
                                                    ? 'hover:bg-white text-white'
                                                    : 'hover:bg-primary text-primary'
                                                    }`}
                                                title="Edit"
                                            >
                                                <FiEdit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteCategory(category._id)}
                                                className={`p-1 rounded hover:bg-opacity-20 ${selectedCategory === category._id
                                                    ? 'hover:bg-white text-red-200'
                                                    : 'hover:bg-red-100 text-red-600'
                                                    }`}
                                                title="Delete"
                                            >
                                                <FiTrash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Images Section */}
                    <div className="md:col-span-3">
                        <div className="bg-white rounded-lg shadow-lg p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-bold text-primary">
                                    {categories.find(cat => cat._id === selectedCategory)?.name || 'Select Category'}
                                </h2>
                                {images.length > 0 && (
                                    <button
                                        onClick={handleDownloadPDF}
                                        disabled={loading}
                                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center gap-2"
                                    >
                                        <FiDownload /> Download PDF
                                    </button>
                                )}
                            </div>

                            {/* Drag and Drop Upload Area */}
                            <div
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                className={`mb-4 border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${isDragging
                                    ? 'border-primary bg-primary bg-opacity-10'
                                    : 'border-primary hover:bg-gray-50'
                                    } ${!selectedCategory || loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                onClick={() => !loading && selectedCategory && fileInputRef.current?.click()}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={handleFileInput}
                                    disabled={!selectedCategory || loading}
                                    className="hidden"
                                />
                                <HiOutlinePhotograph className="mx-auto text-4xl mb-2 text-primary" />
                                <p className="font-semibold text-primary">
                                    {loading ? 'Uploading...' : 'Click to upload or drag and drop images here'}
                                </p>
                            </div>

                            {images.length === 0 ? (
                                <p className="text-center py-8 text-text-secondary">
                                    No images in this category. Upload some images to get started.
                                </p>
                            ) : (
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {images.map((image) => {
                                        // const imageUrl = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${image.imageUrl}`

                                        const imageUrl = image.imageUrl.startsWith('http')
                                            ? image.imageUrl
                                            : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${image.imageUrl}`


                                        return (
                                            <div key={image._id} className="relative bg-gray-100 rounded-lg overflow-hidden">
                                                <div className="aspect-square flex items-center justify-center bg-gray-200">
                                                    <img
                                                        src={imageUrl}
                                                        alt={image.name}
                                                        className="w-full h-full object-contain"
                                                        onError={(e) => {
                                                            e.target.src = 'https://via.placeholder.com/400'
                                                        }}
                                                    />
                                                </div>
                                                {/* Image ID Badge */}
                                                <div className="absolute top-2 left-2 text-white text-xs font-bold px-2 py-1 rounded bg-primary">
                                                    {image.displayId}
                                                </div>
                                                {/* Delete Button */}
                                                <button
                                                    onClick={() => handleDeleteImage(image._id)}
                                                    className="absolute top-2 right-2 text-red-600 p-2 rounded-full hover:bg-red-50"
                                                    title="Delete"
                                                >
                                                    <FiTrash2 size={16} />
                                                </button>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal for Add/Edit Category */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center p-6 border-b">
                            <h3 className="text-xl font-bold text-primary">
                                {editingCategory ? 'Edit Category' : 'Add Category'}
                            </h3>
                            <button
                                onClick={closeModal}
                                className="text-red-600 hover:text-gray-700"
                            >
                                <FiX size={24} />
                            </button>
                        </div>
                        <form
                            onSubmit={editingCategory ? handleEditCategory : handleCreateCategory}
                            className="p-6 space-y-4"
                        >

                            <p className="text-sm font-medium">
                                {categoryError ? (
                                    <span className="text-red-600">{categoryError}</span>
                                ) : (
                                    <span className="text-black">Enter Name and ID</span>
                                )}
                            </p>




                            <div>
                                <label className="block text-sm font-semibold mb-2 text-text-primary">
                                    Category Name *
                                </label>
                                <input
                                    type="text"
                                    value={editCategoryName}
                                    onChange={(e) => setEditCategoryName(e.target.value)}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2 text-text-primary">
                                    ID Prefix * (e.g., SOF, WDR)
                                </label>
                                <input
                                    type="text"
                                    value={editIdPrefix}
                                    onChange={(e) => setEditIdPrefix(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                                    required
                                    maxLength={10}
                                    placeholder="SOF"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                                <p className="text-xs mt-1 text-text-secondary">
                                    Images will be numbered as {editIdPrefix || 'XXX'}-01, {editIdPrefix || 'XXX'}-02, etc.
                                </p>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2 text-text-primary">
                                    Description (optional)
                                </label>
                                <textarea
                                    value={editCategoryDesc}
                                    onChange={(e) => setEditCategoryDesc(e.target.value)}
                                    rows="3"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-text-primary"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 px-4 py-2 rounded-lg text-white disabled:opacity-50 bg-primary"
                                >
                                    {loading ? 'Saving...' : editingCategory ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Hero Heading Modal */}
            {showHeroModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
                        <div className="flex justify-between items-center p-6 border-b">
                            <h3 className="text-xl font-bold text-primary">Edit Hero Heading</h3>
                            <button
                                onClick={() => setShowHeroModal(false)}
                                className="text-red-600 hover:text-gray-700"
                            >
                                <FiX size={24} />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold mb-2 text-text-primary">
                                    Hero Section Heading
                                </label>
                                <input
                                    type="text"
                                    value={heroHeading}
                                    onChange={(e) => setHeroHeading(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter hero heading"
                                />
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowHeroModal(false)}
                                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-text-primary"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSaveHeroHeading}
                                    disabled={loading}
                                    className="flex-1 px-4 py-2 rounded-lg text-white disabled:opacity-50 bg-primary"
                                >
                                    {loading ? 'Saving...' : 'Save'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Hero Images Modal */}
            {showHeroImagesModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center p-6 border-b">
                            <h3 className="text-xl font-bold text-primary">Edit Hero Slider Images</h3>
                            <button
                                onClick={() => setShowHeroImagesModal(false)}
                                className="text-red-600 hover:text-gray-700"
                            >
                                <FiX size={24} />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold mb-2 text-text-primary">
                                    Hero Slider Images
                                </label>
                                <p className="text-xs mb-4 text-text-secondary">
                                    Upload images for the hero slider. At least one image is required.
                                </p>
                                
                                <div className="mb-4">
                                    <input
                                        ref={heroImageInputRef}
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={handleHeroImageUpload}
                                        className="hidden"
                                        id="hero-image-upload"
                                    />
                                    <label
                                        htmlFor="hero-image-upload"
                                        className="w-full px-4 py-3 border-2 border-dashed border-primary rounded-lg text-primary hover:bg-primary hover:text-white transition-colors font-semibold cursor-pointer flex items-center justify-center gap-2"
                                    >
                                        <HiOutlinePhotograph size={24} />
                                        Upload Images
                                    </label>
                                </div>
                                
                                <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
                                    {heroImages.map((image, index) => {
                                        const imageUrl = typeof image === 'string' ? image : image.url
                                        return (
                                            <div key={index} className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg">
                                                <div className="w-20 h-20 rounded-lg overflow-hidden border border-gray-300 flex-shrink-0">
                                                    <img
                                                        src={imageUrl}
                                                        alt={`Preview ${index + 1}`}
                                                        className="w-full h-full object-cover"
                                                        onError={(e) => {
                                                            e.target.style.display = 'none'
                                                        }}
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-text-secondary truncate">{imageUrl}</p>
                                                    {typeof image === 'object' && image.publicId && (
                                                        <p className="text-xs text-text-light mt-1">Cloudinary ID: {image.publicId.split('/').pop()}</p>
                                                    )}
                                                </div>
                                                <button
                                                    onClick={() => handleRemoveHeroImage(index)}
                                                    disabled={heroImages.length === 1 || loading}
                                                    className="text-red-600 hover:text-red-700 disabled:opacity-50 disabled:cursor-not-allowed p-2"
                                                    title="Remove image"
                                                >
                                                    <FiTrash2 size={20} />
                                                </button>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowHeroImagesModal(false)}
                                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-text-primary"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSaveHeroImages}
                                    disabled={loading || heroImages.length === 0}
                                    className="flex-1 px-4 py-2 rounded-lg text-white disabled:opacity-50 bg-primary"
                                >
                                    {loading ? 'Saving...' : 'Save Images'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Bottom Menu for Mobile */}
            {showBottomMenu && (
                <>
                    <div
                        className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                        onClick={() => setShowBottomMenu(false)}
                    />
                    <div className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl z-50 md:hidden transform transition-transform duration-300 ${
                        showBottomMenu ? 'translate-y-0' : 'translate-y-full'
                    }`}>
                        <div className="flex justify-between items-center p-4 border-b">
                            <h3 className="text-lg font-bold text-primary">Menu</h3>
                            <button
                                onClick={() => setShowBottomMenu(false)}
                                className="text-red-600 hover:text-gray-700"
                            >
                                <FiX size={24} />
                            </button>
                        </div>
                        <div className="p-4 space-y-2">
                            <button
                                onClick={() => {
                                    setShowHeroModal(true)
                                    setShowBottomMenu(false)
                                }}
                                className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 font-semibold"
                            >
                                <FiEdit2 size={20} />
                                Edit Hero Heading
                            </button>
                            <button
                                onClick={() => {
                                    setShowHeroImagesModal(true)
                                    setShowBottomMenu(false)
                                }}
                                className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2 font-semibold"
                            >
                                <HiOutlinePhotograph size={20} />
                                Edit Hero Images
                            </button>
                            <button
                                onClick={() => {
                                    handleLogout()
                                    setShowBottomMenu(false)
                                }}
                                className="w-full bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 flex items-center justify-center gap-2 font-semibold"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}


export default AdminDashboard