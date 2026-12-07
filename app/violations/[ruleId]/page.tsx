import { notFound } from 'next/navigation';
import { getViolationById } from '@/lib/axe';
import { ImpactBadge } from '@/components/badge';

export default async function ViolationPage({
  params
}: {
  params: Promise<{ ruleId: string }>;
}) {
  const { ruleId } = await params;
  const violation = getViolationById(ruleId);

  if (!violation) notFound();

  return (
    <section>
      <h1>
        {violation.target} - {violation.rule.id}
      </h1>
      <ImpactBadge impact={violation.impact!} />
      <p>{violation.rule.description}</p>
      <div>
        <span>Target element&apos;s tree:</span>
        <pre>{violation.ancestry}</pre>
        <code>{violation.html}</code>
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
