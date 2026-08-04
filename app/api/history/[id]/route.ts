import { NextRequest, NextResponse } from 'next/server';
import { verifyUser } from '@/lib/auth-server';
import { db } from '@/src/db/index';
import { scans } from '@/src/db/schema';
import { eq, and } from 'drizzle-orm';

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await verifyUser(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const scanId = parseInt(id, 10);
    if (isNaN(scanId)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    await db.delete(scans)
      .where(and(eq(scans.id, scanId), eq(scans.userId, user.id)));

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error deleting scan:', error);
    return NextResponse.json({ error: 'Database deletion failed' }, { status: 500 });
  }
}
