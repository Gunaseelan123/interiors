import { useState } from 'react'
import { FiUpload, FiX } from 'react-icons/fi'
import api from '../services/api'

const FindDesign = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [generatedDesigns, setGeneratedDesigns] = useState([])
  const [loading, setLoading] = useState(false)
  const [showResult, setShowResult] = useState(false)

  const handleImageSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedImage(file)
      setShowResult(false)
      setGeneratedDesigns([])
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGenerateDesign = async () => {
    if (!selectedImage) {
      alert('Please upload a room photo first')
      return
    }

    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('image', selectedImage)

      const response = await api.post('/ai/generate-design', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      setGeneratedDesigns(response.data.designs || [])
      setShowResult(true)
    } catch (error) {
      console.error('Error generating design:', error)
      alert('Failed to generate designs. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="find-design" className="pt-16 px-4 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
          Find Your Design
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-background-secondary rounded-lg p-6 md:p-8 shadow-lg mb-8 border border-primary/15">
            <div className="mb-6">
              <label className="block text-lg font-semibold mb-4 text-primary">
                Upload Your Room Photo
              </label>
              <div className="border-2 border-dashed border-primary rounded-lg p-8 text-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                  id="room-upload"
                />
                <label
                  htmlFor="room-upload"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <FiUpload className="w-12 h-12 mb-4 text-primary" />
                  <span className="text-text-secondary">
                    {preview ? 'Change Image' : 'Click to upload or drag and drop'}
                  </span>
                </label>
              </div>

              {preview && (
                <div className="mt-6">
                  <img
                    src={preview}
                    alt="Room preview"
                    className="max-w-full h-64 object-contain mx-auto rounded-lg shadow-md"
                  />
                </div>
              )}
            </div>

            <button
              onClick={handleGenerateDesign}
              disabled={!selectedImage || loading}
              className="w-full bg-primary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? 'Generating Designs with Wood & Plywood using AI...' : 'Generate Design Suggestions'}
            </button>
          </div>

          {showResult && generatedDesigns.length > 0 && (
            <div className="mt-8 bg-background-secondary rounded-lg p-6 md:p-8 shadow-lg border border-primary/15">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl md:text-3xl font-bold text-primary">
                  Generated Design Results
              </h3>
                <button
                  onClick={() => {
                    setShowResult(false)
                    setGeneratedDesigns([])
                    setSelectedImage(null)
                    setPreview(null)
                  }}
                  className="text-text-secondary hover:text-text-primary"
                  aria-label="Close results"
                >
                  <FiX size={24} />
                </button>
              </div>
              <p className="text-center mb-6 text-text-secondary">
                AI-generated designs showing how your room can be transformed with wood and plywood work
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {generatedDesigns.map((design, index) => (
                  <div
                    key={index}
                    className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in group"
                  >
                    <img
                      src={design}
                      alt={`Design suggestion ${index + 1}`}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                      <p className="text-white font-semibold">Design Option {index + 1}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                <p className="text-sm text-text-primary text-center">
                  <strong>Note:</strong> These are AI-generated design suggestions. Contact us to discuss how we can bring these designs to life with our expert craftsmanship.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default FindDesign











// import { useState } from 'react'
// import api from '../services/api'
// import { COLORS } from '../config/constants'

// const FindDesign = () => {
//   const [form, setForm] = useState({
//     roomType: '',
//     roomSize: '',
//     style: '',
//     purpose: '',
//   })

//   const [plan, setPlan] = useState('')
//   const [references, setReferences] = useState([])
//   const [loading, setLoading] = useState(false)

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value })
//   }

//   const handleGenerate = async () => {
//     setLoading(true)
//     try {
//       const { data } = await api.post('/ai/generate-design', form)
//       setPlan(data.plan)
//       setReferences(data.references)
//     } catch (err) {
//       alert('Failed to generate design')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <section className="py-16 px-4 bg-white">
//       <div className="max-w-4xl mx-auto">

//         <h2 className="text-3xl font-bold text-center mb-8" style={{ color: COLORS.primary }}>
//           Find Your Interior Design
//         </h2>

//         {/* INPUTS */}
//         <div className="grid gap-4 mb-6">
//           <select name="roomType" onChange={handleChange} className="border p-3 rounded">
//             <option value="">Select Room Type</option>
//             <option>Living Room</option>
//             <option>Bedroom</option>
//             <option>Office</option>
//             <option>Workspace</option>
//           </select>

//           <select name="roomSize" onChange={handleChange} className="border p-3 rounded">
//             <option value="">Select Room Size</option>
//             <option>Small</option>
//             <option>Medium</option>
//             <option>Large</option>
//           </select>

//           <select name="style" onChange={handleChange} className="border p-3 rounded">
//             <option value="">Select Style</option>
//             <option>Modern</option>
//             <option>Minimal</option>
//             <option>Luxury</option>
//             <option>Traditional</option>
//           </select>

//           <input
//             name="purpose"
//             placeholder="Purpose (optional)"
//             onChange={handleChange}
//             className="border p-3 rounded"
//           />
//         </div>

//         <button
//           onClick={handleGenerate}
//           className="w-full py-4 text-white font-semibold rounded"
//           style={{ backgroundColor: COLORS.primary }}
//         >
//           {loading ? 'Generating Design Plan...' : 'Generate Design'}
//         </button>

//         {/* RESULT */}
//         {plan && (
//           <div className="mt-10">
//             <h3 className="text-2xl font-bold mb-4">Design Plan</h3>
//             <pre className="bg-gray-100 p-4 rounded whitespace-pre-wrap text-sm">
//               {plan}
//             </pre>

//             <h4 className="text-xl font-semibold mt-6 mb-2">
//               Reference Design Ideas
//             </h4>

//             <div className="grid md:grid-cols-2 gap-4">
//               {references.map((q, i) => (
//                 <a
//                   key={i}
//                   href={`https://unsplash.com/s/photos/${encodeURIComponent(q)}`}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="text-blue-600 underline"
//                 >
//                   View inspiration for “{q}”
//                 </a>
//               ))}
//             </div>

//             <p className="text-xs text-gray-500 mt-4">
//               * Reference images are for inspiration only.
//             </p>
//           </div>
//         )}

//       </div>
//     </section>
//   )
// }

// export default FindDesign
