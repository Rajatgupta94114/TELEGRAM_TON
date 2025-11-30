import { getApplicationsByJob, getApplicationsByCandidate, getAllApplications, createApplication, updateApplication } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const jobId = searchParams.get('jobId');
    const candidateId = searchParams.get('candidateId');

    if (jobId) {
      const applications = await getApplicationsByJob(jobId);
      return NextResponse.json(applications);
    }

    if (candidateId) {
      const applications = await getApplicationsByCandidate(candidateId);
      return NextResponse.json(applications);
    }

    // Return all applications if no filters provided
    const applications = await getAllApplications();
    return NextResponse.json(applications);
  } catch (error) {
    console.error('Error fetching applications:', error);
    return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { jobId, candidateId, candidateName, details, status = 'pending' } = body;

    if (!jobId || !candidateId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newApplication = await createApplication({
      job_id: jobId,
      candidate_id: candidateId,
      candidate_name: candidateName,
      resume_url: null,
      details: details || {},
      status,
    });

    return NextResponse.json(newApplication, { status: 201 });
  } catch (error) {
    console.error('Error creating application:', error);
    return NextResponse.json({ error: 'Failed to create application' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, escrowContractId, escrow_contract_id, contractAccepted, contract_accepted, contractAcceptedAt, contract_accepted_at } = body;

    if (!id) {
      return NextResponse.json({ error: 'Missing application id' }, { status: 400 });
    }

    const updates: any = {};
    if (status) updates.status = status;
    if (escrowContractId) updates.escrow_contract_id = escrowContractId;
    if (escrow_contract_id) updates.escrow_contract_id = escrow_contract_id;
    if (contractAccepted !== undefined) updates.contract_accepted = contractAccepted;
    if (contract_accepted !== undefined) updates.contract_accepted = contract_accepted;
    if (contractAcceptedAt) updates.contract_accepted_at = contractAcceptedAt;
    if (contract_accepted_at) updates.contract_accepted_at = contract_accepted_at;

    const updatedApplication = await updateApplication(id, updates);
    return NextResponse.json(updatedApplication);
  } catch (error) {
    console.error('Error updating application:', error);
    return NextResponse.json({ error: 'Failed to update application' }, { status: 500 });
  }
}
