'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Invoice, Student, Settings } from '@/lib/types'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, ChevronsUpDown, CalendarIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Calendar } from '@/components/ui/calendar'
import { format } from 'date-fns'

const invoiceSchema = z.object({
  student_id: z.string().min(1, 'Student is required'),
  subjects: z.array(z.string()), // Validation handled manually
  month: z.string().min(1, 'Month is required'),
  amount: z.number().min(0, 'Amount must be positive'),
  payment_date: z.string().optional(),
  payment_method: z.string().optional(),
  received_by: z.string().optional(),
})

type InvoiceFormValues = z.infer<typeof invoiceSchema>

interface InvoiceFormProps {
  invoice?: Invoice
  students: Student[]
  settings: Settings
  onSubmit: (data: InvoiceFormValues) => Promise<void>
  onCancel?: () => void
}

export function InvoiceForm({
  invoice,
  students,
  settings,
  onSubmit,
  onCancel,
}: InvoiceFormProps) {
  const router = useRouter()
  const [subjects, setSubjects] = useState<string[]>(
    invoice?.subjects || ['']
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [studentOpen, setStudentOpen] = useState(false)

  const form = useForm<InvoiceFormValues>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      student_id: invoice?.student_id || '',
      subjects: invoice?.subjects || [],
      month: invoice?.month || '',
      amount: invoice?.amount || 0,
      payment_date: invoice?.payment_date || '',
      payment_method: invoice?.payment_method || '',
      received_by: invoice?.received_by || '',
    },
  })

  const handleSubmit = async (data: InvoiceFormValues) => {
    setIsSubmitting(true)
    try {
      const filteredSubjects = subjects.filter((s) => s.trim() !== '')
      if (filteredSubjects.length === 0) {
        alert('Please add at least one subject')
        setIsSubmitting(false)
        return
      }
      
      // Prepare the data with filtered subjects
      const invoiceData = {
        ...data,
        subjects: filteredSubjects,
        // Ensure optional fields are either strings or undefined, not empty strings
        payment_method: data.payment_method || undefined,
        received_by: data.received_by || undefined,
        payment_date: data.payment_date || undefined,
      }
      
      console.log('Submitting invoice data:', invoiceData)
      await onSubmit(invoiceData)
      // If we get here, the invoice was created successfully
      // Redirect to invoices list
      router.push('/invoices')
      router.refresh()
    } catch (error: any) {
      // NEXT_REDIRECT is not an error - it's how Next.js handles redirects
      // Check if it's a redirect error by looking at the error message or digest
      if (
        error?.message === 'NEXT_REDIRECT' ||
        error?.digest?.startsWith('NEXT_REDIRECT') ||
        error?.message?.includes('NEXT_REDIRECT')
      ) {
        // This is a redirect from server action, redirect client-side instead
        router.push('/invoices')
        router.refresh()
        return
      }
      
      // It's a real error, show it to the user
      console.error('Error creating invoice:', error)
      const errorMessage = error?.message || 'Failed to create invoice. Please check the console for details.'
      alert(`Error: ${errorMessage}`)
      setIsSubmitting(false)
    }
  }

  const addSubjectField = () => {
    setSubjects([...subjects, ''])
  }

  const removeSubjectField = (index: number) => {
    setSubjects(subjects.filter((_, i) => i !== index))
  }

  const updateSubject = (index: number, value: string) => {
    const updated = [...subjects]
    updated[index] = value
    setSubjects(updated)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="student_id"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Student *</FormLabel>
              <Popover open={studentOpen} onOpenChange={setStudentOpen}>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={studentOpen}
                      className={cn(
                        'w-full justify-between',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      {field.value
                        ? (() => {
                            const student = students.find((s) => s.id === field.value)
                            if (!student) return 'Select a student'
                            const parts = [student.name]
                            if (student.student_id) parts.push(`ID: ${student.student_id}`)
                            if (student.grade) parts.push(`Grade: ${student.grade}`)
                            return parts.join(' - ')
                          })()
                        : 'Select a student'}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0" align="start">
                  <Command>
                    <CommandInput placeholder="Search student..." />
                    <CommandList>
                      <CommandEmpty>No student found.</CommandEmpty>
                      <CommandGroup>
                        {students.map((student) => (
                          <CommandItem
                            key={student.id}
                            value={`${student.name} ${student.student_id || ''} ${student.grade || ''}`.toLowerCase()}
                            onSelect={() => {
                              form.setValue('student_id', student.id)
                              setStudentOpen(false)
                            }}
                          >
                            <Check
                              className={cn(
                                'mr-2 h-4 w-4',
                                field.value === student.id
                                  ? 'opacity-100'
                                  : 'opacity-0'
                              )}
                            />
                            <div className="flex flex-col">
                              <span className="font-medium">{student.name}</span>
                              <div className="flex flex-col gap-0.5">
                                {student.student_id && (
                                  <span className="text-sm text-muted-foreground">
                                    Student ID: {student.student_id}
                                  </span>
                                )}
                                {student.grade && (
                                  <span className="text-sm text-muted-foreground">
                                    Grade: {student.grade}
                                  </span>
                                )}
                              </div>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-2">
          <FormLabel>Subjects *</FormLabel>
          {subjects.map((subject, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={subject}
                onChange={(e) => updateSubject(index, e.target.value)}
                placeholder="Subject name"
              />
              {subjects.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => removeSubjectField(index)}
                >
                  Remove
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" onClick={addSubjectField}>
            Add Subject
          </Button>
        </div>

        <FormField
          control={form.control}
          name="month"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Month *</FormLabel>
              <FormControl>
                <Input {...field} placeholder="e.g., January 2024" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Amount (MMK) *</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    type="number"
                    step="1"
                    value={isNaN(field.value) ? '' : field.value.toString()}
                    onChange={(e) => {
                      const value = e.target.value
                      if (value === '' || value === '.') {
                        field.onChange(0)
                      } else {
                        const numValue = parseFloat(value)
                        field.onChange(isNaN(numValue) ? 0 : numValue)
                      }
                    }}
                    placeholder="e.g., 300000"
                    className="pr-12"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                    Ks
                  </span>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="payment_date"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Payment Date</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      className={cn(
                        'w-full pl-3 text-left font-normal',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      {field.value ? (
                        format(new Date(field.value), 'PPP')
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value ? new Date(field.value) : undefined}
                    onSelect={(date) => {
                      field.onChange(date ? format(date, 'yyyy-MM-dd') : '')
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="payment_method"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Payment Method</FormLabel>
              <Select onValueChange={field.onChange} value={field.value || ''}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {settings.payment_methods && settings.payment_methods.length > 0 ? (
                    settings.payment_methods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="none" disabled>
                      No payment methods configured
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="received_by"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Received By</FormLabel>
              <Select onValueChange={field.onChange} value={field.value || ''}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select recipient" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {settings.recipients && settings.recipients.length > 0 ? (
                    settings.recipients.map((recipient) => (
                      <SelectItem key={recipient} value={recipient}>
                        {recipient}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="none" disabled>
                      No recipients configured
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-4">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : invoice ? 'Update' : 'Create'}
          </Button>
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Form>
  )
}

