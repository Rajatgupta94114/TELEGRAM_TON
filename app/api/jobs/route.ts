import { getAllJobs, createJob } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const jobs = await getAllJobs();
    return NextResponse.json(jobs);
  } catch (error) {
    console.error('Get jobs error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, description, company, location, salary, skills, jobType, createdBy } = await request.json();

    if (!title || !description || !location || !createdBy) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newJob = await createJob({
      title,
      description,
      company_name: company,
      location,
      salary: salary || null,
      job_type: jobType,
      skills: skills || [],
      company_id: createdBy,
    });

    return NextResponse.json(newJob);
  } catch (error) {
    console.error('Create job error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
