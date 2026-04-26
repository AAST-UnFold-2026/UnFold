import "next-auth";
import type { User as UserInfoI } from "@/interfaces/user";

export {};

declare module "next-auth" {
  interface User {
    user: UserInfoI;
    token: string;
  }

  interface Session {
    user: UserInfoI;
    accessToken: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    user: UserInfoI;
    accessToken: string;
    id?: string;
    firstName?: string;
    lastName?: string;
    role?: string;
    status?: string;
    companyId?: string | null;
    companyRole?: string;
  }
}
