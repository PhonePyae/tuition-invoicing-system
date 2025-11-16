'use server'

import { createServerClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { Invoice } from '@/lib/types'

export async function createInvoice(data: Omit<Invoice, 'id' | 'created_at' | 'student'>) {
  const supabase = createServerClient()
  
  // Validate required fields
  if (!data.student_id) {
    throw new Error('Student is required')
  }
  if (!data.subjects || data.subjects.length === 0) {
    throw new Error('At least one subject is required')
  }
  if (!data.month) {
    throw new Error('Month is required')
  }
  if (!data.amount || data.amount <= 0) {
    throw new Error('Amount must be greater than 0')
  }
  
  // Generate receipt number in format: RECDDMMYYYYHHmm
  // Use Myanmar time (UTC+6:30)
  const now = new Date()
  
  // Get UTC components
  let utcYear = now.getUTCFullYear()
  let utcMonth = now.getUTCMonth()
  let utcDate = now.getUTCDate()
  let utcHour = now.getUTCHours()
  let utcMinute = now.getUTCMinutes()
  
  // Add 6.5 hours for Myanmar timezone (UTC+6:30)
  utcMinute += 30 // Add 30 minutes first
  if (utcMinute >= 60) {
    utcMinute -= 60
    utcHour += 1
  }
  utcHour += 6 // Add 6 hours
  if (utcHour >= 24) {
    utcHour -= 24
    utcDate += 1
    // Handle month rollover
    const daysInMonth = new Date(utcYear, utcMonth + 1, 0).getDate()
    if (utcDate > daysInMonth) {
      utcDate = 1
      utcMonth += 1
      // Handle year rollover
      if (utcMonth >= 12) {
        utcMonth = 0
        utcYear += 1
      }
    }
  }
  
  const day = String(utcDate).padStart(2, '0')
  const month = String(utcMonth + 1).padStart(2, '0')
  const year = utcYear
  const hour = String(utcHour).padStart(2, '0')
  const minute = String(utcMinute).padStart(2, '0')
  const receiptNumber = `REC${day}${month}${year}${hour}${minute}`
  
  // Clean up data - remove undefined values
  const cleanData = {
    student_id: data.student_id,
    subjects: data.subjects,
    month: data.month,
    amount: data.amount,
    payment_date: data.payment_date || null,
    payment_method: data.payment_method || null,
    received_by: data.received_by || null,
    receipt_number: receiptNumber,
  }
  
  const { data: invoice, error } = await supabase
    .from('invoices')
    .insert(cleanData)
    .select(`
      *,
      student:students(*)
    `)
    .single()

  if (error) {
    console.error('Supabase error:', error)
    throw new Error(error.message || 'Failed to create invoice')
  }
  revalidatePath('/invoices')
  return invoice
}

export async function getInvoices() {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .from('invoices')
    .select(`
      *,
      student:students(*)
    `)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Invoice[]
}

export async function getInvoiceById(id: string) {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .from('invoices')
    .select(`
      *,
      student:students(*)
    `)
    .eq('id', id)
    .single()

  if (error) throw error
  return data as Invoice
}

export async function updateInvoice(id: string, data: Partial<Invoice>) {
  const supabase = createServerClient()
  const { data: invoice, error } = await supabase
    .from('invoices')
    .update(data)
    .eq('id', id)
    .select(`
      *,
      student:students(*)
    `)
    .single()

  if (error) throw error
  revalidatePath('/invoices')
  revalidatePath(`/invoices/${id}`)
  return invoice
}

export async function deleteInvoice(id: string) {
  const supabase = createServerClient()
  const { error } = await supabase
    .from('invoices')
    .delete()
    .eq('id', id)

  if (error) throw error
  revalidatePath('/invoices')
}

