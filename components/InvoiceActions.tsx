'use client'

import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import { deleteInvoice } from '@/lib/actions/invoices'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface InvoiceActionsProps {
  invoiceId: string
  onDelete?: () => void
}

export function InvoiceActions({ invoiceId, onDelete }: InvoiceActionsProps) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this invoice?')) return

    setIsDeleting(true)
    try {
      await deleteInvoice(invoiceId)
      // Refresh the invoice list
      if (onDelete) {
        onDelete()
      } else {
        // Fallback: refresh the page if no callback provided
        router.refresh()
      }
    } catch (error) {
      alert('Failed to delete invoice')
      console.error(error)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={handleDelete}
      disabled={isDeleting}
      className="w-full sm:w-auto"
    >
      <Trash2 className="mr-2 h-4 w-4" />
      {isDeleting ? 'Deleting...' : 'Delete'}
    </Button>
  )
}

