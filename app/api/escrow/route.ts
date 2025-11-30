import { getAllEscrow, createEscrow, updateEscrow } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const applicationId = request.nextUrl.searchParams.get('applicationId');
    const escrows = await getAllEscrow();

    if (applicationId) {
      const escrow = escrows.find((e: any) => e.application_id === applicationId);
      return NextResponse.json(escrow || null);
    }

    return NextResponse.json(escrows);
  } catch (error) {
    console.error('Error fetching escrows:', error);
    return NextResponse.json({ error: 'Failed to fetch escrows' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      applicationId,
      companyId,
      candidateId,
      jobTitle,
      startDate,
      endDate,
      amount,
      currency,
      description,
      terms,
    } = body;

    if (!applicationId || !companyId || !candidateId || !startDate || !endDate || !amount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newEscrow = await createEscrow({
      application_id: applicationId,
      company_id: companyId,
      candidate_id: candidateId,
      job_title: jobTitle,
      start_date: startDate,
      end_date: endDate,
      amount,
      currency: currency || 'TON',
      description,
      terms,
      status: 'active',
      confirmation_status: 'pending',
    });

    return NextResponse.json(newEscrow, { status: 201 });
  } catch (error) {
    console.error('Error creating escrow:', error);
    return NextResponse.json({ error: 'Failed to create escrow' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, confirmationStatus, paymentStatus } = body;

    if (!id) {
      return NextResponse.json({ error: 'Missing escrow id' }, { status: 400 });
    }

    const updates: any = {};
    if (status) updates.status = status;
    if (confirmationStatus) updates.confirmation_status = confirmationStatus;
    if (paymentStatus) updates.payment_status = paymentStatus;

    const updatedEscrow = await updateEscrow(id, updates);
    return NextResponse.json(updatedEscrow);
  } catch (error) {
    console.error('Error updating escrow:', error);
    return NextResponse.json({ error: 'Failed to update escrow' }, { status: 500 });
  }
}
