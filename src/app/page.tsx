'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { SelectInput } from '@/components/ui/SelectInput';
import type { FieldOption } from '@/lib/types';
import PromptPanel from '@/components/PromptPanel/PromptPanel';

const MODELS: FieldOption[] = [
  { label: 'Sonnet 4.6', value: 'claude-sonnet-4-6' },
  { label: 'Opus 4.8',   value: 'claude-opus-4-8' },
  { label: 'Haiku 4.5',  value: 'claude-haiku-4-5' },
];

interface PanelState {
  response:  string;
  isLoading: boolean;
  error:     string;
  usage?:    { input: number; output: number };
}

const EMPTY: PanelState = { response: '', isLoading: false, error: '' };

export default function Home() {
  const [modelA,     setModelA]     = useState('claude-sonnet-4-6');
  const [maxTokensA, setMaxTokensA] = useState('1024');
  const [modelB,     setModelB]     = useState('claude-sonnet-4-6');
  const [maxTokensB, setMaxTokensB] = useState('1024');
  const [prompt,     setPrompt]     = useState('');
  const [panelA,     setPanelA]     = useState<PanelState>({ ...EMPTY });
  const [panelB,     setPanelB]     = useState<PanelState>({ ...EMPTY });

  function update(id: 'A' | 'B', patch: Partial<PanelState>) {
    if (id === 'A') setPanelA(p => ({ ...p, ...patch }));
    else            setPanelB(p => ({ ...p, ...patch }));
  }

  async function runPanel(id: 'A' | 'B') {
    const model     = id === 'A' ? modelA     : modelB;
    const maxTokens = id === 'A' ? maxTokensA : maxTokensB;
    const panel     = id === 'A' ? panelA     : panelB;
    if (!prompt.trim() || panel.isLoading) return;

    update(id, { isLoading: true, error: '', response: '', usage: undefined });

    try {
      const res = await fetch('/api/chat', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          systemPrompt: '',
          message:      prompt,
          maxTokens:    parseInt(maxTokens, 10) || 1024,
        }),
      });

      const data = await res.json() as {
        content?: string;
        usage?:   { input: number; output: number };
        error?:   string;
      };

      if (!res.ok) throw new Error(data.error ?? 'Request failed');
      update(id, { response: data.content ?? '', usage: data.usage, isLoading: false });
    } catch (err) {
      update(id, {
        error:     err instanceof Error ? err.message : 'Something went wrong',
        isLoading: false,
      });
    }
  }

  function runBoth() {
    runPanel('A');
    runPanel('B');
  }

  const anyLoading = panelA.isLoading || panelB.isLoading;

  return (
    <>
      <header className="site-header">
        <h1>Model Playground</h1>
      </header>

      <main>
        {/* Config card — per-panel model + max tokens */}
        <div className="config-card">
          <div className="config-section">
            <span className="config-section-heading">Model A</span>
            <div className="config-group">
              <div className="config-field">
                <label className="config-label" htmlFor="model-a">model</label>
                <SelectInput
                  id="model-a"
                  value={modelA}
                  options={MODELS}
                  onChange={e => setModelA(e.target.value)}
                  size="sm"
                  fullWidth={false}
                />
              </div>
              <div className="config-field">
                <label className="config-label" htmlFor="max-tokens-a">max tokens</label>
                <input
                  type="number"
                  id="max-tokens-a"
                  className="config-input"
                  value={maxTokensA}
                  onChange={e => setMaxTokensA(e.target.value)}
                  min={1}
                  max={8192}
                />
              </div>
            </div>
          </div>

          <div className="config-divider" />

          <div className="config-section">
            <span className="config-section-heading">Model B</span>
            <div className="config-group">
              <div className="config-field">
                <label className="config-label" htmlFor="model-b">model</label>
                <SelectInput
                  id="model-b"
                  value={modelB}
                  options={MODELS}
                  onChange={e => setModelB(e.target.value)}
                  size="sm"
                  fullWidth={false}
                />
              </div>
              <div className="config-field">
                <label className="config-label" htmlFor="max-tokens-b">max tokens</label>
                <input
                  type="number"
                  id="max-tokens-b"
                  className="config-input"
                  value={maxTokensB}
                  onChange={e => setMaxTokensB(e.target.value)}
                  min={1}
                  max={8192}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Prompt + outputs on the surface card */}
        <div className="prompt-card">
          <div className="prompt-section">
            <label className="section-label" htmlFor="prompt">Prompt</label>
            <textarea
              id="prompt"
              className="prompt-textarea"
              placeholder="write your prompt here"
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              rows={4}
            />
            <div className="prompt-actions">
              <Button size="sm" onClick={runBoth} isLoading={anyLoading} disabled={!prompt.trim()}>
                run
              </Button>
            </div>
          </div>

          <div className="outputs">
            <PromptPanel
              panelId="A"
              response={panelA.response}
              isLoading={panelA.isLoading}
              error={panelA.error}
              usage={panelA.usage}
            />
            <PromptPanel
              panelId="B"
              response={panelB.response}
              isLoading={panelB.isLoading}
              error={panelB.error}
              usage={panelB.usage}
            />
          </div>
        </div>
      </main>
    </>
  );
}
