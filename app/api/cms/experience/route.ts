import { NextRequest, NextResponse } from 'next/server';
import { getExperience, updateExperience } from '@/lib/cms/store';
import { getAuthenticatedAdminFromRequest } from '@/lib/auth';

export async function GET() {
  try {
    const experience = await getExperience();
    return NextResponse.json({ experience });
  } catch (error) {
    console.error('Error fetching experience:', error);
    return NextResponse.json({ error: 'Failed to fetch experience' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = getAuthenticatedAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    if (!Array.isArray(body.experience)) {
      return NextResponse.json({ error: 'Array of experience items required' }, { status: 400 });
    }

    const updated = await updateExperience(body.experience);
    return NextResponse.json({ success: true, experience: updated });
  } catch (error) {
    console.error('Error updating experience:', error);
    return NextResponse.json({ error: 'Failed to update experience' }, { status: 500 });
  }
}
