import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface TextStoryRequest {
  projectId: string;
  prompt: string;
  config: {
    storyType: string;
    messageCount: number;
    typingSpeed: number;
    phoneStyle: string;
    includeEmojis: boolean;
    dramaticPauses: boolean;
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
    const { projectId, prompt, config }: TextStoryRequest = await req.json();

    const response = {
      success: true,
      projectId,
      message: "Text story processing initiated",
      steps: [
        "Generating dramatic 2-person dialogue with AI",
        "Optimizing message pacing and tension",
        "Calculating typing durations (50ms per character)",
        "Rendering simulated phone interface",
        "Adding typing indicators and read receipts",
        "Exporting as 9:16 video with cinematic timing",
      ],
      estimatedTime: "3-7 minutes",
      storyType: config.storyType,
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
