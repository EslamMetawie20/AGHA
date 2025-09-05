import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d'

export async function POST(request: NextRequest) {
  try {
    const { refreshToken } = await request.json()

    if (!refreshToken) {
      return NextResponse.json(
        { message: 'Refresh token is required' },
        { status: 400 }
      )
    }

    let decoded: any
    try {
      decoded = jwt.verify(refreshToken, JWT_SECRET)
    } catch (error) {
      return NextResponse.json(
        { message: 'Invalid or expired refresh token' },
        { status: 401 }
      )
    }

    // Generate new access token
    const newAccessToken = jwt.sign(
      { 
        userId: decoded.userId,
        // Note: We should fetch fresh user data for email and role
        // For now, we'll generate a token with just userId and let
        // the client refetch user data
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    )

    return NextResponse.json({
      accessToken: newAccessToken,
    })
  } catch (error) {
    console.error('Token refresh error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}