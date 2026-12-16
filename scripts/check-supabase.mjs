import nextEnv from '@next/env';
const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());
const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
if (!url || !key) {
  console.error('Missing Supabase URL or publishable key in .env.local.');
  process.exit(1);
}
try {
  new URL(url);
  const response = await fetch(`${url.replace(/\/$/, '')}/rest/v1/investor_inquiries?select=id&limit=0`, {
    headers: { apikey: key }, signal: AbortSignal.timeout(15000),
  });
  const body = await response.json().catch(() => ({}));
  if (body.code === 'PGRST205' || body.code === '42P01') {
    console.log('Supabase is reachable. The investor_inquiries table is missing; run the SQL migration.');
  } else if (body.code === '42501') {
    console.log('Supabase is reachable. Public reads are blocked. Run the migration if not already applied.');
  } else if (response.ok) {
    console.error('Supabase is reachable, but public SELECT access is enabled. Apply the migration to protect inquiry data.');
    process.exitCode = 1;
  } else {
    console.error(`Supabase returned HTTP ${response.status}. Check the project URL and publishable key.`);
    process.exitCode = 1;
  }
} catch {
  console.error('Unable to reach Supabase. Check network access, project URL, and project status.');
  process.exitCode = 1;
}
