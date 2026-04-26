"use client"

import { useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { motion } from "framer-motion"
import { ShieldAlert, Loader2, ArrowLeft } from "@/lib/icons"

type ProtectedRouteProps = {
  children: React.ReactNode
  requiredRoles?: string[]
}

export function ProtectedRoute({ children, requiredRoles }: ProtectedRouteProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { data: session, status } = useSession()

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname || "/student/dashboard")}`)
    }
  }, [pathname, router, status])

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-marketing-bg text-marketing-text overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(132,45,255,0.08)_0%,transparent_70%)]" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 flex flex-col items-center gap-4"
        >
          <div className="p-4 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-3xl shadow-2xl">
            <Loader2 className="w-8 h-8 text-accent animate-spin" aria-hidden="true" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-marketing-text-muted">
            Authorizing session
          </span>
        </motion.div>
      </div>
    )
  }

  if (status === "unauthenticated") {
    return null
  }

  if (requiredRoles?.length) {
    const role = session?.user?.role;
    
    // Normalize role check: treat 'company_member' as 'company' for route access
    const isAllowedCompany = requiredRoles.includes("company") && (role === "company" || role === "company_member");
    
    // Admin bypass: Admins can view any page regardless of requiredRoles
    if (!role || (!requiredRoles.includes(role) && !isAllowedCompany && role !== "admin")) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-marketing-bg px-4 text-marketing-text relative overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-destructive/5 blur-[120px] rounded-full" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 max-w-md w-full rounded-[40px] border border-white/10 bg-white/[0.02] p-12 text-center backdrop-blur-3xl shadow-2xl"
          >
            <div className="w-20 h-20 rounded-3xl bg-destructive/10 border border-destructive/20 flex items-center justify-center mx-auto mb-8">
              <ShieldAlert className="w-10 h-10 text-destructive" aria-hidden="true" />
            </div>

            <h1 className="text-3xl font-black tracking-tighter mb-4">Access Restricted</h1>
            <p className="text-marketing-text-muted font-medium leading-relaxed mb-10">
              Your account does not have the permissions required to view this section of UnFold. Please contact support if you believe this is an error.
            </p>

            <Link
              href="/"
              className="group inline-flex items-center justify-center gap-3 w-full h-14 rounded-2xl bg-white text-black font-black transition-all hover:bg-slate-100 shadow-[0_10px_30px_rgba(255,255,255,0.1)] active:scale-[0.98]"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
              Go to homepage
            </Link>
          </motion.div>
        </div>
      )
    }
  }

  return <>{children}</>
}
