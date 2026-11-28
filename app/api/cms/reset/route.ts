import { NextRequest, NextResponse } from 'next/server';
import { resetToInitialData } from '@/lib/cms/store';
import { getAuthenticatedAdminFromRequest } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const admin = getAuthenticatedAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const resetData = await resetToInitialData();
    return NextResponse.json({ success: true, message: 'CMS data reset to initial dataset successfully', data: resetData });
  } catch (error) {
    console.error('Reset error:', error);
    return NextResponse.json({ error: 'Failed to reset data' }, { status: 500 });
  }
}
