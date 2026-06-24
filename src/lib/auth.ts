// src/lib/auth.ts

import type { NextAuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { signInUser } from "@/services/auth.services";
import { jwtDecode } from "jwt-decode";

export type UserRole = "student" | "admin" | "company" | "company_member";

export interface DecodedToken {
  id: string;
  iat?: number;
  exp?: number;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: "active" | "inactive" | "suspended" | "pending";
  companyId?: string | null;
  companyRole?: string;
}

interface AuthenticatedUser extends User {
  token: string;
}

const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "Enter your email",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "Enter your password",
        },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password required");
        }

        try {
          const response = await signInUser({
            email: credentials.email,
            password: credentials.password,
          });

          if (response.status === 200 && response.data?.token) {
            try {
              const decodedToken: DecodedToken = jwtDecode(
                response.data.token
              );

              const user = {
                id: decodedToken.id,
                ...response.data.user,
                name: `${response.data.user.firstName ?? ""} ${response.data.user.lastName ?? ""}`.trim(),
                token: response.data.token,
              } satisfies AuthenticatedUser;
              return user;
            } catch (error) {
              console.error("Token decode error:", error);
              throw new Error("Authentication failed. Please try again.");
            }
          }

          // Surface the backend's specific error message to the client
          throw new Error(response.message || "Invalid credentials.");
        } catch (error) {
          if (error instanceof Error) {
            throw error; // re-throw so NextAuth forwards message to client
          }
          throw new Error("An unexpected error occurred.");
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  jwt: {
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const authenticatedUser = user as unknown as AuthenticatedUser;
        token.id = authenticatedUser.id;
        token.email = authenticatedUser.email;
        token.name = `${authenticatedUser.firstName} ${authenticatedUser.lastName}`.trim();
        token.firstName = authenticatedUser.firstName;
        token.lastName = authenticatedUser.lastName;
        token.role = authenticatedUser.role;
        token.status = authenticatedUser.status;
        token.companyId = authenticatedUser.companyId;
        token.companyRole = authenticatedUser.companyRole;
        token.accessToken = authenticatedUser.token;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id || "";
        session.user.name = token.name || "";
        session.user.firstName = token.firstName || "";
        session.user.lastName = token.lastName || "";
        session.user.email = token.email || "";
        session.user.role = (token.role as UserRole) || "student";
        session.user.status = token.status || "active";
        session.user.companyId = token.companyId as string | undefined;
        session.user.companyRole = token.companyRole as string | undefined;
      }

      session.accessToken = token.accessToken as string;
      return session;
    },
  },
  events: {
    async signIn() {},
    async signOut() {},
  },
};

export async function getToken() {
  const session = await getServerSession(authOptions);
  return session?.accessToken ?? null;
}

export default authOptions;