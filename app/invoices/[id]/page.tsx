import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getInvoiceById } from '@/lib/actions/invoices'
import { getSettings } from '@/lib/actions/settings'
import { InvoicePDF } from '@/components/InvoicePDF'
import { PDFDownloadButton } from '@/components/PDFDownloadButton'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatMMKNoDecimals } from '@/lib/utils/currency'

export default async function ViewInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const invoice = await getInvoiceById(id)
  const settings = await getSettings()

  if (!invoice) {
    redirect('/invoices')
  }

  return (
    <div className="container mx-auto py-4 sm:py-6 md:py-8 px-4">
      <div className="mb-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <Link href="/invoices" className="w-full sm:w-auto">
          <Button variant="outline" className="w-full sm:w-auto">← Back to Invoices</Button>
        </Link>
        <PDFDownloadButton invoice={invoice} settings={settings} />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
            <div className="flex-1">
              <CardTitle className="text-lg sm:text-xl">Invoice Details</CardTitle>
              <p className="text-sm text-muted-foreground mt-1 break-all">
                Receipt #: {invoice.receipt_number || 'N/A'}
              </p>
            </div>
            <Badge variant="outline" className="text-base sm:text-lg self-start sm:self-auto">
              {formatMMKNoDecimals(invoice.amount)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Student Information</h3>
              <div className="space-y-1 text-sm">
                <p>
                  <strong>Name:</strong> {invoice.student?.name || 'N/A'}
                </p>
                {invoice.student?.student_id && (
                  <p>
                    <strong>Student ID:</strong> {invoice.student.student_id}
                  </p>
                )}
                <p>
                  <strong>Grade:</strong> {invoice.student?.grade || 'N/A'}
                </p>
                <p>
                  <strong>Address:</strong> {invoice.student?.address || 'N/A'}
                </p>
                <p>
                  <strong>Parent:</strong> {invoice.student?.parent_name || 'N/A'}
                </p>
                <p>
                  <strong>Contacts:</strong>{' '}
                  {invoice.student?.contact_numbers?.join(', ') || 'N/A'}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Invoice Information</h3>
              <div className="space-y-1 text-sm">
                <p>
                  <strong>Month:</strong> {invoice.month}
                </p>
                <p>
                  <strong>Subjects:</strong> {invoice.subjects.join(', ')}
                </p>
                <p>
                  <strong>Amount:</strong> {formatMMKNoDecimals(invoice.amount)}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Payment Information</h3>
              <div className="space-y-1 text-sm">
                <p>
                  <strong>Payment Date:</strong>{' '}
                  {invoice.payment_date
                    ? new Date(invoice.payment_date).toLocaleDateString()
                    : 'N/A'}
                </p>
                <p>
                  <strong>Payment Method:</strong>{' '}
                  {invoice.payment_method || 'N/A'}
                </p>
                <p>
                  <strong>Received By:</strong> {invoice.received_by || 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

