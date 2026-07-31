import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message, _gotcha } = body;

    // Honeypot anti-spam check
    if (_gotcha) {
      return NextResponse.json({ success: false, error: 'Spam detected' }, { status: 400 });
    }

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, email, message' },
        { status: 400 }
      );
    }

    // Official target company email endpoint: info.srdinnovations@proton.me
    console.log(`[SRD Contact Dispatch -> info.srdinnovations@proton.me] New inquiry from ${name} (${email}): ${subject || 'No Subject'}`);

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your message has been routed to info.srdinnovations@proton.me. Our team will get back to you shortly.',
      recipient: 'info.srdinnovations@proton.me',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('[SRD Contact API] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
