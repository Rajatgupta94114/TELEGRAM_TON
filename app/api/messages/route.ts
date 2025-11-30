import { getMessages, createMessage, updateMessage } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const conversationId = request.nextUrl.searchParams.get('conversationId');

    if (conversationId) {
      const conversationMessages = await getMessages(conversationId);
      return NextResponse.json(conversationMessages);
    }

    return NextResponse.json([]);
  } catch (error) {
    console.error('Get messages error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { conversationId, senderId, receiverId, message } = await request.json();

    if (!conversationId || !senderId || !receiverId || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newMessage = await createMessage({
      conversation_id: conversationId,
      sender_id: senderId,
      receiver_id: receiverId,
      message,
      read: false,
    });

    return NextResponse.json(newMessage);
  } catch (error) {
    console.error('Create message error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { messageId } = await request.json();

    if (!messageId) {
      return NextResponse.json(
        { error: 'Missing message id' },
        { status: 400 }
      );
    }

    await updateMessage(messageId, { deleted: true });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete message error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
