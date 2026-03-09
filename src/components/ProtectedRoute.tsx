"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

type ProtectedRouteProps = {
  children: React.ReactNode;
  requiredRoles?: string[];
};

export function ProtectedRoute({ children, requiredRoles }: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname || "/profile")}`);
    }
  }, [pathname, router, status]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-medium">
          Loading profile...
        </div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null;
  }

  if (requiredRoles?.length) {
    const role = session?.user?.role;
    if (!role || !requiredRoles.includes(role)) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
          <div className="max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl shadow-black/30">
            <h1 className="text-2xl font-bold">Access denied</h1>
            <p className="mt-3 text-sm text-white/70">
              Your account does not have permission to open this profile area.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
            >
              Back to home
            </Link>
          </div>
        </div>
      );
    }
  }

  return <>{children}</>;
}