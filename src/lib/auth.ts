import { cookies } from 'next/headers'
import { jwtDecrypt } from 'jose'
import hkdf from '@panva/hkdf'

async function getDerivedEncryptionKey(keyMaterial: string, salt: string) {
        return hkdf(
                'sha256',
                keyMaterial,
                salt,
                `NextAuth.js Generated Encryption Key${salt ? ` (${salt})` : ''}`,
                32,
        )
}

export async function getToken() {
                const cookieStore = await cookies()
                const sessionToken =
                        cookieStore.get('__Secure-next-auth.session-token')?.value ??
                        cookieStore.get('next-auth.session-token')?.value

                if (!sessionToken) return null

                try {
                        const encryptionSecret = await getDerivedEncryptionKey(process.env.NEXTAUTH_SECRET!, '')
                        const { payload } = await jwtDecrypt(sessionToken, encryptionSecret, {
                                clockTolerance: 15,
                        })

                        const accessToken = typeof payload.accessToken === 'string' ? payload.accessToken : null
                        console.log('Decoded Token:', accessToken)
                        return accessToken
                } catch (error) {
                        console.error('Failed to decode session token:', error)
                        return null
                }
}

// // src/lib/auth.ts
// import { cookies } from "next/headers"; // built-in Next.js
// import { decode } from "next-auth/jwt";

// export async function getToken() {
//   // read cookies from the request
//   const cookieStore = cookies(); 
//   const sessionToken = cookieStore.get("__Secure-next-auth.session-token")?.value;

//   if (!sessionToken) return null;

//   // decode JWT token
//   const token = await decode({
//     token: sessionToken,
//     secret: process.env.NEXTAUTH_SECRET!,
//   });

//   console.log("Decoded Token:", token?.accessToken);
//   return token?.accessToken || null;
// }