import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { isNeonAuthConfigured } from "@/lib/auth/server";

function safeRedirect(value: string | string[] | undefined) {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//")
    ? value
    : "/";
}

export default async function AuthPage({ searchParams }: PageProps<"/auth">) {
  const params = await searchParams;
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-[#0B0D14] p-6">
      <AuthForm
        configured={isNeonAuthConfigured()}
        initialMode={params.mode === "sign-up" ? "sign-up" : "sign-in"}
        redirectTo={safeRedirect(params.redirect)}
      />
      <Link
        href="/"
        className="mt-5 text-xs font-medium text-slate-400 transition hover:text-white"
      >
        ← Continue without signing in
      </Link>
    </main>
  );
}
