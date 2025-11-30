import { getAllUsers } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const users = await getAllUsers();
    // Return only necessary fields
    const publicUsers = users.map((u: any) => ({
      id: u.id,
      name: u.name,
      role: u.role,
      rating: u.rating,
      points_balance: u.points_balance,
    }));
    return NextResponse.json(publicUsers);
  } catch (error) {
    console.error('Get users error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
