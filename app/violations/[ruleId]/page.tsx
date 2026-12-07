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
      <h1>
        {violation.target} - {violation.rule.id}
      </h1>
      <ImpactBadge impact={violation.impact!} />
      <p>{violation.rule.description}</p>
      <div>
        <CodeBlock>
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
      </div>
      <p>
        Learn more about this type of violation:{' '}
        <a href={violation.rule.helpUrl}>{violation.rule.helpUrl}</a>
      </p>
      <p>{violation.failureSummary}</p>
      <h2>This rule is included in the following tags:</h2>
      <ul>
        {violation.rule.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </section>
  );
}
