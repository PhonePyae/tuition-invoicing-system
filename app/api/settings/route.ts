import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'

export async function GET() {
  try {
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
      return NextResponse.json(newSettings)
    }

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const supabase = createServerClient()
    
    // Get existing settings or create new
    const { data: existing } = await supabase
      .from('settings')
      .select('*')
      .limit(1)
      .single()
    
    let settings
    if (existing) {
      const { data, error } = await supabase
        .from('settings')
        .update(body)
        .eq('id', existing.id)
        .select()
        .single()
      
      if (error) throw error
      settings = data
    } else {
      const { data, error } = await supabase
        .from('settings')
        .insert(body)
        .select()
        .single()
      
      if (error) throw error
      settings = data
    }

    return NextResponse.json(settings)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

