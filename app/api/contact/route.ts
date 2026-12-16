import { NextRequest, NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  email?: string;
  category?: string;
  message?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const category = typeof body.category === 'string' ? body.category.trim() : 'Umum';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2) {
      return NextResponse.json(
        { error: 'Mohon masukkan nama lengkap Anda (minimal 2 karakter).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Mohon masukkan alamat email yang valid.' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: 'Mohon tuliskan pesan atau detail kebutuhan minimal 10 karakter.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId: `AB-${Date.now().toString(36).toUpperCase()}`,
        received: {
          name,
          email,
          category,
        },
        message: 'Pesan Anda telah diteruskan kepada tim manajemen Astrid Basjar.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat memproses formulir. Silakan coba lagi.' },
      { status: 400 }
    );
  }
}
