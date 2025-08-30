import GoogleProvider from 'next-auth/providers/google'
import { PrismaAdapter } from '@auth/prisma-adapter'
import type { NextAuthOptions } from 'next-auth'
import { prisma } from '@/lib/prisma'

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: { strategy: 'database' },
  // You can customize callbacks as needed
  callbacks: {
    async session({ session, user }) {
      // augment session with user id
      if (session?.user && user?.id) (session.user as any).id = user.id
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}
