import { getServerSession } from 'next-auth';
import { authOptions } from './auth';
import { db } from '../src/db/index';
import { users } from '../src/db/schema';
import { eq } from 'drizzle-orm';

export interface AuthenticatedUser {
  id: number; // DB primary key
  uid: string; // Session ID or email mapping
  email: string;
}

export async function verifyUser(req?: Request): Promise<AuthenticatedUser | null> {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !session.user.email) {
      return null;
    }

    // Retrieve user by email from Postgres (Supabase / Cloud SQL)
    const result = await db.select()
      .from(users)
      .where(eq(users.email, session.user.email))
      .limit(1);

    const dbUser = result[0];
    if (!dbUser) {
      // Auto-register if session exists but user missing in DB (edge case)
      const inserted = await db.insert(users)
        .values({
          uid: (session.user as any).id || `user_${Date.now()}`,
          email: session.user.email,
        })
        .returning();

      const newDbUser = inserted[0];
      if (!newDbUser) return null;

      return {
        id: newDbUser.id,
        uid: newDbUser.uid,
        email: newDbUser.email,
      };
    }

    return {
      id: dbUser.id,
      uid: dbUser.uid,
      email: dbUser.email,
    };
  } catch (error) {
    console.error('Error verifying authenticated session in Postgres:', error);
    return null;
  }
}
