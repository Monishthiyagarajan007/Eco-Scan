'use client'

import { useEffect } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

interface Report {
  id: string
  type: string
  severity: 'Low' | 'Medium' | 'High' | 'Critical'
  status: 'Pending' | 'Dispatched' | 'Resolved'
  lat: number
  lng: number
  timestamp: string
}

const severityColors = {
  'Low': '#10b981',
  'Medium': '#f59e0b',
  'High': '#ef4444',
  'Critical': '#991b1b',
}

export default function Map({
  reports,
  onMarkerClick,
}: {
  reports: Report[]
  onMarkerClick: (report: Report) => void
}) {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const container = L.DomUtil.get('map')
    if (container !== null) {
      container._leaflet_id = null
    }

    const map = L.map('map').setView([20.5937, 78.9629], 5)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)

    // Add markers for each report
    reports.forEach((report) => {
      const color = severityColors[report.severity]
      
      const html = `
        <div style="
          background-color: ${color};
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <span style="color: white; font-size: 12px; font-weight: bold;">●</span>
        </div>
      `

      const icon = L.divIcon({
        html,
        iconSize: [30, 30],
        className: 'custom-marker',
      })

      const marker = L.marker([report.lat, report.lng], { icon }).addTo(map)
      
      marker.on('click', () => {
        onMarkerClick(report)
      })

      marker.bindPopup(`
        <div style="min-width: 200px;">
          <strong>${report.type}</strong><br/>
          Severity: ${report.severity}<br/>
          Status: ${report.status}<br/>
          <small>${new Date(report.timestamp).toLocaleDateString()}</small>
        </div>
      `)
    })

    return () => {
      map.remove()
    }
  }, [reports, onMarkerClick])

  return <div id="map" style={{ width: '100%', height: '100%' }} />
}
