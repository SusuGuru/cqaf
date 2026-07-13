const BACKEND_URL = process.env.CQAF_BACKEND_URL ?? 'http://localhost:8000';


export async function GET() {

  try {

    const response = await fetch(
      `${BACKEND_URL}/results/`,
      {
        cache: 'no-store'
      }
    );


    if (!response.ok) {
      throw new Error(
        'Failed to fetch results'
      );
    }


    const data = await response.json();


    return Response.json(data);


  } catch(error) {

    console.error(
      'Results error:',
      error
    );


    return Response.json(
      {
        error: 'Failed to fetch results'
      },
      {
        status:500
      }
    );

  }

}