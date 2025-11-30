import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

let supabaseInstance: any = null;

// Lazy initialize Supabase client
function getSupabaseClient() {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing Supabase environment variables: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY');
  }
  
  if (!supabaseInstance) {
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
  }
  
  return supabaseInstance;
}

export { getSupabaseClient };
export const supabase = getSupabaseClient();

// User operations
export async function createUser(userData: {
  email: string;
  name: string;
  role: 'company' | 'candidate';
  wallet_address?: string;
  kyc_status?: string;
}) {
  const { data, error } = await supabase
    .from('users')
    .insert([
      {
        email: userData.email,
        name: userData.name,
        role: userData.role,
        wallet_address: userData.wallet_address || null,
        kyc_status: userData.kyc_status || 'pending',
        rating: 0,
        points_balance: 0,
        created_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) throw error;
  return data?.[0];
}

export async function getUser(userId: string) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) throw error;
  return data;
}

export async function getUserByEmail(email: string) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .single();

  if (error && error.code !== 'PGRST116') throw error;
  return data || null;
}

export async function getAllUsers() {
  const { data, error } = await supabase
    .from('users')
    .select('*');

  if (error) throw error;
  return data || [];
}

export async function updateUser(userId: string, updates: any) {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', userId)
    .select();

  if (error) throw error;
  return data?.[0];
}

