'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { getInvoices } from '@/lib/actions/invoices'
import { Badge } from '@/components/ui/badge'
import { Plus, Eye, Search } from 'lucide-react'
import { InvoiceActions } from '@/components/InvoiceActions'
import { formatMMKNoDecimals } from '@/lib/utils/currency'
import type { Invoice } from '@/lib/types'

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  const loadInvoices = async () => {
    try {
      const data = await getInvoices()
      setInvoices(data)
    } catch (error) {
      console.error('Failed to load invoices:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadInvoices()
  }, [])

  // Filter invoices based on search query
  const filteredInvoices = invoices.filter((invoice) => {
    const query = searchQuery.toLowerCase()
    const matchesReceiptNumber = invoice.receipt_number?.toLowerCase().includes(query)
    const matchesStudentName = invoice.student?.name?.toLowerCase().includes(query)
    return matchesReceiptNumber || matchesStudentName
  })

  if (isLoading) {
    return (
      <div className="container mx-auto py-8">
        <div className="flex justify-center items-center h-64">
          <p className="text-muted-foreground">Loading invoices...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-4 sm:py-6 md:py-8 px-4">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Invoices</h1>
        <Link href="/invoices/new" className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            New Invoice
          </Button>
        </Link>
      </div>

      {/* Search Box */}
      <div className="mb-6">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by receipt # or student name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        {searchQuery && (
          <p className="text-sm text-muted-foreground mt-2">
            Found {filteredInvoices.length} invoice{filteredInvoices.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {invoices.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">No invoices found.</p>
            <Link href="/invoices/new" className="mt-4 inline-block">
              <Button>Create First Invoice</Button>
            </Link>
          </CardContent>
        </Card>
      ) : filteredInvoices.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              No invoices match your search "{searchQuery}"
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredInvoices.map((invoice) => (
            <Card key={invoice.id}>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                  <div className="flex-1">
                    <CardTitle className="text-lg">
                      {invoice.student?.name || 'Unknown Student'}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {invoice.month}
                    </p>
                  </div>
                  <Badge variant="outline" className="self-start sm:self-auto">
                    {formatMMKNoDecimals(invoice.amount)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p className="break-all">
                    <strong>Receipt #:</strong> {invoice.receipt_number || 'N/A'}
                  </p>
                  <p>
                    <strong>Subjects:</strong> {invoice.subjects.join(', ')}
                  </p>
                  {invoice.payment_date && (
                    <p>
                      <strong>Payment Date:</strong> {invoice.payment_date}
                    </p>
                  )}
                  {invoice.payment_method && (
                    <p>
                      <strong>Payment Method:</strong> {invoice.payment_method}
                    </p>
                  )}
                </div>
                <div className="mt-4 flex flex-col sm:flex-row gap-2">
                  <Link href={`/invoices/${invoice.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </Button>
                  </Link>
                  <InvoiceActions invoiceId={invoice.id} onDelete={loadInvoices} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

