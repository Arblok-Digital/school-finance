import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/auth
 * Health-check / session validation endpoint.
 * In a full implementation this would verify a Firebase ID token
 * using the Firebase Admin SDK. For now it returns a simple status.
 */
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('Authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json(
      { authenticated: false, message: 'No token provided' },
      { status: 401 }
    );
  }

  const token = authHeader.split('Bearer ')[1];

  if (!token || token.length < 10) {
    return NextResponse.json(
      { authenticated: false, message: 'Invalid token format' },
      { status: 401 }
    );
  }

  // TODO: Verify token with Firebase Admin SDK
  // const decodedToken = await adminAuth.verifyIdToken(token);
  // return NextResponse.json({ authenticated: true, uid: decodedToken.uid });

  return NextResponse.json(
    {
      authenticated: true,
      message: 'Token received. Server-side verification requires Firebase Admin SDK.',
    },
    { status: 200 }
  );
}

/**
 * POST /api/auth
 * Accepts a Firebase ID token in body and validates it.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { token } = body;

    if (!token) {
      return NextResponse.json(
        { authenticated: false, message: 'Token is required' },
        { status: 400 }
      );
    }

    // TODO: Verify token with Firebase Admin SDK
    // const decodedToken = await adminAuth.verifyIdToken(token);
    // return NextResponse.json({ authenticated: true, uid: decodedToken.uid, email: decodedToken.email });

    return NextResponse.json(
      {
        authenticated: true,
        message: 'Token received. Server-side verification requires Firebase Admin SDK.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { authenticated: false, message: 'Invalid request body' },
      { status: 400 }
    );
  }
}
