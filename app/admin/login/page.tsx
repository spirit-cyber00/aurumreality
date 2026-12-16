import Image from "next/image";
import { hasSupabase } from "@/lib/env";
import { signIn } from "./actions";

type SP = Promise<Record<string, string | undefined>>;

export default async function Login({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  return (
    <div className="flex min-h-dvh items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <Image src="/brand/logo-dark.svg" alt="Aurum Reality" width={160} height={45} className="mx-auto h-11 w-auto" />
        <div className="mt-10 border border-hairline bg-parchment-glow p-6 sm:p-8">
          <h1 className="text-4xl">Admin sign in</h1>
          {!hasSupabase ? (
            <div className="mt-4 space-y-3 text-sm text-muted">
              <p>The database isn&apos;t connected yet.</p>
              <p>Add <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> to the environment, run the migration in <code>supabase/migrations</code>, then follow the README to create the first admin.</p>
            </div>
          ) : (
            <form action={signIn} className="mt-6 grid gap-4">
              {sp.error && (
                <p role="alert" className="border-l-2 border-danger bg-danger/5 px-3 py-2 text-sm">
                  {sp.error === "not-admin" ? "This account doesn't have admin access." : sp.error}
                </p>
              )}
              {sp.sent && <p className="border-l-2 border-forest bg-forest/10 px-3 py-2 text-sm">Check your email for a sign-in link.</p>}
              <label className="block"><span className="field-label">Email</span><input name="email" type="email" autoComplete="email" required className="field" /></label>
              <label className="block"><span className="field-label">Password</span><input name="password" type="password" autoComplete="current-password" className="field" /></label>
              <button className="btn btn-primary">Sign in</button>
              <p className="text-xs text-muted">Leave the password empty to get a one-time sign-in link by email.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
