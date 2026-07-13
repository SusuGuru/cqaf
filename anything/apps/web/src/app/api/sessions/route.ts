const BACKEND_URL = process.env.CQAF_BACKEND_URL ?? 'http://localhost:8000';

export async function POST() {
  try {
    const response = await fetch(`${BACKEND_URL}/sessions/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });


    if (!response.ok) {
      throw new Error('Failed to create session');
    }


    const session = await response.json();


    return Response.json({
      id: session.session_id,
      mode: session.mode,
    });


  } catch (error) {

    console.error(
      'Session creation error:',
      error
    );


    return Response.json(
      {
        error: 'Failed to create session'
      },
      {
        status: 500
      }
    );
  }
}