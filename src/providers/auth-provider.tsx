"use client"
import React, { useEffect } from 'react'
import { SessionProvider, useSession } from "next-auth/react";
import { setTokenCookie, removeTokenCookie } from "@/lib/cookie-token";

function CookieSync() {
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "authenticated" && session?.accessToken) {
      setTokenCookie(session.accessToken);
    } else if (status === "unauthenticated") {
      removeTokenCookie();
    }
  }, [session?.accessToken, status]);

  return null;
}

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <CookieSync />
      {children}
    </SessionProvider> 
  )
}
