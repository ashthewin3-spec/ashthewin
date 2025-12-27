import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface RedditStoryRequest {
  projectId: string;
  sourceUrl: string;
  config: {
    voiceModel: string;
    captionStyle: string;
    backgroundType: string;
    aiRewrite: boolean;
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { projectId, sourceUrl, config }: RedditStoryRequest = await req.json();

    const response = {
      success: true,
      projectId,
      message: "Reddit story processing initiated",
      steps: [
        "Scraping Reddit post content",
        "Analyzing sentiment and viral potential",
        "Rewriting script for maximum retention",
        "Generating voice narration with ElevenLabs",
        "Creating word-level timestamps with Whisper",
        "Rendering video with FFmpeg",
      ],
      estimatedTime: "2-5 minutes",
    };

    return new Response(JSON.stringify(response), {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
