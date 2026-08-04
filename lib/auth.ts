import { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import { db } from '@/src/db/index';
import { users } from '@/src/db/schema';
import { eq } from 'drizzle-orm';

export const authOptions: NextAuthOptions = {
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  providers: [
    // Google OAuth Provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || 'dummy-google-id',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'dummy-google-secret',
    }),
    // Demo Mode Credentials Provider
    CredentialsProvider({
      id: 'credentials',
      name: 'Demo Mode',
      credentials: {
        email: { label: 'Email Address', type: 'email', placeholder: 'farmer@example.com' },
        name: { label: 'Farmer Name', type: 'text', placeholder: 'John Doe' },
      },
      async authorize(credentials) {
        if (!credentials?.email) {
          return null;
        }
        return {
          id: `demo_${credentials.email.replace(/[^a-zA-Z0-9]/g, '_')}`,
          name: credentials.name || 'Demo Farmer',
          email: credentials.email,
          image: null,
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;

      try {
        // Sync the user session into our Postgres database (Supabase / Cloud SQL)
        const existingUsers = await db
          .select()
          .from(users)
          .where(eq(users.email, user.email))
          .limit(1);

        if (existingUsers.length === 0) {
          await db.insert(users).values({
            uid: user.id || `user_${Date.now()}`,
            email: user.email,
          });
        } else {
          // Update the existing user's uid just in case
          await db
            .update(users)
            .set({ uid: user.id || existingUsers[0].uid })
            .where(eq(users.email, user.email));
        }
        return true;
      } catch (err) {
        console.error('Error syncing signed-in user to database:', err);
        // Fallback to allow login even if DB sync has transient error
        return true;
      }
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        // Attach the custom ID from the JWT token to the session object
        (session.user as any).id = token.id;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET || 'a-fallback-super-secret-for-dev-use-only-12345',
  pages: {
    signIn: '/', // Custom sign-in UI integrated on home page
  },
};
