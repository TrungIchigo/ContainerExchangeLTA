'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Container, Plus, Search, Filter } from 'lucide-react'

// import { useAuth } from '@/components/providers/AuthProvider' // Unused
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

interface ListingsPageProps {
  params: Promise<{
    locale: string
  }>
}

/**
 * Listings management page
 * @description Page for managing container listings
 * @param params - Route parameters including locale
 */
export default function ListingsPage({ params }: ListingsPageProps) {
  const resolvedParams = React.use(params)
  const [listings, setListings] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  
  // const { user } = useAuth() // Unused
  const router = useRouter()

  /**
   * Load listings data
   * @description Fetches user's container listings
   */
  const loadListings = useCallback(async () => {
    try {
      setIsLoading(true)
      // TODO: Implement actual API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setListings([])
    } catch (error) {
      console.error('Failed to load listings:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadListings()
  }, [loadListings])

  return (
    <div className="container mx-auto py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Listings</h1>
          <p className="text-muted-foreground">
            Manage your container listings
          </p>
        </div>
        <Button onClick={() => router.push(`/${resolvedParams.locale}/dashboard/listings/create`)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Listing
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Container Listings</CardTitle>
          <CardDescription>
            View and manage all your container listings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search listings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>
          
          {isLoading ? (
            <div className="text-center py-8">
              <Container className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Loading listings...</p>
            </div>
          ) : (
            <div className="text-center py-8">
              <Container className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No listings found</p>
              <p className="text-sm text-muted-foreground mt-2">
                Create your first listing to get started
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}