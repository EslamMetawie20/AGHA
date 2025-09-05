import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import jwt from 'jsonwebtoken'

const prisma = new PrismaClient()
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

export interface AuthenticatedRequest extends NextRequest {
  user: {
    id: string
    email: string
    role: 'MEMBER' | 'COACH' | 'ADMIN'
    name: string
  }
}

export async function withAuth(
  handler: (req: AuthenticatedRequest) => Promise<NextResponse>,
  requiredRoles?: ('MEMBER' | 'COACH' | 'ADMIN')[]
) {
  return async (request: NextRequest) => {
    try {
      const authHeader = request.headers.get('authorization')
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return NextResponse.json(
          { message: 'Authorization token required' },
          { status: 401 }
        )
      }

      const token = authHeader.substring(7)

      let decoded: any
      try {
        decoded = jwt.verify(token, JWT_SECRET)
      } catch (error) {
        return NextResponse.json(
          { message: 'Invalid or expired token' },
          { status: 401 }
        )
      }

      // Get user from database
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          isActive: true,
        },
      })

      if (!user || !user.isActive) {
        return NextResponse.json(
          { message: 'User not found or deactivated' },
          { status: 404 }
        )
      }

      // Check role permissions
      if (requiredRoles && !requiredRoles.includes(user.role)) {
        return NextResponse.json(
          { message: 'Insufficient permissions' },
          { status: 403 }
        )
      }

      // Add user to request
      const authenticatedRequest = request as AuthenticatedRequest
      authenticatedRequest.user = user

      return handler(authenticatedRequest)
    } catch (error) {
      console.error('Auth middleware error:', error)
      return NextResponse.json(
        { message: 'Internal server error' },
        { status: 500 }
      )
    }
  }
}

export function requireAuth(requiredRoles?: ('MEMBER' | 'COACH' | 'ADMIN')[]) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value

    descriptor.value = withAuth(originalMethod, requiredRoles)

    return descriptor
  }
}

// Helper function to check if user has required role
export function hasRole(userRole: string, requiredRoles: string[]): boolean {
  return requiredRoles.includes(userRole)
}

// Helper function to check if user is admin
export function isAdmin(userRole: string): boolean {
  return userRole === 'ADMIN'
}

// Helper function to check if user is coach or admin
export function isCoachOrAdmin(userRole: string): boolean {
  return ['COACH', 'ADMIN'].includes(userRole)
}