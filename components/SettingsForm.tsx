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
import { Settings } from '@/lib/types'
import { useState } from 'react'
import { updateSettings } from '@/lib/actions/settings'
import { supabase } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

const settingsSchema = z.object({
  logo_url: z.string().optional(),
  tuition_name: z.string().optional(),
  tuition_address: z.string().optional(),
  phone_number: z.string().optional(),
  facebook_link: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  payment_methods: z.array(z.string()),
  recipients: z.array(z.string()),
})

type SettingsFormValues = z.infer<typeof settingsSchema>

interface SettingsFormProps {
  initialSettings: Settings
}

export function SettingsForm({ initialSettings }: SettingsFormProps) {
  const [paymentMethods, setPaymentMethods] = useState<string[]>(
    initialSettings.payment_methods || ['']
  )
  const [recipients, setRecipients] = useState<string[]>(
    initialSettings.recipients || ['']
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const router = useRouter()

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      logo_url: initialSettings.logo_url || '',
      tuition_name: initialSettings.tuition_name || '',
      tuition_address: initialSettings.tuition_address || '',
      phone_number: initialSettings.phone_number || '',
      facebook_link: initialSettings.facebook_link || '',
      email: initialSettings.email || '',
      payment_methods: initialSettings.payment_methods || [],
      recipients: initialSettings.recipients || [],
    },
  })

  const handleSubmit = async (data: SettingsFormValues) => {
    setIsSubmitting(true)
    try {
      let logoUrl = data.logo_url

      // Upload logo if file is selected
      if (logoFile) {
        const fileExt = logoFile.name.split('.').pop()
        const fileName = `${Date.now()}.${fileExt}`
        const filePath = `logos/${fileName}`

        const { error: uploadError, data: uploadData } = await supabase.storage
          .from('logos')
          .upload(filePath, logoFile)

        if (uploadError) {
          if (uploadError.message?.includes('Bucket not found') || uploadError.message?.includes('not found')) {
            throw new Error(
              'Storage bucket "logos" not found. Please create it in Supabase:\n\n' +
              '1. Go to Supabase Dashboard → Storage\n' +
              '2. Click "New bucket"\n' +
              '3. Name it: logos\n' +
              '4. Make it Public\n' +
              '5. Click "Create bucket"'
            )
          }
          throw uploadError
        }

        const {
          data: { publicUrl },
        } = supabase.storage.from('logos').getPublicUrl(filePath)
        logoUrl = publicUrl
      }

      const filteredPaymentMethods = paymentMethods.filter(
        (m) => m.trim() !== ''
      )
      const filteredRecipients = recipients.filter((r) => r.trim() !== '')

      await updateSettings({
        ...data,
        logo_url: logoUrl,
        payment_methods: filteredPaymentMethods,
        recipients: filteredRecipients,
      })

      router.refresh()
      alert('Settings saved successfully!')
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to save settings'
      alert(errorMessage)
      console.error('Settings save error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const addPaymentMethod = () => {
    setPaymentMethods([...paymentMethods, ''])
  }

  const removePaymentMethod = (index: number) => {
    setPaymentMethods(paymentMethods.filter((_, i) => i !== index))
  }

  const updatePaymentMethod = (index: number, value: string) => {
    const updated = [...paymentMethods]
    updated[index] = value
    setPaymentMethods(updated)
  }

  const addRecipient = () => {
    setRecipients([...recipients, ''])
  }

  const removeRecipient = (index: number) => {
    setRecipients(recipients.filter((_, i) => i !== index))
  }

  const updateRecipient = (index: number, value: string) => {
    const updated = [...recipients]
    updated[index] = value
    setRecipients(updated)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="logo_url"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Logo</FormLabel>
              <FormControl>
                <div className="space-y-2">
                  {initialSettings.logo_url && !logoFile && (
                    <img
                      src={initialSettings.logo_url}
                      alt="Logo"
                      className="h-20 w-20 object-contain"
                    />
                  )}
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        setLogoFile(file)
                      }
                    }}
                  />
                  <Input type="hidden" {...field} />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="tuition_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tuition Name</FormLabel>
              <FormControl>
                <Input {...field} placeholder="e.g., ABC Tuition Center" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="tuition_address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tuition Address</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone_number"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone Number</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="facebook_link"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Facebook Link</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-2">
          <FormLabel>Payment Methods</FormLabel>
          {paymentMethods.map((method, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={method}
                onChange={(e) => updatePaymentMethod(index, e.target.value)}
                placeholder="Payment method"
              />
              {paymentMethods.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => removePaymentMethod(index)}
                >
                  Remove
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" onClick={addPaymentMethod}>
            Add Payment Method
          </Button>
        </div>

        <div className="space-y-2">
          <FormLabel>Recipients</FormLabel>
          {recipients.map((recipient, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={recipient}
                onChange={(e) => updateRecipient(index, e.target.value)}
                placeholder="Recipient name"
              />
              {recipients.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => removeRecipient(index)}
                >
                  Remove
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" onClick={addRecipient}>
            Add Recipient
          </Button>
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save Settings'}
        </Button>
      </form>
    </Form>
  )
}

