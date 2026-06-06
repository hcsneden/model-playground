/**
 * POST /api/generate-form
 *
 * Accepts a plain-English description of a form and returns a FormSchema
 * object that the front-end can render using @model-playground/ui.
 *
 * Body: { prompt: string }
 * Response: { schema: FormSchema } | { error: string }
 */

import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';
import type { FormSchema } from '@/lib';

const client = new Anthropic();

// The system prompt is where the magic lives — it instructs Claude to return
// a strict JSON schema that matches our FormSchema type exactly.
const SYSTEM_PROMPT = `You are a form schema generator. The user will describe a form in plain English.
Your job is to return a valid JSON object that matches the following TypeScript type exactly:

interface FormSchema {
  id: string;           // kebab-case, derived from the form title
  title: string;        // human-readable form title
  description?: string; // 1-2 sentence description of the form's purpose
  submitLabel?: string; // defaults to "Submit" if not specified
  sections: Array<{
    id: string;
    title?: string;
    description?: string;
    fields: Array<{
      id: string;             // kebab-case field identifier
      type: 'text' | 'email' | 'tel' | 'url' | 'password' | 'number' | 'textarea' | 'select' | 'checkbox' | 'checkbox-group' | 'date' | 'radio';
      label: string;
      placeholder?: string;
      helperText?: string;
      defaultValue?: string | boolean | string[];
      options?: Array<{ label: string; value: string; disabled?: boolean }>;
      validation?: {
        required?: boolean;
        min?: number;
        max?: number;
        minLength?: number;
        maxLength?: number;
        pattern?: string;
        message?: string;
      };
      width?: 'full' | 'half';
      disabled?: boolean;
    }>;
  }>;
}

Rules:
- Return ONLY the JSON object. No markdown, no explanation, no code fences.
- Use sensible field types — email fields should be type "email", phone fields "tel", etc.
- Group related fields into sections with descriptive titles.
- Use width "half" for short fields like first name / last name so they sit side by side.
- Add validation rules that match the field's purpose (email pattern, required fields, etc).
- Generate realistic placeholder text.
- For select, radio, and checkbox-group fields you MUST include an options array.
- IDs must be unique within the schema and use kebab-case.`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { prompt } = body as { prompt?: string };

    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return NextResponse.json(
        { error: 'A prompt is required.' },
        { status: 400 }
      );
    }

    if (prompt.length > 1000) {
      return NextResponse.json(
        { error: 'Prompt must be under 1000 characters.' },
        { status: 400 }
      );
    }

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: prompt.trim(),
        },
      ],
    });

    // Extract the text response
    const textBlock = message.content.find((block) => block.type === 'text');
    if (!textBlock || textBlock.type !== 'text') {
      throw new Error('No text response from Claude');
    }

    // Parse and validate the JSON
    let schema: FormSchema;
    try {
      schema = JSON.parse(textBlock.text) as FormSchema;
    } catch {
      console.error('Failed to parse Claude response:', textBlock.text);
      throw new Error('Claude returned invalid JSON');
    }

    // Basic structural validation before returning
    if (!schema.id || !schema.title || !Array.isArray(schema.sections)) {
      throw new Error('Schema is missing required fields');
    }

    return NextResponse.json({ schema });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'An unexpected error occurred';
    console.error('[generate-form]', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
