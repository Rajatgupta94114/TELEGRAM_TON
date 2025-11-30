import { getConnections, createConnection } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');

    if (userId) {
      const userConnections = await getConnections(userId);
      return NextResponse.json(userConnections);
    }

    return NextResponse.json([]);
  } catch (error) {
    console.error('Get connections error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, connectedUserId } = await request.json();

    if (!userId || !connectedUserId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newConnection = await createConnection({
      user_id: userId,
      connected_user_id: connectedUserId,
      status: 'connected',
    });

    return NextResponse.json(newConnection);
  } catch (error) {
    console.error('Create connection error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
