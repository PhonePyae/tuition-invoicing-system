'use client'

import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { InvoicePDF } from './InvoicePDF'
import { Invoice, Settings } from '@/lib/types'
import { pdf } from '@react-pdf/renderer'

interface PDFDownloadButtonProps {
  invoice: Invoice
  settings: Settings
}

export function PDFDownloadButton({
  invoice,
  settings,
}: PDFDownloadButtonProps) {
  const handleDownload = async () => {
    const doc = <InvoicePDF invoice={invoice} settings={settings} />
    const asPdf = pdf(doc)
    const blob = await asPdf.toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `invoice-${invoice.receipt_number || invoice.id}.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <Button onClick={handleDownload} className="w-full sm:w-auto">
      <Download className="mr-2 h-4 w-4" />
      Download PDF
    </Button>
  )
}

