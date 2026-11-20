import type { AxeResults, NodeResult, Result } from 'axe-core';
import { v5 as uuidv5 } from 'uuid';
import raw from '@/data/axe-results.json';

const NODE_ID_NAMESPACE = '3f6c2b9e-8a41-4d5e-9c27-1b7f0e6a4d12';

export const results = raw as unknown as AxeResults;

export type ViolationNode = NodeResult & {
  rule: Result;
  id: string;
};

export const getAllViolatedRules = () => results.violations;

export const getViolationNodes = (): ViolationNode[] => {
  return results.violations.flatMap((rule) => {
    return rule.nodes.map((node) => ({
      ...node,
      rule,
      id: uuidv5(`${rule.id}#${node.target}`, NODE_ID_NAMESPACE)
    }));
  });
};

export const getViolationById = (id: string): ViolationNode | undefined =>
  getViolationNodes().find((node) => node.id === id);

export const getCriticalViolatedRules = (results: AxeResults) =>
  results.violations.filter((violation) => violation.impact === 'critical');

export const getSeriousViolatedRules = (results: AxeResults) =>
  results.violations.filter((violation) => violation.impact === 'serious');

export const getModerateViolatedRules = (results: AxeResults) =>
  results.violations.filter((violation) => violation.impact === 'moderate');

export const getMinorViolatedRules = (results: AxeResults) =>
  results.violations.filter((violation) => violation.impact === 'minor');
