const BACKEND_URL = process.env.CQAF_BACKEND_URL ?? 'http://localhost:8000';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      sessionId,
      score,
      answers
    } = body;


    if (!sessionId || score === undefined) {
      return Response.json(
        {
          error: 'sessionId and score are required'
        },
        {
          status: 400
        }
      );
    }


    const response = await fetch(
      `${BACKEND_URL}/quiz/immediate`,
      {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          session_id: sessionId,
          score: score
        }),
      }
    );


    if (!response.ok) {
      throw new Error(
        'FastAPI quiz submission failed'
      );
    }


    const data = await response.json();


    return Response.json({
      success: true,
      score,
      backend: data
    });


  } catch (error) {

    console.error(
      'Quiz submission error:',
      error
    );


    return Response.json(
      {
        error: 'Failed to submit quiz'
      },
      {
        status: 500
      }
    );
  }
}