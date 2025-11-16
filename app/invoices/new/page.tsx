'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { InvoiceForm } from '@/components/InvoiceForm'
import { createInvoice } from '@/lib/actions/invoices'
import { getStudents } from '@/lib/actions/students'
import { getSettings } from '@/lib/actions/settings'
import { RefreshCw } from 'lucide-react'
import type { Student, Settings } from '@/lib/types'

export default function NewInvoicePage() {
  const [students, setStudents] = useState<Student[]>([])
  const [settings, setSettings] = useState<Settings | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const loadData = async () => {
    try {
      const [studentsData, settingsData] = await Promise.all([
        getStudents(),
        getSettings(),
      ])
      setStudents(studentsData)
      setSettings(settingsData)
    } catch (error) {
      console.error('Failed to load data:', error)
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  // Refresh data when page becomes visible (e.g., when navigating back from students page)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && !isLoading) {
        setIsRefreshing(true)
        loadData()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [isLoading])

  const handleRefresh = () => {
    setIsRefreshing(true)
    loadData()
  }

  async function handleSubmit(data: Parameters<typeof createInvoice>[0]) {
    try {
      await createInvoice(data)
      // Don't redirect here - let the client handle it to avoid NEXT_REDIRECT error
    } catch (error: any) {
      console.error('Server error creating invoice:', error)
      throw new Error(error?.message || 'Failed to create invoice')
    }
  }

  if (isLoading) {
    return (
      <div className="container mx-auto py-4 sm:py-6 md:py-8 px-4">
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">Loading...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!settings) {
    return (
      <div className="container mx-auto py-4 sm:py-6 md:py-8 px-4">
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">Failed to load settings</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-4 sm:py-6 md:py-8 px-4">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Create New Invoice</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Refreshing...' : 'Refresh Students'}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <InvoiceForm students={students} settings={settings} onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </div>
  )
}

