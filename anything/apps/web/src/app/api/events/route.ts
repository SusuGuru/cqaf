const BACKEND_URL = process.env.CQAF_BACKEND_URL ?? 'http://localhost:8000';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const response = await fetch(`${BACKEND_URL}/events/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        session_id: body.sessionId,
        event_type: body.type,
      }),
    });

    if (!response.ok) {
      throw new Error('FastAPI event failed');
    }

    const data = await response.json();

    return Response.json(data);

  } catch (error) {
    console.error('Event tracking error:', error);

    return Response.json(
      {
        error: 'Failed to track event'
      },
      {
        status: 500
      }
    );
  }
}