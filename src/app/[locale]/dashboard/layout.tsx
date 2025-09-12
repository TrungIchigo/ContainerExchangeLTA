'use client'

import React, { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { 
  LayoutDashboard,
  Package,
  Search,
  Users,
  DollarSign,
  Calendar,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  User,
  Building2,
  ChevronDown
} from 'lucide-react'

import { useAuth } from '@/components/providers/AuthProvider'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface DashboardLayoutProps {
  children: React.ReactNode
  params: Promise<{
    locale: string
  }>
}

interface NavigationItem {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  current?: boolean
}

/**
 * Dashboard layout component
 * @description Provides navigation and layout structure for dashboard pages
 * @param children - Child components to render
 * @param params - Route parameters including locale
 */
export default function DashboardLayout({ children, params }: DashboardLayoutProps) {
  const resolvedParams = React.use(params)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  
  const { user, profile, signOut } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  const navigation: NavigationItem[] = [
    {
      name: 'Dashboard',
      href: `/${resolvedParams.locale}/dashboard`,
      icon: LayoutDashboard,
      current: pathname === `/${resolvedParams.locale}/dashboard`
    },
    {
      name: 'My Listings',
      href: `/${resolvedParams.locale}/dashboard/listings`,
      icon: Package,
      current: pathname.startsWith(`/${resolvedParams.locale}/dashboard/listings`)
    },
    {
      name: 'Search & Browse',
      href: `/${resolvedParams.locale}/dashboard/search`,
      icon: Search,
      current: pathname.startsWith(`/${resolvedParams.locale}/dashboard/search`)
    },
    {
      name: 'Requests',
      href: `/${resolvedParams.locale}/dashboard/requests`,
      icon: Users,
      current: pathname.startsWith(`/${resolvedParams.locale}/dashboard/requests`)
    },
    {
      name: 'Transactions',
      href: `/${resolvedParams.locale}/dashboard/transactions`,
      icon: DollarSign,
      current: pathname.startsWith(`/${resolvedParams.locale}/dashboard/transactions`)
    },
    {
      name: 'Schedule',
      href: `/${resolvedParams.locale}/dashboard/schedule`,
      icon: Calendar,
      current: pathname.startsWith(`/${resolvedParams.locale}/dashboard/schedule`)
    },
    {
      name: 'Settings',
      href: `/${resolvedParams.locale}/dashboard/settings`,
      icon: Settings,
      current: pathname.startsWith(`/${resolvedParams.locale}/dashboard/settings`)
    },
  ]

  /**
   * Handle user logout
   * @description Signs out user and redirects to login page
   */
  const handleLogout = async () => {
    try {
      await signOut()
      router.push(`/${resolvedParams.locale}/auth/login`)
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  /**
   * Get user display name
   * @description Returns formatted user name or email
   * @returns User display name
   */
  const getUserDisplayName = (): string => {
    if (profile?.firstName && profile?.lastName) {
      return `${profile.firstName} ${profile.lastName}`
    }
    return user?.email || 'User'
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" />
        </div>
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <Building2 className="h-8 w-8 text-blue-600" />
            <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">
              i-Container
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="mt-4 px-2">
          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`
                    group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors
                    ${item.current
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
                    }
                  `}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className={`
                    mr-3 h-5 w-5 flex-shrink-0
                    ${item.current
                      ? 'text-blue-500 dark:text-blue-300'
                      : 'text-gray-400 group-hover:text-gray-500 dark:group-hover:text-gray-300'
                    }
                  `} />
                  {item.name}
                </Link>
              )
            })}
          </div>
        </nav>

        {/* User profile section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="relative">
            <Button
              variant="ghost"
              className="w-full justify-start p-2 h-auto"
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
            >
              <div className="flex items-center w-full">
                <div className="flex-shrink-0">
                  <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                    <User className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                  </div>
                </div>
                <div className="ml-3 flex-1 text-left">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {getUserDisplayName()}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {profile?.companyName || 'Company'}
                  </p>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </div>
            </Button>

            {/* Profile dropdown */}
            {profileMenuOpen && (
              <Card className="absolute bottom-full left-0 right-0 mb-2 p-2">
                <div className="space-y-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => {
                      router.push(`/${resolvedParams.locale}/dashboard/profile`)
                      setProfileMenuOpen(false)
                    }}
                  >
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => {
                      router.push(`/${resolvedParams.locale}/dashboard/settings`)
                      setProfileMenuOpen(false)
                    }}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900"
                    onClick={() => {
                      handleLogout()
                      setProfileMenuOpen(false)
                    }}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Mobile header */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between h-16 px-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center">
              <Building2 className="h-6 w-6 text-blue-600" />
              <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">
                i-Container
              </span>
            </div>
            <Button variant="ghost" size="sm">
              <Bell className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1">
          {children}
        </main>
      </div>

      {/* Click outside to close profile menu */}
      {profileMenuOpen && (
        <div 
          className="fixed inset-0 z-30"
          onClick={() => setProfileMenuOpen(false)}
        />
      )}
    </div>
  )
}