import { NextRequest, NextResponse } from 'next/server';
import { verifyUser } from '@/lib/auth-server';
import { db } from '@/src/db/index';
import { scans } from '@/src/db/schema';
import { eq, desc } from 'drizzle-orm';

export async function GET(req: NextRequest) {
  try {
    const user = await verifyUser(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const result = await db.select()
      .from(scans)
      .where(eq(scans.userId, user.id))
      .orderBy(desc(scans.createdAt));

    return NextResponse.json({ scans: result });
  } catch (error: any) {
    console.error('Error fetching scan history:', error);
    return NextResponse.json({ error: 'Database query failed' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await verifyUser(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { prediction } = body;

    if (!prediction) {
      return NextResponse.json({ error: 'Missing prediction data' }, { status: 400 });
    }

    const result = await db.insert(scans)
      .values({
        userId: user.id,
        diseaseName: prediction.diseaseName,
        scientificName: prediction.scientificName,
        cropType: prediction.cropType,
        severity: prediction.severity,
        confidence: prediction.confidence,
        description: prediction.description,
        symptoms: prediction.symptoms || [],
        recommendations: prediction.recommendations,
        probabilities: prediction.probabilities || [],
        preprocessedUrls: prediction.preprocessedUrls || null,
        stats: prediction.stats,
      })
      .returning();

    return NextResponse.json({ scan: result[0] });
  } catch (error: any) {
    console.error('Error saving scan history:', error);
    return NextResponse.json({ error: 'Database insertion failed' }, { status: 500 });
  }
}
