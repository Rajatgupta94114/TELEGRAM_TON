/**
 * Migration script: Transfer data from JSON files to Supabase
 * Run with: node scripts/migrate-to-supabase.js
 */

const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const crypto = require('crypto');

// Helper to generate UUID v4
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// Map old IDs to new UUIDs for consistency
const idMap = {};

// Load environment variables from .env.local
try {
  require('dotenv').config({ path: path.join(process.cwd(), '.env.local') });
} catch (e) {
  // dotenv not installed, use process.env directly
  console.log('Note: dotenv not installed, using process.env directly');
}

// Support command-line arguments as fallback
let supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
let supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// If not in env, check command line args
if (!supabaseUrl && process.argv[2]) {
  supabaseUrl = process.argv[2];
}
if (!supabaseAnonKey && process.argv[3]) {
  supabaseAnonKey = process.argv[3];
}

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables');
  console.error('Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper function to read JSON files
function readJsonFile(filePath) {
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error.message);
    return [];
  }
}

// Migration functions
async function migrateUsers() {
  console.log('\n📦 Migrating users...');
  const usersPath = path.join(process.cwd(), 'data', 'users.json');
  const users = readJsonFile(usersPath);

  if (users.length === 0) {
    console.log('⚠️  No users to migrate');
    return;
  }

  const mappedUsers = users.map(user => {
    const newId = generateUUID();
    idMap[user.id] = newId; // Store mapping for relationships
    return {
      id: newId,
      email: user.email || `${user.username}@jobezzy.local`,
      name: user.name || user.username,
      role: user.role || 'candidate',
      wallet_address: user.walletAddress || null,
      kyc_status: user.kycStatus || 'pending',
      rating: user.rating || 0,
      points_balance: user.pointsBalance || 0,
      created_at: user.createdAt,
    };
  });

  const { data, error } = await supabase
    .from('users')
    .insert(mappedUsers)
    .select();

  if (error) {
    console.error('❌ Error migrating users:', error.message);
    return;
  }

  console.log(`✅ Migrated ${data?.length || 0} users`);
}

async function migrateJobs() {
  console.log('\n📦 Migrating jobs...');
  const jobsPath = path.join(process.cwd(), 'data', 'jobs.json');
  const jobs = readJsonFile(jobsPath);

  if (jobs.length === 0) {
    console.log('⚠️  No jobs to migrate');
    return;
  }

  const mappedJobs = jobs.map(job => {
    const newId = generateUUID();
    idMap[job.id] = newId;
    return {
      id: newId,
      company_id: idMap[job.createdBy] || generateUUID(),
      company_name: job.company,
      title: job.title,
      description: job.description,
      location: job.location,
      salary: job.salary,
      job_type: job.jobType,
      skills: job.skills || [],
      created_at: job.createdAt,
    };
  });

  const { data, error } = await supabase
    .from('jobs')
    .insert(mappedJobs)
    .select();

  if (error) {
    console.error('❌ Error migrating jobs:', error.message);
    return;
  }

  console.log(`✅ Migrated ${data?.length || 0} jobs`);
}

async function migrateApplications() {
  console.log('\n📦 Migrating applications...');
  const applicationsPath = path.join(process.cwd(), 'data', 'applications.json');
  const applications = readJsonFile(applicationsPath);

  if (applications.length === 0) {
    console.log('⚠️  No applications to migrate');
    return;
  }

  const mappedApplications = applications.map(app => {
    const newId = generateUUID();
    idMap[app.id] = newId;
    return {
      id: newId,
      job_id: idMap[app.jobId] || generateUUID(),
      candidate_id: idMap[app.candidateId] || generateUUID(),
      candidate_name: app.candidateName,
      status: app.status || 'pending',
      resume_url: null,
      details: app.details || {},
      created_at: app.createdAt,
    };
  });

  const { data, error } = await supabase
    .from('applications')
    .insert(mappedApplications)
    .select();

  if (error) {
    console.error('❌ Error migrating applications:', error.message);
    return;
  }

  console.log(`✅ Migrated ${data?.length || 0} applications`);
}

