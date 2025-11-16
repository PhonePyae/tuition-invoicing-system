import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    // Get credentials from environment variables
    const validUsername = process.env.ADMIN_USERNAME
    const validPassword = process.env.ADMIN_PASSWORD

    if (!validUsername || !validPassword) {
      return NextResponse.json(
        { error: 'Server configuration error. Please contact administrator.' },
        { status: 500 }
      )
    }

    // Validate credentials
    if (username === validUsername && password === validPassword) {
      // Create auth token (valid for 24 hours)
      const expiresAt = Date.now() + 24 * 60 * 60 * 1000 // 24 hours
      const tokenData = {
        username,
        expiresAt,
      }
      
      // Base64 encode the token data
      const token = btoa(JSON.stringify(tokenData))

      return NextResponse.json({
        success: true,
        token,
        expiresAt,
      })
    } else {
      return NextResponse.json(
        { error: 'Invalid username or password' },
        { status: 401 }
      )
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Login failed. Please try again.' },
      { status: 500 }
    )
  }
}

