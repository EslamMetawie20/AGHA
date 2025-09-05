'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'

export default function DashboardPage() {
  const { user, isLoading } = useAuth()
  const { t } = useLanguage()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login')
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const getDashboardContent = () => {
    switch (user.role) {
      case 'ADMIN':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-2">Total Users</h3>
                <p className="text-3xl font-bold text-primary">1,234</p>
                <p className="text-sm text-muted-foreground">+12% from last month</p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-2">Active Courses</h3>
                <p className="text-3xl font-bold text-primary">56</p>
                <p className="text-sm text-muted-foreground">+3 new this week</p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-2">Meetings Today</h3>
                <p className="text-3xl font-bold text-primary">28</p>
                <p className="text-sm text-muted-foreground">8 completed</p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-2">Revenue</h3>
                <p className="text-3xl font-bold text-primary">$12,345</p>
                <p className="text-sm text-muted-foreground">This month</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full text-start p-3 hover:bg-muted rounded-md transition-colors">
                    Manage Users
                  </button>
                  <button className="w-full text-start p-3 hover:bg-muted rounded-md transition-colors">
                    Review Content
                  </button>
                  <button className="w-full text-start p-3 hover:bg-muted rounded-md transition-colors">
                    System Settings
                  </button>
                </div>
              </div>
              
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">New user registration</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Course published</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Meeting scheduled</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'COACH':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-2">My Clients</h3>
                <p className="text-3xl font-bold text-primary">24</p>
                <p className="text-sm text-muted-foreground">3 new this month</p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-2">Courses Created</h3>
                <p className="text-3xl font-bold text-primary">8</p>
                <p className="text-sm text-muted-foreground">2 published</p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-2">Today's Meetings</h3>
                <p className="text-3xl font-bold text-primary">5</p>
                <p className="text-sm text-muted-foreground">Next at 2:00 PM</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full text-start p-3 hover:bg-muted rounded-md transition-colors">
                    View Clients
                  </button>
                  <button className="w-full text-start p-3 hover:bg-muted rounded-md transition-colors">
                    Create Course
                  </button>
                  <button className="w-full text-start p-3 hover:bg-muted rounded-md transition-colors">
                    Schedule Meeting
                  </button>
                </div>
              </div>
              
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Upcoming Meetings</h3>
                <div className="space-y-3">
                  <div className="p-3 border border-border rounded-md">
                    <p className="font-medium">John Doe</p>
                    <p className="text-sm text-muted-foreground">2:00 PM - 3:00 PM</p>
                  </div>
                  <div className="p-3 border border-border rounded-md">
                    <p className="font-medium">Jane Smith</p>
                    <p className="text-sm text-muted-foreground">4:00 PM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'MEMBER':
      default:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-2">Current Weight</h3>
                <p className="text-3xl font-bold text-primary">
                  {user.weight ? `${user.weight}kg` : 'Not set'}
                </p>
                <p className="text-sm text-muted-foreground">Goal: 75kg</p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-2">Workouts This Week</h3>
                <p className="text-3xl font-bold text-primary">4</p>
                <p className="text-sm text-muted-foreground">Goal: 5 workouts</p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-2">Course Progress</h3>
                <p className="text-3xl font-bold text-primary">67%</p>
                <p className="text-sm text-muted-foreground">Beginner Strength</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Today's Workout</h3>
                <div className="space-y-3">
                  <div className="p-3 border border-border rounded-md">
                    <p className="font-medium">Upper Body Strength</p>
                    <p className="text-sm text-muted-foreground">45 minutes • 8 exercises</p>
                    <button className="mt-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm">
                      Start Workout
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Nutrition Plan</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Calories Today</span>
                    <span>1,847 / 2,200</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '84%' }}></div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Protein</p>
                      <p className="font-medium">120g / 150g</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Carbs</p>
                      <p className="font-medium">180g / 220g</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Fat</p>
                      <p className="font-medium">65g / 80g</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button className="p-4 text-center hover:bg-muted rounded-md transition-colors">
                  <div className="text-2xl mb-2">📊</div>
                  <span className="text-sm">Log Progress</span>
                </button>
                <button className="p-4 text-center hover:bg-muted rounded-md transition-colors">
                  <div className="text-2xl mb-2">🎓</div>
                  <span className="text-sm">Browse Courses</span>
                </button>
                <button className="p-4 text-center hover:bg-muted rounded-md transition-colors">
                  <div className="text-2xl mb-2">📅</div>
                  <span className="text-sm">Book Meeting</span>
                </button>
                <button className="p-4 text-center hover:bg-muted rounded-md transition-colors">
                  <div className="text-2xl mb-2">🏆</div>
                  <span className="text-sm">Challenges</span>
                </button>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Welcome back, {user.name}!
        </h1>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>Role: {user.role}</span>
          <span>•</span>
          <span>Language: {user.language.toUpperCase()}</span>
          {user.goal && (
            <>
              <span>•</span>
              <span>Goal: {user.goal.replace('_', ' ')}</span>
            </>
          )}
        </div>
      </div>

      {/* Dashboard Content */}
      {getDashboardContent()}
    </div>
  )
}