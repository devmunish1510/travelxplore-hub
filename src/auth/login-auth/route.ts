import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  rememberMe: z.boolean().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = loginSchema.parse(body);

    // In a real application, you would:
    // 1. Check if user exists in database
    // 2. Validate password hash
    // 3. Generate JWT token or session
    // 4. Set cookies if needed

    // For demo purposes, accept specific credentials
    const demoUsers = [
      { email: 'admin@zemita.com', password: 'password123' },
      { email: 'user@example.com', password: 'password123' },
    ];

    const isValidUser = demoUsers.some(
      user => 
        user.email === validatedData.email && 
        user.password === validatedData.password
    );

    if (!isValidUser) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Simulate successful login response
    const response = NextResponse.json({
      success: true,
      message: 'Login successful',
      user: {
        id: '1',
        email: validatedData.email,
        name: 'Demo User',
        role: 'user',
      },
      token: 'demo-jwt-token-12345',
    });

    // Set cookie if rememberMe is true
    if (validatedData.rememberMe) {
      response.cookies.set({
        name: 'auth_token',
        value: 'demo-jwt-token-12345',
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
      });
    }

    return response;

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }

    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}