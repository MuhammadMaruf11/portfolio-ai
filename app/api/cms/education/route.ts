import { NextRequest, NextResponse } from 'next/server';
import {
  getEducation,
  updateEducation,
  getCertifications,
  updateCertifications,
} from '@/lib/cms/store';
import { getAuthenticatedAdminFromRequest } from '@/lib/auth';

export async function GET() {
  try {
    const education = await getEducation();
    const certifications = await getCertifications();
    return NextResponse.json({ education, certifications });
  } catch (error) {
    console.error('Error fetching education:', error);
    return NextResponse.json({ error: 'Failed to fetch education' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = getAuthenticatedAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    if (body.education && Array.isArray(body.education)) {
      await updateEducation(body.education);
    }
    if (body.certifications && Array.isArray(body.certifications)) {
      await updateCertifications(body.certifications);
    }

    const education = await getEducation();
    const certifications = await getCertifications();
    return NextResponse.json({ success: true, education, certifications });
  } catch (error) {
    console.error('Error updating education:', error);
    return NextResponse.json({ error: 'Failed to update education' }, { status: 500 });
  }
}
