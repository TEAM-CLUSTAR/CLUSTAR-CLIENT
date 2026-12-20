import type { FindingResponse } from '../apis/type';
import type {
  Gap,
  GapProgress,
  GapStatus,
  ReviewMessage,
} from '../types/ai-review-panel.types';

const CATEGORY: Record<
  FindingResponse['category'],
  { name: string; color: string }
> = {
  CRITERIA: { name: '판단 기준', color: 'violet' },
  STAKEHOLDER: { name: '빠진 사람', color: 'amber' },
  EDGE_CASE: { name: '예외 상황', color: 'rose' },
};

const STATUS: Record<FindingResponse['status'], GapStatus> = {
  OPEN: 'open',
  ANSWERING: 'answering',
  APPLIED: 'applied',
};

const toMessages = (
  messages: ReviewMessage[],
  answer?: string,
): ReviewMessage[] =>
  answer === undefined
    ? messages
    : [...messages, { messageId: -1, role: 'USER', content: answer }];

export const toGap = (
  finding: FindingResponse,
  progress?: GapProgress,
): Gap => ({
  ...finding,
  category: CATEGORY[finding.category].name,
  categoryColor: CATEGORY[finding.category].color,
  messages: toMessages(finding.messages, progress?.answer),
  status: progress?.status ?? STATUS[finding.status],
  refinedText: progress?.refinedText,
  rawText: progress?.rawText,
});
