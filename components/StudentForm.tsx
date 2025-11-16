'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Student } from '@/lib/types'
import { useState } from 'react'

const studentSchema = z.object({
  student_id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
  address: z.string().optional(),
  grade: z.string().optional(),
  parent_name: z.string().optional(),
  contact_numbers: z.array(z.string()),
  remark: z.string().optional(),
})

type StudentFormValues = z.infer<typeof studentSchema>

interface StudentFormProps {
  student?: Student
  onSubmit: (data: StudentFormValues) => Promise<void>
  onCancel?: () => void
}

export function StudentForm({ student, onSubmit, onCancel }: StudentFormProps) {
  const [contactNumbers, setContactNumbers] = useState<string[]>(
    student?.contact_numbers || ['']
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<StudentFormValues>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      student_id: student?.student_id || '',
      name: student?.name || '',
      address: student?.address || '',
      grade: student?.grade || '',
      parent_name: student?.parent_name || '',
      contact_numbers: student?.contact_numbers || [],
      remark: student?.remark || '',
    },
  })

  const handleSubmit = async (data: StudentFormValues) => {
    setIsSubmitting(true)
    try {
      const filteredContacts = contactNumbers.filter((c) => c.trim() !== '')
      await onSubmit({ ...data, contact_numbers: filteredContacts })
    } finally {
      setIsSubmitting(false)
    }
  }

  const addContactField = () => {
    setContactNumbers([...contactNumbers, ''])
  }

  const removeContactField = (index: number) => {
    setContactNumbers(contactNumbers.filter((_, i) => i !== index))
  }

  const updateContactNumber = (index: number, value: string) => {
    const updated = [...contactNumbers]
    updated[index] = value
    setContactNumbers(updated)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="student_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Student ID</FormLabel>
              <FormControl>
                <Input {...field} placeholder="e.g., 2627" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name *</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="grade"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Grade</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="parent_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Parent Name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-2">
          <FormLabel>Contact Numbers</FormLabel>
          {contactNumbers.map((contact, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={contact}
                onChange={(e) => updateContactNumber(index, e.target.value)}
                placeholder="Contact number"
              />
              {contactNumbers.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => removeContactField(index)}
                >
                  Remove
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" onClick={addContactField}>
            Add Contact Number
          </Button>
        </div>

        <FormField
          control={form.control}
          name="remark"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Remark</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-4">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : student ? 'Update' : 'Create'}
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

