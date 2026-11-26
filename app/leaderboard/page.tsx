'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Trophy, Medal, Star, Award, Download } from 'lucide-react'

interface Contributor {
  id: string
  name: string
  avatar: string
  reports: number
  plasticCollected: number
  rank: number
  badge: 'gold' | 'silver' | 'bronze' | 'none'
}

const mockContributors: Contributor[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    avatar: '👨‍🌾',
    reports: 156,
    plasticCollected: 87.5,
    rank: 1,
    badge: 'gold',
  },
  {
    id: '2',
    name: 'Priya Sharma',
    avatar: '👩‍💼',
    reports: 142,
    plasticCollected: 76.3,
    rank: 2,
    badge: 'silver',
  },
  {
    id: '3',
    name: 'Amit Patel',
    avatar: '👨‍💻',
    reports: 128,
    plasticCollected: 64.2,
    rank: 3,
    badge: 'bronze',
  },
  {
    id: '4',
    name: 'Sneha Gupta',
    avatar: '👩‍🎓',
    reports: 98,
    plasticCollected: 52.1,
    rank: 4,
    badge: 'none',
  },
  {
    id: '5',
    name: 'Vikram Singh',
    avatar: '👨‍🚗',
    reports: 87,
    plasticCollected: 43.5,
    rank: 5,
    badge: 'none',
  },
  {
    id: '6',
    name: 'Ananya Verma',
    avatar: '👩‍⚕️',
    reports: 76,
    plasticCollected: 38.2,
    rank: 6,
    badge: 'none',
  },
  {
    id: '7',
    name: 'Nikhil Desai',
    avatar: '👨‍🏫',
    reports: 65,
    plasticCollected: 32.8,
    rank: 7,
    badge: 'none',
  },
  {
    id: '8',
    name: 'Divya Nair',
    avatar: '👩‍🔬',
    reports: 54,
    plasticCollected: 27.1,
    rank: 8,
    badge: 'none',
  },
]

