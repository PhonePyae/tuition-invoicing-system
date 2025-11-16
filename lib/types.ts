export interface Student {
  id: string
  student_id?: string
  name: string
  address?: string
  grade?: string
  parent_name?: string
  contact_numbers: string[]
  remark?: string
  created_at: string
}

export interface Invoice {
  id: string
  student_id: string
  subjects: string[]
  month: string
  amount: number
  payment_date?: string
  payment_method?: string
  received_by?: string
  receipt_number?: string
  created_at: string
  student?: Student
}

export interface Settings {
  id: string
  logo_url?: string
  tuition_name?: string
  tuition_address?: string
  phone_number?: string
  facebook_link?: string
  email?: string
  payment_methods: string[]
  recipients: string[]
}

