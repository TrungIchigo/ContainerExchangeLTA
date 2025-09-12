'use client'

import React, { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useLocale } from 'next-intl'
import { 
  Container, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Package, 
  Bell,
  Search,
  Filter,
  Plus
} from 'lucide-react'

import { useAuth } from '@/components/providers/AuthProvider'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatPriceWithLocale } from '@/utils'
// import { Input } from '@/components/ui/input' // Unused import

interface DashboardPageProps {
  params: Promise<{
    locale: string
  }>
}

interface DashboardStats {
  totalListings: number
  activeTransactions: number
  totalRevenue: number
  pendingRequests: number
}

interface RecentActivity {
  id: string
  type: 'listing' | 'transaction' | 'request'
  title: string
  description: string
  timestamp: string
  status: 'pending' | 'active' | 'completed'
}

/**
 * Dashboard page component
 * @description Main dashboard showing overview, stats, and recent activities
 * @param params - Route parameters including locale
 */
export default function DashboardPage({ params }: DashboardPageProps) {
  const resolvedParams = React.use(params)
  // const t = useTranslations() // Unused
  const locale = useLocale()
  const [stats, setStats] = useState<DashboardStats>({
    totalListings: 0,
    activeTransactions: 0,
    totalRevenue: 0,
    pendingRequests: 0,
  })
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([])
  const [isLoading, setIsLoading] = useState(true)
  
  const { user, profile } = useAuth()
  const router = useRouter()

  /**
   * Load dashboard data
   * @description Fetches dashboard statistics and recent activities
   */
  const loadDashboardData = useCallback(async () => {
    try {
      setIsLoading(true)
      
      // TODO: Replace with actual API calls
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock data for demonstration
      setStats({
        totalListings: 24,
        activeTransactions: 8,
        totalRevenue: 5208, // USD (will be converted based on locale)
        pendingRequests: 12,
      })
      
      setRecentActivities([
        {
          id: '1',
          type: 'listing',
          title: 'New Container Listed',
          description: '20ft Dry Container - TCLU1234567',
          timestamp: '2 hours ago',
          status: 'active'
        },
        {
          id: '2',
          type: 'transaction',
          title: 'Transaction Completed',
          description: `Sale to ABC Logistics - ${formatPriceWithLocale(5200, 'USD', locale)}`,
          timestamp: '4 hours ago',
          status: 'completed'
        },
        {
          id: '3',
          type: 'request',
          title: 'New Container Request',
          description: '40ft High Cube - Ho Chi Minh City',
          timestamp: '6 hours ago',
          status: 'pending'
        },
      ])
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setIsLoading(false)
    }
  }, [locale])

  useEffect(() => {
    loadDashboardData()
  }, [loadDashboardData])



  /**
   * Get status color
   * @description Returns appropriate color class for status
   * @param status - Activity status
   * @returns Tailwind color class
   */
  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900'
      case 'active':
        return 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900'
      case 'pending':
        return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900'
      default:
        return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Dashboard
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Welcome back, {profile?.firstName || user?.email}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                New Listing
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Listings
              </CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalListings}</div>
              <p className="text-xs text-muted-foreground">
                +2 from last month
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Transactions
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeTransactions}</div>
              <p className="text-xs text-muted-foreground">
                +4 from last week
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Revenue
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatPriceWithLocale(stats.totalRevenue, 'USD', locale)}
              </div>
              <p className="text-xs text-muted-foreground">
                +12% from last month
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Pending Requests
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingRequests}</div>
              <p className="text-xs text-muted-foreground">
                +3 new today
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activities */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>
                  Your latest container trading activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start space-x-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex-shrink-0">
                        {activity.type === 'listing' && (
                          <Container className="h-5 w-5 text-blue-600" />
                        )}
                        {activity.type === 'transaction' && (
                          <DollarSign className="h-5 w-5 text-green-600" />
                        )}
                        {activity.type === 'request' && (
                          <Users className="h-5 w-5 text-orange-600" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {activity.title}
                          </p>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                            {activity.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {activity.description}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          {activity.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Common tasks and shortcuts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => router.push(`/${resolvedParams.locale}/dashboard/listings/new`)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Listing
                </Button>
                
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => router.push(`/${resolvedParams.locale}/dashboard/search`)}
                >
                  <Search className="h-4 w-4 mr-2" />
                  Search Containers
                </Button>
                
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => router.push(`/${resolvedParams.locale}/dashboard/requests`)}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  View Requests
                </Button>
                
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => router.push(`/${resolvedParams.locale}/dashboard/transactions`)}
                >
                  <DollarSign className="h-4 w-4 mr-2" />
                  Manage Transactions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}