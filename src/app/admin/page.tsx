import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

// Always render fresh (auth-gated, never cached).
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  // Not configured → show a friendly setup notice instead of a broken login loop.
  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="glass max-w-lg space-y-3 p-8 text-center">
          <h1 className="font-display text-xl font-bold">Connect Supabase to continue</h1>
          <p className="text-sm text-muted-foreground">
            Add your <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
            <code className="font-mono">.env.local</code>, run the SQL in{" "}
            <code className="font-mono">supabase/</code>, then create your admin user.
            See the README for step-by-step instructions.
          </p>
          <Link href="/" className="btn-outline mt-2">
            ← Back to site
          </Link>
        </div>
      </div>
    );
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  return <AdminDashboard email={user.email ?? "admin"} />;
}
