import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase-admin';
import { requireAdmin } from '@/lib/admin-auth';

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const booksCountSnapshot = await adminDb.collection('books').count().get();
    const authorsCountSnapshot = await adminDb.collection('authors').count().get();

    return NextResponse.json({
      totalBooks: booksCountSnapshot.data().count,
      totalAuthors: authorsCountSnapshot.data().count
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
