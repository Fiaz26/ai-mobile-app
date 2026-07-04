import { useCallback, useState } from 'react';
import { fetch } from 'expo/fetch';

const getApiBase = () => {
  const domain = process.env.EXPO_PUBLIC_DOMAIN;
  if (domain) return `https://${domain}`;
  return '';
};

export type Message = { role: 'system' | 'user' | 'assistant'; content: string };

type SSEData = { content?: string; done?: boolean; error?: string };

export function useGenerate() {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async (messages: Message[]): Promise<string> => {
    setIsLoading(true);
    setText('');
    setError(null);
    let fullText = '';

    try {
      const response = await fetch(`${getApiBase()}/api/ai/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages }),
      });

      if (!response.ok) {
        const body = await response.text();
        throw new Error(body || `Server error ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No response stream');

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;

          // Only swallow JSON parse errors, not intentional throws
          let data: SSEData | null = null;
          try {
            data = JSON.parse(line.slice(6)) as SSEData;
          } catch {
            continue;
          }

          if (data.content) {
            fullText += data.content;
            setText(fullText);
          }
          if (data.error) {
            throw new Error(data.error);
          }
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Generation failed';
      setError(msg);
    } finally {
      setIsLoading(false);
    }

    return fullText;
  }, []);

  const reset = useCallback(() => {
    setText('');
    setError(null);
    setIsLoading(false);
  }, []);

  return { text, isLoading, error, generate, reset };
}
