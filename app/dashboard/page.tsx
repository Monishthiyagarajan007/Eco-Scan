'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { ArrowLeft, Filter, MapPin, AlertCircle, CheckCircle, Clock } from 'lucide-react'

const MapComponent = dynamic(() => import('@/components/map'), { ssr: false })

const statusColors = {
  'Pending': 'bg-yellow-100 text-yellow-800',
  'Dispatched': 'bg-blue-100 text-blue-800',
  'Resolved': 'bg-green-100 text-green-800',
}

const severityColors = {
  'Low': 'bg-green-50 border-green-200',
  'Medium': 'bg-yellow-50 border-yellow-200',
  'High': 'bg-orange-50 border-orange-200',
  'Critical': 'bg-red-50 border-red-200',
}

interface Report {
  id: string
  type: string
  severity: 'Low' | 'Medium' | 'High' | 'Critical'
  status: 'Pending' | 'Dispatched' | 'Resolved'
  lat: number
  lng: number
  timestamp: string
  photoUrl?: string
}

export default function Dashboard() {
  const [reports, setReports] = useState<Report[]>([])
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)
  const [filters, setFilters] = useState({
    type: '',
    severity: '',
    status: '',
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch reports from API
    const fetchReports = async () => {
      try {
        const res = await fetch('/api/report')
        const data = await res.json()
        setReports(data)
      } catch (error) {
        console.error('Error fetching reports:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  const filteredReports = reports.filter((report) => {
    if (filters.type && report.type !== filters.type) return false
    if (filters.severity && report.severity !== filters.severity) return false
    if (filters.status && report.status !== filters.status) return false
    return true
  })

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-white/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4">
              <ArrowLeft className="w-4 h-4" />
              Back Home
            </Link>
            <h1 className="text-4xl font-bold text-foreground">Live Dashboard</h1>
            <p className="text-muted-foreground mt-1">{filteredReports.length} reports</p>
          </div>
          <Link
            href="/upload"
            className="bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition"
          >
            + Report
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 p-4 max-w-7xl mx-auto py-8">
        {/* Map */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-md h-96 lg:h-[600px]">
            <MapComponent reports={filteredReports} onMarkerClick={setSelectedReport} />
          </div>
        </div>

        {/* Sidebar */}
        <div className="bg-white rounded-2xl border border-border p-6 h-fit">
          {/* Filters */}
          <div className="mb-8">
            <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filters
            </h3>

            <div className="space-y-4">
              {/* Type */}
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Type</label>
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
                >
                  <option value="">All Types</option>
                  <option value="Bottle">Bottle</option>
                  <option value="Bag">Bag</option>
                  <option value="Film">Film</option>
                  <option value="Container">Container</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Severity */}
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Severity</label>
                <select
                  value={filters.severity}
                  onChange={(e) => setFilters({ ...filters, severity: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
                >
                  <option value="">All</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
                >
                  <option value="">All</option>
                  <option value="Pending">Pending</option>
                  <option value="Dispatched">Dispatched</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            </div>
          </div>

          {/* Selected Report */}
          {selectedReport ? (
            <div className={`p-4 rounded-xl border-2 ${severityColors[selectedReport.severity]}`}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-foreground text-lg">{selectedReport.type}</h4>
                  <p className="text-sm text-muted-foreground">{selectedReport.id}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[selectedReport.status]}`}>
                  {selectedReport.status}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span className="font-semibold">Severity:</span>
                  <span>{selectedReport.severity}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span className="font-semibold">Location:</span>
                  <span className="font-mono text-xs">{selectedReport.lat.toFixed(4)}, {selectedReport.lng.toFixed(4)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 flex-shrink-0" />
                  <span className="font-semibold">Reported:</span>
                  <span>{new Date(selectedReport.timestamp).toLocaleDateString()}</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedReport(null)}
                className="w-full text-sm font-semibold text-muted-foreground hover:text-foreground transition"
              >
                Clear Selection
              </button>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <MapPin className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Click a pin on the map to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Recent Reports */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">Recent Reports</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredReports.slice(0, 6).map((report) => (
            <div
              key={report.id}
              onClick={() => setSelectedReport(report)}
              className={`p-4 rounded-xl border-2 cursor-pointer transition ${severityColors[report.severity]} hover:shadow-lg`}
            >
              <div className="flex items-start justify-between mb-2">
                <span className="font-bold text-sm">{report.type}</span>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${statusColors[report.status]}`}>
                  {report.status}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">{report.id}</p>
              <div className="flex items-center gap-1 text-xs font-semibold">
                <AlertCircle className="w-3 h-3" />
                {report.severity}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
