import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message, _gotcha } = body;

    // Honeypot spam check
    if (_gotcha) {
      return NextResponse.json({ success: false, error: 'Spam detected' }, { status: 400 });
    }

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, email, message' },
        { status: 400 }
      );
    }

    // Process inquiry (e.g. forward to company emails rasindu.srdinnovations@gmail.com, nirmal.srdinnovations@gmail.com, dinuka.srdinnovations@gmail.com)
    console.log(`[SRD Contact API] New inquiry received from ${name} (${email}): ${subject || 'No Subject'}`);

    return NextResponse.json({
      success: true,
      message: 'Inquiry received successfully! Our team will get back to you shortly.',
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
