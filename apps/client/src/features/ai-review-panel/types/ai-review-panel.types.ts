export type ReviewStatus =
  | 'idle'
  | 'reviewing'
  | 'completed'
  | 'failed'
  | 'ended';

export type ReviewTab = 'remaining' | 'filled';

export type GapStatus =
  | 'open'
  | 'reading'
  | 'questionFailed'
  | 'answering'
  | 'refining'
  | 'refineFailed'
  | 'previewing'
  | 'insertFailed'
  | 'applied';

export interface ReviewMessage {
  messageId: number;
  role: 'USER' | 'AI';
  content: string;
}

export interface Gap {
  findingId: number;
  category: string;
  categoryColor: string;
  title: string;
  reason: string;
  evidence: string;
  question: string;
  messages: ReviewMessage[];
  status: GapStatus;
  anchorText: string;
  sectionLabel?: string;
  appliedText?: string;
  refinedText?: string;
  rawText?: string;
}

export type GapProgress =
  | { status: 'reading'; answer: string }
  | { status: 'refining' | 'refineFailed' }
  | {
      status: 'previewing' | 'insertFailed';
      refinedText: string;
      rawText: string;
    };