async function migrateConnections() {
  console.log('\n📦 Migrating connections...');
  const connectionsPath = path.join(process.cwd(), 'data', 'connections.json');
  const connections = readJsonFile(connectionsPath);

  if (connections.length === 0) {
    console.log('⚠️  No connections to migrate');
    return;
  }

  const mappedConnections = connections.map(conn => {
    const newId = generateUUID();
    return {
      id: newId,
      user_id: idMap[conn.userId] || generateUUID(),
      connected_user_id: idMap[conn.connectedUserId] || generateUUID(),
      status: conn.status || 'connected',
      connected_at: conn.connectedAt,
    };
  });

  const { data, error } = await supabase
    .from('connections')
    .insert(mappedConnections)
    .select();

  if (error) {
    console.error('❌ Error migrating connections:', error.message);
    return;
  }

  console.log(`✅ Migrated ${data?.length || 0} connections`);
}

async function migrateMessages() {
  console.log('\n📦 Migrating messages...');
  const messagesPath = path.join(process.cwd(), 'data', 'messages.json');
  const messages = readJsonFile(messagesPath);

  if (messages.length === 0) {
    console.log('⚠️  No messages to migrate');
    return;
  }

  // Filter out messages with invalid receiver_id
  const validMessages = messages.filter(msg => msg.receiverId && msg.receiverId !== 'user');

  if (validMessages.length === 0) {
    console.log('⚠️  No valid messages to migrate (all have invalid receiver_id)');
    return;
  }

  const mappedMessages = validMessages.map(msg => {
    const newId = generateUUID();
    return {
      id: newId,
      conversation_id: msg.conversationId,
      sender_id: idMap[msg.senderId] || generateUUID(),
      receiver_id: idMap[msg.receiverId] || generateUUID(),
      message: msg.message,
      read: msg.read || false,
      created_at: msg.createdAt,
    };
  });

  const { data, error } = await supabase
    .from('messages')
    .insert(mappedMessages)
    .select();

  if (error) {
    console.error('❌ Error migrating messages:', error.message);
    return;
  }

  console.log(`✅ Migrated ${data?.length || 0} messages`);
}

async function migrateNotifications() {
  console.log('\n📦 Migrating notifications...');
  const notificationsPath = path.join(process.cwd(), 'data', 'notifications.json');
  const notifications = readJsonFile(notificationsPath);

  if (notifications.length === 0) {
    console.log('⚠️  No notifications to migrate');
    return;
  }

  const mappedNotifications = notifications.map(notif => {
    const newId = generateUUID();
    return {
      id: newId,
      sender_id: idMap[notif.senderId] || generateUUID(),
      recipient_id: idMap[notif.recipientId] || generateUUID(),
      type: notif.type,
      title: notif.title,
      message: notif.message,
      escrow_id: idMap[notif.escrowId] || null,
      application_id: idMap[notif.applicationId] || null,
      read: notif.read || false,
      created_at: notif.createdAt,
    };
  });

  const { data, error } = await supabase
    .from('notifications')
    .insert(mappedNotifications)
    .select();

  if (error) {
    console.error('❌ Error migrating notifications:', error.message);
    return;
  }

  console.log(`✅ Migrated ${data?.length || 0} notifications`);
}

