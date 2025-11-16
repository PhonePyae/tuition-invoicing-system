'use server'

import { createServerClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { Settings } from '@/lib/types'

export async function getSettings() {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .from('settings')
    .select('*')
    .limit(1)
    .single()

  if (error) {
    // If no settings exist, create default
    const { data: newSettings, error: insertError } = await supabase
      .from('settings')
      .insert({})
      .select()
      .single()
    
    if (insertError) throw insertError
    return newSettings as Settings
  }

  return data as Settings
}

export async function updateSettings(data: Partial<Settings>) {
  const supabase = createServerClient()
  
  // Get existing settings or create new
  const existing = await getSettings()
  
  const { data: settings, error } = await supabase
    .from('settings')
    .update(data)
    .eq('id', existing.id)
    .select()
    .single()

  if (error) throw error
  revalidatePath('/settings')
  return settings
}

