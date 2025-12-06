// src/routes/api/geeta/+server.js
// This is a server-side proxy to bypass CORS issues

export async function GET({ url }) {
  const chapter = url.searchParams.get('q');
  
  if (!chapter) {
    return new Response(JSON.stringify({ error: 'Chapter number required' }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  try {
    const response = await fetch(
      `https://sanskrit.ie/api/geeta.php?q=${chapter}`
    );

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600' // Cache for 1 hour
      }
    });
  } catch (error) {
    console.error('Error fetching from Sanskrit API:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return new Response(
      JSON.stringify({ 
        error: 'Failed to fetch chapter data',
        details: errorMessage
      }), 
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }
}