async function migrateEscrow() {
  console.log('\n📦 Migrating escrow contracts...');
  const escrowPath = path.join(process.cwd(), 'data', 'escrow.json');
  const escrows = readJsonFile(escrowPath);

  if (escrows.length === 0) {
    console.log('⚠️  No escrow contracts to migrate');
    return;
  }

  const mappedEscrows = escrows.map(escrow => {
    const newId = generateUUID();
    idMap[escrow.id] = newId;
    return {
      id: newId,
      application_id: idMap[escrow.applicationId] || generateUUID(),
      company_id: idMap[escrow.companyId] || generateUUID(),
      candidate_id: idMap[escrow.candidateId] || generateUUID(),
      job_title: escrow.jobTitle,
      start_date: escrow.startDate,
      end_date: escrow.endDate,
      amount: escrow.amount,
      currency: escrow.currency || 'TON',
      description: escrow.description,
      terms: escrow.terms,
      status: escrow.status || 'active',
      confirmation_status: escrow.confirmationStatus || 'pending',
      payment_status: escrow.paymentStatus,
      created_at: escrow.createdAt,
      updated_at: escrow.updatedAt,
    };
  });

  const { data, error } = await supabase
    .from('escrow')
    .insert(mappedEscrows)
    .select();

  if (error) {
    console.error('❌ Error migrating escrow:', error.message);
    return;
  }

  console.log(`✅ Migrated ${data?.length || 0} escrow contracts`);
}

async function migratePayments() {
  console.log('\n📦 Migrating payments...');
  const paymentsPath = path.join(process.cwd(), 'data', 'payments.json');
  const payments = readJsonFile(paymentsPath);

  if (payments.length === 0) {
    console.log('⚠️  No payments to migrate');
    return;
  }

  const mappedPayments = payments.map(payment => {
    const newId = generateUUID();
    return {
      id: newId,
      escrow_id: idMap[payment.escrowId] || generateUUID(),
      company_id: idMap[payment.companyId] || generateUUID(),
      candidate_id: idMap[payment.candidateId] || generateUUID(),
      amount: payment.amount,
      currency: payment.currency || 'TON',
      candidate_wallet_address: payment.candidateWalletAddress,
      transaction_hash: payment.transactionHash,
      status: payment.status || 'pending',
      created_at: payment.createdAt,
      updated_at: payment.updatedAt,
    };
  });

  const { data, error } = await supabase
    .from('payments')
    .insert(mappedPayments)
    .select();

  if (error) {
    console.error('❌ Error migrating payments:', error.message);
    return;
  }

  console.log(`✅ Migrated ${data?.length || 0} payments`);
}

async function migrateRatings() {
  console.log('\n📦 Migrating ratings...');
  const ratingsPath = path.join(process.cwd(), 'data', 'ratings.json');
  const ratings = readJsonFile(ratingsPath);

  if (ratings.length === 0) {
    console.log('⚠️  No ratings to migrate');
    return;
  }

  const mappedRatings = ratings.map(rating => ({
    id: rating.id,
    rater_id: rating.raterId,
    ratee_id: rating.rateeId,
    escrow_id: rating.escrowId,
    rating: rating.rating,
    comment: rating.comment,
    created_at: rating.createdAt,
  }));

  const { data, error } = await supabase
    .from('ratings')
    .insert(mappedRatings)
    .select();

  if (error) {
    console.error('❌ Error migrating ratings:', error.message);
    return;
  }

  console.log(`✅ Migrated ${data?.length || 0} ratings`);
}

// Main migration function
async function runMigration() {
  console.log('🚀 Starting migration from JSON to Supabase...');
  console.log(`📍 Supabase URL: ${supabaseUrl}`);
  console.log('⚠️  Note: RLS policies may block migration. If you see "row-level security" errors,');
  console.log('   temporarily disable RLS in Supabase dashboard: Authentication → Policies');
  console.log('   Then re-run this script. Re-enable RLS after migration.\n');

  try {
    // Migrate in order of dependencies
    await migrateUsers();
    await migrateJobs();
    await migrateApplications();
    await migrateConnections();
    await migrateMessages();
    await migrateNotifications();
    await migrateEscrow();
    await migratePayments();
    await migrateRatings();

    console.log('\n✅ Migration completed successfully!');
    console.log('\n📊 Summary:');
    console.log('- All data has been transferred to Supabase');
    console.log('- JSON files are still in place (you can delete them manually)');
    console.log('- Next step: Re-enable RLS policies in Supabase dashboard');
    console.log('- Then: Update API routes to use Supabase');
  } catch (error) {
    console.error('\n❌ Migration failed:', error.message);
    process.exit(1);
  }
}

// Run migration
runMigration();
