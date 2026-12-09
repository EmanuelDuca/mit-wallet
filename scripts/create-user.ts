/**
 * Creates the (single) app user. Public sign-up is disabled.
 *
 *   node --env-file=apps/web/.env.local scripts/create-user.ts you@example.com 'a-long-password'
 *
 * Needs SUPABASE_SECRET_KEY (server-only, never NEXT_PUBLIC_) in the env file.
 */
import { createClient } from "@supabase/supabase-js";

const [email, password] = process.argv.slice(2);
if (!email || !password) {
  console.error("usage: create-user.ts <email> <password>");
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secret = process.env.SUPABASE_SECRET_KEY;
if (!url || !secret) {
  console.error("NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY must be set");
  process.exit(1);
}

const admin = createClient(url, secret, { auth: { persistSession: false } });
const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
if (error) {
  console.error(error.message);
  process.exit(1);
}
console.log(`created ${data.user.email}`);
