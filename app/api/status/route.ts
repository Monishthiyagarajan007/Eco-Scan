import { NextRequest, NextResponse } from 'next/server'

const mockStatus = {
  totalReports: 2847,
  plasticCollected: 847,
  activeContributors: 1203,
  reportsThisMonth: 245,
  resolutionRate: 73,
  avgResponseTime: '2.4 hours',
}

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json(mockStatus)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch status' }, { status: 500 })
  }
}
