import { getMockProject } from "@/src/lib/mock-projects";

export async function POST(request: Request): Promise<Response> {
  let theme: string;
  try {
    const body = (await request.json()) as Record<string, unknown>;
    theme = typeof body.theme === "string" ? body.theme.trim() : "";
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!theme) {
    return Response.json({ error: "theme is required" }, { status: 400 });
  }

  const project = getMockProject(theme);
  const json = JSON.stringify(project, null, 2);

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      const chunkSize = 25;
      for (let i = 0; i < json.length; i += chunkSize) {
        const chunk = json.slice(i, i + chunkSize);
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ text: chunk })}\n\n`),
        );
        // Simulate streaming delay so the UI feels like live generation
        await new Promise<void>((resolve) => setTimeout(resolve, 20));
      }
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