// Job operations
export async function createJob(jobData: any) {
  const { data, error } = await supabase
    .from('jobs')
    .insert([
      {
        title: jobData.title,
        description: jobData.description,
        company_id: jobData.company_id,
        company_name: jobData.company_name,
        location: jobData.location,
        salary: jobData.salary,
        job_type: jobData.job_type,
        skills: jobData.skills || [],
        created_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) throw error;
  return data?.[0];
}

export async function getJob(jobId: string) {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('id', jobId)
    .single();

  if (error) throw error;
  return data;
}

export async function getAllJobs() {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function getJobsByCompany(companyId: string) {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('company_id', companyId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function updateJob(jobId: string, updates: any) {
  const { data, error } = await supabase
    .from('jobs')
    .update(updates)
    .eq('id', jobId)
    .select();

  if (error) throw error;
  return data?.[0];
}

// Application operations
export async function createApplication(appData: any) {
  const { data, error } = await supabase
    .from('applications')
    .insert([
      {
        job_id: appData.job_id,
        candidate_id: appData.candidate_id,
        candidate_name: appData.candidate_name,
        status: appData.status || 'pending',
        resume_url: appData.resume_url,
        details: appData.details || {},
        created_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) throw error;
  return data?.[0];
}

export async function getApplication(appId: string) {
  const { data, error } = await supabase
    .from('applications')
    .select('*')
    .eq('id', appId)
    .single();

  if (error) throw error;
  return data;
}

export async function getApplicationsByJob(jobId: string) {
  const { data, error } = await supabase
    .from('applications')
    .select('*')
    .eq('job_id', jobId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function getApplicationsByCandidate(candidateId: string) {
  const { data, error } = await supabase
    .from('applications')
    .select('*')
    .eq('candidate_id', candidateId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function getAllApplications() {
  const { data, error } = await supabase
    .from('applications')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function updateApplication(appId: string, updates: any) {
  const { data, error } = await supabase
    .from('applications')
    .update(updates)
    .eq('id', appId)
    .select();

  if (error) throw error;
  return data?.[0];
}

// Connection operations
export async function createConnection(connData: any) {
  const { data, error } = await supabase
    .from('connections')
    .insert([
      {
        user_id: connData.user_id,
        connected_user_id: connData.connected_user_id,
        status: connData.status || 'connected',
        connected_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) throw error;
  return data?.[0];
}

export async function getConnections(userId: string) {
  const { data, error } = await supabase
    .from('connections')
    .select('*')
    .eq('user_id', userId)
    .order('connected_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function updateConnection(connId: string, updates: any) {
  const { data, error } = await supabase
    .from('connections')
    .update(updates)
    .eq('id', connId)
    .select();

  if (error) throw error;
  return data?.[0];
}

// Message operations
export async function createMessage(msgData: any) {
  const { data, error } = await supabase
    .from('messages')
    .insert([
      {
        conversation_id: msgData.conversation_id,
        sender_id: msgData.sender_id,
        receiver_id: msgData.receiver_id,
        message: msgData.message,
        read: msgData.read || false,
        created_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) throw error;
  return data?.[0];
}

export async function getMessages(conversationId: string) {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('conversation_id', conversationId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function updateMessage(msgId: string, updates: any) {
  const { data, error } = await supabase
    .from('messages')
    .update(updates)
    .eq('id', msgId)
    .select();

  if (error) throw error;
  return data?.[0];
}

// Notification operations
export async function createNotification(notifData: any) {
  const { data, error } = await supabase
    .from('notifications')
    .insert([
      {
        sender_id: notifData.sender_id,
        recipient_id: notifData.recipient_id,
        type: notifData.type,
        title: notifData.title,
        message: notifData.message,
        escrow_id: notifData.escrow_id,
        application_id: notifData.application_id,
        read: notifData.read || false,
        created_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) throw error;
  return data?.[0];
}

export async function getNotifications(recipientId: string) {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('recipient_id', recipientId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function updateNotification(notifId: string, updates: any) {
  const { data, error } = await supabase
    .from('notifications')
    .update(updates)
    .eq('id', notifId)
    .select();

  if (error) throw error;
  return data?.[0];
}

// Escrow operations
export async function createEscrow(escrowData: any) {
  const { data, error } = await supabase
    .from('escrow')
    .insert([
      {
        application_id: escrowData.application_id,
        company_id: escrowData.company_id,
        candidate_id: escrowData.candidate_id,
        job_title: escrowData.job_title,
        start_date: escrowData.start_date,
        end_date: escrowData.end_date,
        amount: escrowData.amount,
        currency: escrowData.currency || 'TON',
        description: escrowData.description,
        terms: escrowData.terms,
        status: escrowData.status || 'active',
        confirmation_status: escrowData.confirmation_status || 'pending',
        payment_status: escrowData.payment_status,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) throw error;
  return data?.[0];
}

export async function getEscrow(escrowId: string) {
  const { data, error } = await supabase
    .from('escrow')
    .select('*')
    .eq('id', escrowId)
    .single();

  if (error) throw error;
  return data;
}

export async function getAllEscrow() {
  const { data, error } = await supabase
    .from('escrow')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function updateEscrow(escrowId: string, updates: any) {
  const { data, error } = await supabase
    .from('escrow')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', escrowId)
    .select();

  if (error) throw error;
  return data?.[0];
}

// Payment operations
export async function createPayment(paymentData: any) {
  const { data, error } = await supabase
    .from('payments')
    .insert([
      {
        escrow_id: paymentData.escrow_id,
        company_id: paymentData.company_id,
        candidate_id: paymentData.candidate_id,
        amount: paymentData.amount,
        currency: paymentData.currency || 'TON',
        candidate_wallet_address: paymentData.candidate_wallet_address,
        transaction_hash: paymentData.transaction_hash,
        status: paymentData.status || 'pending',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) throw error;
  return data?.[0];
}

export async function getPayment(paymentId: string) {
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('id', paymentId)
    .single();

  if (error) throw error;
  return data;
}

export async function getPaymentsByEscrow(escrowId: string) {
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('escrow_id', escrowId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function updatePayment(paymentId: string, updates: any) {
  const { data, error } = await supabase
    .from('payments')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', paymentId)
    .select();

  if (error) throw error;
  return data?.[0];
}

// Rating operations
export async function createRating(ratingData: any) {
  const { data, error } = await supabase
    .from('ratings')
    .insert([
      {
        rater_id: ratingData.rater_id,
        ratee_id: ratingData.ratee_id,
        escrow_id: ratingData.escrow_id,
        rating: ratingData.rating,
        comment: ratingData.comment,
        created_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) throw error;
  return data?.[0];
}

export async function getRatings(rateeId: string) {
  const { data, error } = await supabase
    .from('ratings')
    .select('*')
    .eq('ratee_id', rateeId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}
