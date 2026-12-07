import { notFound } from 'next/navigation';
import { getViolationById } from '@/lib/axe';
import { htmlStringToArray } from '@/lib/utils';
import { ImpactBadge } from '@/components/badge';
import { HighlightedCodeBlock } from '@/components/highlightedCodeBlock';
import {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent
} from '@/components/ui/code-block';
import { FileCodeCorner } from 'lucide-react';

export default async function ViolationPage({
  params
}: {
  params: Promise<{ ruleId: string }>;
}) {
  const { ruleId } = await params;
  const violation = getViolationById(ruleId);

  if (!violation) notFound();

  const violationHtml = htmlStringToArray(violation.html);

  return (
    <section>
      <h1 className="text-2xl">
        {violation.target} - {violation.rule.id}
      </h1>
      <ImpactBadge impact={violation.impact!} />
      <p className="mb-4">{violation.rule.description}</p>
      <CodeBlock className="mb-4">
        <CodeBlockHeader>
          <CodeBlockTitle>
            <FileCodeCorner />
            {violation.ancestry}
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={violation.html} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent wrap={true}>
          {violationHtml.map((line, index) => (
            <HighlightedCodeBlock
              line={line}
              key={index}
            />
          ))}
        </CodeBlockContent>
      </CodeBlock>
      <p className="mb-4">
        Learn more about this type of violation:{' '}
        <a
          href={violation.rule.helpUrl}
          className="underline text-muted-foreground hover:text-accent-foreground transition-colors duration-200">
          {violation.rule.helpUrl}
        </a>
      </p>
      <p className="mb-4">{violation.failureSummary}</p>
      <h2 className="text-xl">This rule is included in the following tags:</h2>
      <ul className="list-disc list-inside">
        {violation.rule.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </section>
  );
}
