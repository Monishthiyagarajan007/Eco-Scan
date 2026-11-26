'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { Upload, Camera, MapPin, Clock, CheckCircle2, ArrowLeft } from 'lucide-react'

const plasticTypes = ['Bottle', 'Bag', 'Film', 'Container', 'Other']
const severityLevels = ['Low', 'Medium', 'High', 'Critical']

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string>('')
  const [lat, setLat] = useState<number | null>(null)
  const [lng, setLng] = useState<number | null>(null)
  const [timestamp, setTimestamp] = useState<string>('')
  const [selectedType, setSelectedType] = useState<string>('')
  const [severity, setSeverity] = useState<string>('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (f: File) => {
    setFile(f)
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreview(e.target?.result as string)
    }
    reader.readAsDataURL(f)
    
    // Get GPS location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLat(position.coords.latitude)
        setLng(position.coords.longitude)
      })
    }
    
    setTimestamp(new Date().toLocaleString())
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const f = e.dataTransfer.files[0]
    if (f && f.type.startsWith('image/')) {
      handleFileSelect(f)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file || !selectedType || !severity) return

    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('type', selectedType)
      formData.append('severity', severity)
      formData.append('lat', lat?.toString() || '')
      formData.append('lng', lng?.toString() || '')

      const res = await fetch('/api/report', {
        method: 'POST',
        body: formData,
      })

      if (res.ok) {
        setSubmitted(true)
        setTimeout(() => {
          setFile(null)
          setPreview('')
          setSelectedType('')
          setSeverity('')
          setSubmitted(false)
        }, 3000)
      }
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center animate-in fade-in zoom-in duration-500">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-primary animate-pulse" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-3">Report Submitted!</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Thank you for helping keep our highways clean. Your report has been recorded.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition"
          >
            View on Map
          </Link>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-white/50 backdrop-blur">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back Home
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-2">Report Plastic Waste</h1>
          <p className="text-muted-foreground">Help us identify and route plastic waste for proper recycling</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload Area */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Step 1: Capture Photo</h2>
            
            {!preview ? (
              <>
                {/* Drag & Drop */}
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  className="border-2 border-dashed border-primary/30 rounded-2xl p-12 text-center cursor-pointer hover:border-primary/60 transition bg-primary/5 mb-6 group"
                >
                  <div className="group-hover:scale-110 transition">
                    <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
                    <p className="text-lg font-semibold text-foreground mb-2">Drag photo here</p>
                    <p className="text-muted-foreground mb-4">or click below to select</p>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary/90 transition"
                  >
                    Browse Files
                  </button>
                </div>

                {/* Camera Capture */}
                <div className="mb-6">
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="w-full bg-secondary text-white px-6 py-4 rounded-xl font-semibold hover:bg-secondary/90 transition flex items-center justify-center gap-2"
                  >
                    <Camera className="w-5 h-5" />
                    Use Camera
                  </button>
                  <input
                    ref={cameraInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                    className="hidden"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="relative mb-6 rounded-2xl overflow-hidden border border-border">
                  <img src={preview} alt="Preview" className="w-full h-auto object-cover" />
                  <button
                    type="button"
                    onClick={() => {
                      setPreview('')
                      setFile(null)
                    }}
                    className="absolute top-4 right-4 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
                  >
                    Change
                  </button>
                </div>

                {/* Location & Time */}
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-blue-900">GPS Location</p>
                      <p className="text-sm text-blue-700">
                        {lat && lng ? `${lat.toFixed(4)}°, ${lng.toFixed(4)}°` : 'Captured automatically'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                    <Clock className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-green-900">Timestamp</p>
                      <p className="text-sm text-green-700">{timestamp}</p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Form */}
          {preview && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Step 2: Details</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Plastic Type */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Plastic Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    {plasticTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSelectedType(type)}
                        className={`p-3 rounded-lg font-semibold transition ${
                          selectedType === type
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-foreground hover:bg-gray-200'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Severity */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Severity Level</label>
                  <div className="space-y-2">
                    {severityLevels.map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setSeverity(level)}
                        className={`w-full p-3 rounded-lg font-semibold text-left transition ${
                          severity === level
                            ? level === 'Critical'
                              ? 'bg-red-500 text-white'
                              : level === 'High'
                              ? 'bg-orange-500 text-white'
                              : level === 'Medium'
                              ? 'bg-yellow-500 text-white'
                              : 'bg-green-500 text-white'
                            : 'bg-gray-100 text-foreground hover:bg-gray-200'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={!selectedType || !severity || loading}
                  className="w-full bg-primary text-white px-6 py-4 rounded-xl font-semibold hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? 'Submitting...' : 'Submit Report'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
