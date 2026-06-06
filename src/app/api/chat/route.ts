import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

const client = new Anthropic();

export async function POST(request: Request) {
  try {
    const body = await request.json() as {
      model?: string;
      systemPrompt?: string;
      message?: string;
      maxTokens?: number;
    };

    const { model, systemPrompt, message, maxTokens } = body;

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
    }

    const response = await client.messages.create({
      model: model ?? 'claude-sonnet-4-6',
      max_tokens: maxTokens ?? 1024,
      ...(systemPrompt?.trim() ? { system: systemPrompt.trim() } : {}),
      messages: [{ role: 'user', content: message.trim() }],
    });

    const textBlock = response.content.find(b => b.type === 'text');

    return NextResponse.json({
      content: textBlock?.type === 'text' ? textBlock.text : '',
      usage: {
        input: response.usage.input_tokens,
        output: response.usage.output_tokens,
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'An unexpected error occurred';
    console.error('[chat]', msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
