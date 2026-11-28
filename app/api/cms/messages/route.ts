import { NextRequest, NextResponse } from 'next/server';
import { getMessages, addMessage, updateMessageStatus, deleteMessage } from '@/lib/cms/store';
import { getAuthenticatedAdminFromRequest } from '@/lib/auth';

// Public submission with honeypot protection
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, subject, message, honeypot } = body;

    // Honeypot spam protection: if honeypot hidden field is filled, silently discard
    if (honeypot) {
      return NextResponse.json({ success: true, message: 'Message received' });
    }

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required fields' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    const created = await addMessage({
      name: name.trim(),
      email: email.trim(),
      company: company?.trim(),
      subject: subject?.trim() || 'Portfolio Inquiry',
      message: message.trim(),
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your message has been sent directly to Muhammad Maruf.',
      id: created.id,
    }, { status: 201 });
  } catch (error) {
    console.error('Error handling contact message:', error);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}

// Admin: Get all messages
export async function GET(req: NextRequest) {
  try {
    const admin = getAuthenticatedAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const messages = await getMessages();
    return NextResponse.json({ messages });
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
  }
}

// Admin: Update status (read / unread / archived)
export async function PUT(req: NextRequest) {
  try {
    const admin = getAuthenticatedAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id, status } = await req.json();
    if (!id || !status) {
      return NextResponse.json({ error: 'ID and status required' }, { status: 400 });
    }

    const updated = await updateMessageStatus(id, status);
    return NextResponse.json({ success: true, message: updated });
  } catch (error) {
    console.error('Error updating message status:', error);
    return NextResponse.json({ error: 'Failed to update message' }, { status: 500 });
  }
}

// Admin: Delete message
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

    const success = await deleteMessage(id);
    return NextResponse.json({ success });
  } catch (error) {
    console.error('Error deleting message:', error);
    return NextResponse.json({ error: 'Failed to delete message' }, { status: 500 });
  }
}
