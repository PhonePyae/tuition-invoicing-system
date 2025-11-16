import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from '@react-pdf/renderer'
import { Invoice, Settings } from '@/lib/types'

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: 'Helvetica',
    backgroundColor: '#FFFFFF',
  },
  // Header Section
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottom: '3 solid #2563eb',
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  logo: {
    width: 60,
    height: 60,
    marginBottom: 8,
  },
  companyName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 4,
  },
  companyDetails: {
    fontSize: 8,
    color: '#64748b',
    marginBottom: 2,
    lineHeight: 1.3,
  },
  // Invoice Title
  invoiceTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e3a8a',
    letterSpacing: 1,
  },
  receiptNumber: {
    fontSize: 10,
    color: '#475569',
    marginTop: 6,
    fontWeight: 'bold',
  },
  dateText: {
    fontSize: 9,
    color: '#64748b',
    marginTop: 3,
  },
  // Bill To Section
  billToSection: {
    marginTop: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  studentInfoBox: {
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 4,
    borderLeft: '4 solid #2563eb',
  },
  studentName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  studentGrade: {
    fontSize: 9,
    color: '#64748b',
  },
  // Invoice Items Table
  table: {
    marginTop: 15,
    marginBottom: 15,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#1e40af',
    padding: 10,
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 9,
    textTransform: 'uppercase',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottom: '1 solid #e2e8f0',
    padding: 10,
    minHeight: 35,
  },
  tableRowAlt: {
    backgroundColor: '#f8fafc',
  },
  colDescription: {
    width: '50%',
  },
  colMonth: {
    width: '25%',
  },
  colAmount: {
    width: '25%',
    textAlign: 'right',
  },
  // Total Section
  totalSection: {
    marginTop: 15,
    marginLeft: 'auto',
    width: '50%',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 8,
    borderTop: '1 solid #e2e8f0',
  },
  totalRowFinal: {
    backgroundColor: '#1e40af',
    color: '#ffffff',
    padding: 12,
    fontWeight: 'bold',
    fontSize: 12,
  },
  totalLabel: {
    fontSize: 11,
  },
  totalAmount: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  grandTotalLabel: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  grandTotalAmount: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  // Payment Info Section
  paymentSection: {
    marginTop: 25,
    padding: 15,
    backgroundColor: '#f1f5f9',
    borderRadius: 4,
  },
  paymentTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 10,
  },
  paymentRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  paymentLabel: {
    width: '40%',
    fontSize: 9,
    color: '#64748b',
  },
  paymentValue: {
    width: '60%',
    fontSize: 9,
    color: '#1e293b',
    fontWeight: 'bold',
  },
  // Footer
  footer: {
    marginTop: 30,
    paddingTop: 15,
    borderTop: '1 solid #e2e8f0',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    color: '#2563eb',
    fontWeight: 'bold',
    marginBottom: 6,
  },
  footerNote: {
    fontSize: 7,
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 3,
  },
})

interface InvoicePDFProps {
  invoice: Invoice
  settings: Settings
}

export function InvoicePDF({ invoice, settings }: InvoicePDFProps) {
  const formatDate = (date?: string) => {
    if (!date) return 'N/A'
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const formatMMK = (amount: number): string => {
    return `${Math.round(amount).toLocaleString('en-US')} Ks`
  }

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            {settings.logo_url && (
              <Image src={settings.logo_url} style={styles.logo} />
            )}
            {settings.tuition_name && (
              <Text style={styles.companyName}>{settings.tuition_name}</Text>
            )}
            {settings.tuition_address && (
              <Text style={styles.companyDetails}>{settings.tuition_address}</Text>
            )}
            {settings.phone_number && (
              <Text style={styles.companyDetails}>Phone: {settings.phone_number}</Text>
            )}
            {settings.facebook_link && (
              <Text style={styles.companyDetails}>Facebook: {settings.facebook_link}</Text>
            )}
            {settings.email && (
              <Text style={styles.companyDetails}>Email: {settings.email}</Text>
            )}
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.invoiceTitle}>INVOICE</Text>
            {invoice.receipt_number && (
              <Text style={styles.receiptNumber}>Receipt #: {invoice.receipt_number}</Text>
            )}
            <Text style={styles.dateText}>Date: {formatDate(invoice.created_at)}</Text>
          </View>
        </View>

        {/* Bill To Section */}
        <View style={styles.billToSection}>
          <Text style={styles.sectionTitle}>Bill To</Text>
          <View style={styles.studentInfoBox}>
            <Text style={styles.studentName}>{invoice.student?.name || 'N/A'}</Text>
            {invoice.student?.student_id && (
              <Text style={styles.studentGrade}>Student ID: {invoice.student.student_id}</Text>
            )}
            <Text style={styles.studentGrade}>Grade: {invoice.student?.grade || 'N/A'}</Text>
          </View>
        </View>

        {/* Invoice Items Table */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.colDescription}>DESCRIPTION</Text>
            <Text style={styles.colMonth}>MONTH</Text>
            <Text style={styles.colAmount}>AMOUNT</Text>
          </View>
          
          <View style={[styles.tableRow, styles.tableRowAlt]}>
            <View style={styles.colDescription}>
              <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>Tuition Fee</Text>
              <Text style={{ fontSize: 9, color: '#64748b' }}>
                Subjects: {invoice.subjects.join(', ')}
              </Text>
            </View>
            <Text style={styles.colMonth}>{invoice.month}</Text>
            <Text style={styles.colAmount}>{formatMMK(invoice.amount)}</Text>
          </View>
        </View>

        {/* Total Section */}
        <View style={styles.totalSection}>
          <View style={[styles.totalRow, styles.totalRowFinal]}>
            <Text style={styles.grandTotalLabel}>TOTAL AMOUNT</Text>
            <Text style={styles.grandTotalAmount}>{formatMMK(invoice.amount)}</Text>
          </View>
        </View>

        {/* Payment Information */}
        <View style={styles.paymentSection}>
          <Text style={styles.paymentTitle}>Payment Information</Text>
          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>Payment Date:</Text>
            <Text style={styles.paymentValue}>{formatDate(invoice.payment_date)}</Text>
          </View>
          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>Payment Method:</Text>
            <Text style={styles.paymentValue}>{invoice.payment_method || 'N/A'}</Text>
          </View>
          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>Received By:</Text>
            <Text style={styles.paymentValue}>{invoice.received_by || 'N/A'}</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Thank you for your payment!</Text>
          <Text style={styles.footerNote}>
            This is a computer-generated invoice and is valid without signature.
          </Text>
        </View>
      </Page>
    </Document>
  )
}

