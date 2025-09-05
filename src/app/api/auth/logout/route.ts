import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // In a JWT-based system, logout is handled client-side by removing tokens
    // In a more complex system, you might want to maintain a blacklist of tokens
    // or use database sessions that can be invalidated
    
    return NextResponse.json({ message: 'Logged out successfully' })
  } catch (error) {
    console.error('Logout error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}