import { streamText, UIMessage, convertToCoreMessages } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const {
    messages,
    model,
    webSearch,
  }: { messages: UIMessage[]; model: string; webSearch: boolean } = await req.json();

  try {
    // Prefer AI Gateway web search if toggled, otherwise use selected model.
    // Use provider-prefixed IDs (openai:, deepseek:, perplexity:) which the AI SDK resolves via env keys.
    const selectedModel = webSearch
      ? 'perplexity:sonar'
      : model || 'openai:gpt-4o-mini';

    const result = streamText({
      model: selectedModel,
      messages: convertToCoreMessages(messages),
      system:
        'You are a helpful assistant that can answer questions and help with tasks.',
    });

    // send sources and reasoning back to the client
    return result.toUIMessageStreamResponse({
      sendSources: true,
      sendReasoning: true,
    });
  } catch (error: unknown) {
    const message =
      (error as Error)?.message || 'Failed to start streaming response.';
    return new Response(JSON.stringify({ error: message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
