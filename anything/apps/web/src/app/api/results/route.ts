const BACKEND_URL =
  process.env.CQAF_BACKEND_URL ?? 'http://127.0.0.1:8000';


export async function GET() {
  try {
    const response = await fetch(
      `${BACKEND_URL}/results/`,
      {
        cache: 'no-store',
      }
    );

    const data = await response.json();

    return Response.json(data);

  } catch (error) {
    console.error('Results error:', error);

    return Response.json(
      {
        error: 'Failed to fetch results',
      },
      {
        status: 500,
      }
    );
  }
}