'use server'

import { createServerClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { Student } from '@/lib/types'

export async function createStudent(data: Omit<Student, 'id' | 'created_at'>) {
  const supabase = createServerClient()
  const { data: student, error } = await supabase
    .from('students')
    .insert(data)
    .select()
    .single()

  if (error) throw error
  revalidatePath('/students')
  return student
}

export async function getStudents() {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .from('students')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Student[]
}

export async function getStudentById(id: string) {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .from('students')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as Student
}

export async function updateStudent(id: string, data: Partial<Student>) {
  const supabase = createServerClient()
  const { data: student, error } = await supabase
    .from('students')
    .update(data)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  revalidatePath('/students')
  revalidatePath(`/students/${id}`)
  return student
}

export async function deleteStudent(id: string) {
  const supabase = createServerClient()
  const { error } = await supabase
    .from('students')
    .delete()
    .eq('id', id)

  if (error) throw error
  revalidatePath('/students')
}