export default function Leaderboard() {
  const [selectedContributor, setSelectedContributor] = useState<Contributor | null>(null)
  const [showCertificate, setShowCertificate] = useState(false)

  const getBadgeIcon = (badge: string) => {
    if (badge === 'gold') return <Trophy className="w-6 h-6 text-yellow-500" />
    if (badge === 'silver') return <Medal className="w-6 h-6 text-gray-400" />
    if (badge === 'bronze') return <Medal className="w-6 h-6 text-orange-600" />
    return null
  }

  const getBadgeColor = (badge: string) => {
    if (badge === 'gold') return 'from-yellow-50 to-yellow-100'
    if (badge === 'silver') return 'from-gray-50 to-gray-100'
    if (badge === 'bronze') return 'from-orange-50 to-orange-100'
    return 'from-blue-50 to-blue-100'
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-white/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back Home
          </Link>
          <h1 className="text-4xl font-bold text-foreground">Leaderboard</h1>
          <p className="text-muted-foreground mt-1">Celebrating our top environmental warriors</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Rankings */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {mockContributors.map((contributor) => (
                <div
                  key={contributor.id}
                  onClick={() => setSelectedContributor(contributor)}
                  className={`p-6 rounded-2xl border border-border cursor-pointer transition-all hover:shadow-lg bg-gradient-to-r ${getBadgeColor(
                    contributor.badge
                  )} group`}
                >
                  <div className="flex items-start gap-4">
                    {/* Rank & Avatar */}
                    <div className="flex items-center gap-3">
                      <div className="relative w-16 h-16 rounded-full bg-white border-4 border-border flex items-center justify-center text-3xl shadow-md">
                        {contributor.avatar}
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                          #{contributor.rank}
                        </div>
                      </div>
                      {contributor.badge !== 'none' && (
                        <div className="absolute ml-12">{getBadgeIcon(contributor.badge)}</div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition">
                        {contributor.name}
                      </h3>
                      <div className="flex gap-6 text-sm">
                        <div>
                          <p className="text-muted-foreground">Reports</p>
                          <p className="font-bold text-lg text-foreground">{contributor.reports}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Plastic Collected</p>
                          <p className="font-bold text-lg text-foreground">{contributor.plasticCollected}kg</p>
                        </div>
                      </div>
                    </div>

                    {/* Badge */}
                    {contributor.badge !== 'none' && (
                      <div className="text-right">
                        <div className="text-xs font-bold text-muted-foreground mb-1">
                          {contributor.badge === 'gold'
                            ? 'Gold'
                            : contributor.badge === 'silver'
                            ? 'Silver'
                            : 'Bronze'}
                        </div>
                        {getBadgeIcon(contributor.badge)}
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4 bg-white/50 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-primary h-full transition-all"
                      style={{
                        width: `${(contributor.reports / mockContributors[0].reports) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div>
            {/* Selected Contributor Card */}
            {selectedContributor && !showCertificate ? (
              <div className="bg-white rounded-2xl border-2 border-primary p-8 shadow-lg sticky top-8">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-6xl mx-auto mb-4">
                    {selectedContributor.avatar}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-1">{selectedContributor.name}</h3>
                  <p className="text-primary font-semibold">Rank #{selectedContributor.rank}</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="bg-green-50 rounded-lg p-4">
                    <p className="text-sm text-muted-foreground">Total Reports</p>
                    <p className="text-3xl font-bold text-green-600">{selectedContributor.reports}</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-sm text-muted-foreground">Plastic Collected</p>
                    <p className="text-3xl font-bold text-blue-600">{selectedContributor.plasticCollected}kg</p>
                  </div>
                </div>

                {selectedContributor.rank <= 3 && (
                  <button
                    onClick={() => setShowCertificate(true)}
                    className="w-full bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition flex items-center justify-center gap-2 mb-3"
                  >
                    <Award className="w-5 h-5" />
                    View Certificate
                  </button>
                )}

                <button
                  onClick={() => setSelectedContributor(null)}
                  className="w-full text-sm font-semibold text-muted-foreground hover:text-foreground transition"
                >
                  Close
                </button>
              </div>
            ) : showCertificate && selectedContributor ? (
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border-4 border-amber-200 p-8 shadow-2xl sticky top-8">
                <div className="text-center">
                  <div className="mb-6">
                    <Trophy className="w-16 h-16 mx-auto text-amber-600 mb-3" />
                  </div>
                  <h2 className="text-3xl font-bold text-amber-900 mb-2">Certificate of Excellence</h2>
                  <p className="text-amber-700 mb-6">Environmental Champion</p>

                  <div className="bg-white/60 rounded-lg p-6 mb-6">
                    <p className="text-sm text-amber-700 mb-2">This certificate is proudly presented to</p>
                    <p className="text-2xl font-bold text-amber-900 mb-4">{selectedContributor.name}</p>
                    <p className="text-sm text-amber-700 mb-1">For outstanding contribution to plastic waste management</p>
                    <p className="text-sm text-amber-700 font-semibold">{selectedContributor.reports} Reports | {selectedContributor.plasticCollected}kg Collected</p>
                  </div>

                  <p className="text-xs text-amber-600 mb-6">Issued by EcoScan • 2026</p>

                  <button
                    onClick={() => {
                      alert('Certificate downloaded! (Demo mode)')
                    }}
                    className="w-full bg-amber-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-amber-700 transition flex items-center justify-center gap-2 mb-3"
                  >
                    <Download className="w-4 h-4" />
                    Download Certificate
                  </button>

                  <button
                    onClick={() => setShowCertificate(false)}
                    className="w-full text-sm font-semibold text-amber-700 hover:text-amber-900 transition"
                  >
                    Back
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-border p-8 text-center">
                <Star className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">Select a contributor to view their details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
