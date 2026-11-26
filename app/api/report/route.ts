import { NextRequest, NextResponse } from 'next/server'

// Mock data store
let mockReports = [
  {
    id: 'RPT-001',
    type: 'Bottle',
    severity: 'High',
    status: 'Pending',
    lat: 28.7041,
    lng: 77.1025,
    timestamp: new Date('2026-07-20T10:30:00').toISOString(),
  },
  {
    id: 'RPT-002',
    type: 'Bag',
    severity: 'Critical',
    status: 'Dispatched',
    lat: 19.0760,
    lng: 72.8777,
    timestamp: new Date('2026-07-19T14:15:00').toISOString(),
  },
  {
    id: 'RPT-003',
    type: 'Film',
    severity: 'Medium',
    status: 'Resolved',
    lat: 13.0827,
    lng: 80.2707,
    timestamp: new Date('2026-07-18T09:45:00').toISOString(),
  },
  {
    id: 'RPT-004',
    type: 'Container',
    severity: 'Low',
    status: 'Pending',
    lat: 23.1815,
    lng: 79.9864,
    timestamp: new Date('2026-07-17T16:20:00').toISOString(),
  },
  {
    id: 'RPT-005',
    type: 'Bottle',
    severity: 'Medium',
    status: 'Dispatched',
    lat: 15.2993,
    lng: 74.1240,
    timestamp: new Date('2026-07-16T11:00:00').toISOString(),
  },
  {
    id: 'RPT-006',
    type: 'Other',
    severity: 'High',
    status: 'Pending',
    lat: 31.5204,
    lng: 74.3587,
    timestamp: new Date('2026-07-15T13:30:00').toISOString(),
  },
  {
    id: 'RPT-007',
    type: 'Film',
    severity: 'Low',
    status: 'Resolved',
    lat: 21.1458,
    lng: 79.0882,
    timestamp: new Date('2026-07-14T15:45:00').toISOString(),
  },
  {
    id: 'RPT-008',
    type: 'Bag',
    severity: 'Medium',
    status: 'Pending',
    lat: 17.3850,
    lng: 78.4867,
    timestamp: new Date('2026-07-13T10:15:00').toISOString(),
  },
]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json(mockReports)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch reports' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    
    const type = formData.get('type') as string
    const severity = formData.get('severity') as string
    const lat = parseFloat(formData.get('lat') as string) || 20.5937 + (Math.random() - 0.5) * 10
    const lng = parseFloat(formData.get('lng') as string) || 78.9629 + (Math.random() - 0.5) * 10

    const newReport = {
      id: `RPT-${String(mockReports.length + 1).padStart(3, '0')}`,
      type,
      severity,
      status: 'Pending',
      lat,
      lng,
      timestamp: new Date().toISOString(),
    }

    mockReports.push(newReport)

    return NextResponse.json(newReport, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create report' }, { status: 500 })
  }
}
