import { NextRequest, NextResponse } from 'next/server';
import { validateCredentials, createSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    if (!validateCredentials(email, password)) {
      return NextResponse.json({ error: 'Invalid admin credentials' }, { status: 401 });
    }

    const token = createSessionToken(email);
    const response = NextResponse.json({
      success: true,
      token,
      user: {
        email,
        name: 'Muhammad Maruf (Admin)',
        role: 'admin',
      },
    });

    // Set cookie that works in cross-origin iframes
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: false, // Allows client to also access if needed
      secure: true,
      sameSite: 'none',
      path: '/',
      maxAge: 30 * 24 * 60 * 60, // 30 days
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}
