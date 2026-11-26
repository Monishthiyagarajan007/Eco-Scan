import { NextRequest, NextResponse } from 'next/server'

const mockClusters = [
  {
    id: 'CLU-001',
    location: 'Delhi-Noida Highway',
    lat: 28.7041,
    lng: 77.1025,
    reports: 23,
    volume: 156.5,
    status: 'Pending',
  },
  {
    id: 'CLU-002',
    location: 'Mumbai-Pune Expressway',
    lat: 19.0760,
    lng: 72.8777,
    reports: 18,
    volume: 124.3,
    status: 'Dispatched',
  },
  {
    id: 'CLU-003',
    location: 'Chennai Ring Road',
    lat: 13.0827,
    lng: 80.2707,
    reports: 12,
    volume: 89.7,
    status: 'Resolved',
  },
  {
    id: 'CLU-004',
    location: 'Indore-Bhopal Highway',
    lat: 23.1815,
    lng: 79.9864,
    reports: 15,
    volume: 102.1,
    status: 'Pending',
  },
]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json(mockClusters)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch clusters' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { clusterId, status } = body

    const cluster = mockClusters.find((c) => c.id === clusterId)
    if (!cluster) {
      return NextResponse.json({ error: 'Cluster not found' }, { status: 404 })
    }

    cluster.status = status

    return NextResponse.json(cluster)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update cluster' }, { status: 500 })
  }
}
