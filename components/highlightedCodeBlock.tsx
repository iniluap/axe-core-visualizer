'use client';

import { useHighlightedCode } from '@/hooks/use-highlighted-code';
import { CodeBlockLine } from '@/components/ui/code-block';

interface HighlightedCodeBlockProps {
  line: string;
}

export function HighlightedCodeBlock({ line }: HighlightedCodeBlockProps) {
  const code = useHighlightedCode(line, 'html');

  return <CodeBlockLine>{code}</CodeBlockLine>;
}
