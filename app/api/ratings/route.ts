import { getRatings, createRating } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const rateeId = request.nextUrl.searchParams.get('rateeId');
    
    if (rateeId) {
      const ratings = await getRatings(rateeId);
      return NextResponse.json(ratings);
    }

    return NextResponse.json([]);
  } catch (error) {
    console.error('Error fetching ratings:', error);
    return NextResponse.json({ error: 'Failed to fetch ratings' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      raterId,
      rateeId,
      escrowId,
      rating,
      comment,
    } = body;

    if (!raterId || !rateeId || !rating || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Missing required fields or invalid rating' },
        { status: 400 }
      );
    }

    const newRating = await createRating({
      rater_id: raterId,
      ratee_id: rateeId,
      escrow_id: escrowId,
      rating,
      comment: comment || '',
    });

    return NextResponse.json(newRating, { status: 201 });
  } catch (error) {
    console.error('Error creating rating:', error);
    return NextResponse.json({ error: 'Failed to create rating' }, { status: 500 });
  }
}
