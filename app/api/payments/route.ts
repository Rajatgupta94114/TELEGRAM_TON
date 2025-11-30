import { getPaymentsByEscrow, createPayment, updatePayment } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const escrowId = request.nextUrl.searchParams.get('escrowId');
    const candidateId = request.nextUrl.searchParams.get('candidateId');
    
    if (escrowId) {
      const payments = await getPaymentsByEscrow(escrowId);
      return NextResponse.json(payments);
    }

    if (candidateId) {
      // Fetch all payments and filter by candidateId
      const { data, error } = await require('@/lib/supabase').supabase
        .from('payments')
        .select('*')
        .eq('candidate_id', candidateId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return NextResponse.json(data || []);
    }

    return NextResponse.json([]);
  } catch (error) {
    console.error('Error fetching payments:', error);
    return NextResponse.json({ error: 'Failed to fetch payments' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      escrowId,
      companyId,
      candidateId,
      amount,
      currency,
      candidateWalletAddress,
      transactionHash,
      status = 'pending',
    } = body;

    if (!escrowId || !companyId || !candidateId || !amount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newPayment = await createPayment({
      escrow_id: escrowId,
      company_id: companyId,
      candidate_id: candidateId,
      amount,
      currency: currency || 'TON',
      candidate_wallet_address: candidateWalletAddress || null,
      transaction_hash: transactionHash || null,
      status,
    });

    return NextResponse.json(newPayment, { status: 201 });
  } catch (error) {
    console.error('Error creating payment:', error);
    return NextResponse.json({ error: 'Failed to create payment' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, candidateWalletAddress, transactionHash } = body;

    if (!id) {
      return NextResponse.json({ error: 'Missing payment id' }, { status: 400 });
    }

    const updates: any = {};
    if (status) updates.status = status;
    if (candidateWalletAddress) updates.candidate_wallet_address = candidateWalletAddress;
    if (transactionHash) updates.transaction_hash = transactionHash;

    const updatedPayment = await updatePayment(id, updates);
    return NextResponse.json(updatedPayment);
  } catch (error) {
    console.error('Error updating payment:', error);
    return NextResponse.json({ error: 'Failed to update payment' }, { status: 500 });
  }
}
