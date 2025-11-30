import { getUserByEmail, createUser, updateUser } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { username, walletAddress, role, email } = await request.json();

    if (!username || !role) {
      return NextResponse.json(
        { error: 'Username and role are required' },
        { status: 400 }
      );
    }

    // Use email if provided, otherwise generate from username
    const userEmail = email || `${username.toLowerCase().replace(/\s+/g, '.')}@jobezzy.local`;

    // Check if user exists by email
    let user = await getUserByEmail(userEmail).catch(() => null);

    if (user) {
      // Update wallet if provided
      if (walletAddress && walletAddress !== user.wallet_address) {
        user = await updateUser(user.id, { wallet_address: walletAddress });
      }
    } else {
      // Create new user
      user = await createUser({
        email: userEmail,
        name: username,
        role: role as 'company' | 'candidate',
        wallet_address: walletAddress || undefined,
        kyc_status: 'pending',
      });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
