import { getViolationNodes } from '@/lib/axe';
import Link from 'next/link';
import { ImpactBadge } from '@/components/badge';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';

export default function Violations() {
  const allViolationNodes = getViolationNodes();

  return (
    <>
      <h1>All violations</h1>

      <Table>
        <TableCaption>
          A list of all elements that cause an accessibility violation.
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Target</TableHead>
            <TableHead>Rule id</TableHead>
            <TableHead>Impact</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {allViolationNodes.map((violation) => (
            <TableRow key={violation.id}>
              <TableCell className="font-medium">
                <Link href={`/violations/${violation.id}`}>
                  {violation.target}
                </Link>
              </TableCell>
              <TableCell> {violation.rule.id}</TableCell>
              <TableCell>
                <ImpactBadge impact={violation.impact!} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
