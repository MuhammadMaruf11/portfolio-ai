import { NextRequest, NextResponse } from 'next/server';
import { getTechnologies, updateTechnologies, createTechnology, deleteTechnology } from '@/lib/cms/store';
import { getAuthenticatedAdminFromRequest } from '@/lib/auth';

export async function GET() {
  try {
    const technologies = await getTechnologies();
    return NextResponse.json({ technologies });
  } catch (error) {
    console.error('Error fetching technologies:', error);
    return NextResponse.json({ error: 'Failed to fetch technologies' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = getAuthenticatedAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const created = await createTechnology(body);
    return NextResponse.json({ success: true, technology: created }, { status: 201 });
  } catch (error) {
    console.error('Error creating technology:', error);
    return NextResponse.json({ error: 'Failed to create technology' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = getAuthenticatedAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    if (!Array.isArray(body.technologies)) {
      return NextResponse.json({ error: 'Invalid payload: technologies array required' }, { status: 400 });
    }

    const updated = await updateTechnologies(body.technologies);
    return NextResponse.json({ success: true, technologies: updated });
  } catch (error) {
    console.error('Error updating technologies:', error);
    return NextResponse.json({ error: 'Failed to update technologies' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const admin = getAuthenticatedAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'ID parameter required' }, { status: 400 });
    }

    const success = await deleteTechnology(id);
    return NextResponse.json({ success });
  } catch (error) {
    console.error('Error deleting technology:', error);
    return NextResponse.json({ error: 'Failed to delete technology' }, { status: 500 });
  }
}
