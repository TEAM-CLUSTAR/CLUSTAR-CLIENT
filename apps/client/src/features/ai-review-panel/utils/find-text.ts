import { renderMarkdown } from '@shared/markdown-editor/blocks';

const getText = (block: Element) => block.textContent?.trim() ?? '';

const toPlainLines = (markdown: string) => {
  const container = document.createElement('div');
  renderMarkdown(container, markdown);

  return Array.from(container.children).map(getText);
};

const createTextRange = (block: Element, start: number, end: number) => {
  const range = document.createRange();
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  let position = 0;

  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const nodeEnd = position + node.length;
    if (start >= position && start < nodeEnd) {
      range.setStart(node, start - position);
    }
    if (end <= nodeEnd) {
      range.setEnd(node, end - position);
      break;
    }
    position = nodeEnd;
  }

  return range;
};

export const findSentenceRange = (
  editor: HTMLElement,
  sentence: string,
  sectionLabel = '',
): Range | null => {
  const [target] = toPlainLines(sentence);
  if (!target) return null;

  const blocks = Array.from(editor.children);
  const labels = [sectionLabel.trim(), ...toPlainLines(sectionLabel)].filter(
    Boolean,
  );
  const sectionIndex = blocks.findIndex((block) =>
    labels.includes(getText(block)),
  );
  const hasTarget = (block: Element) => block.textContent?.includes(target);
  const block =
    blocks.slice(Math.max(sectionIndex, 0)).find(hasTarget) ??
    blocks.find(hasTarget);
  if (!block) return null;

  const start = block.textContent?.indexOf(target) ?? 0;

  return createTextRange(block, start, start + target.length);
};

export const findInsertedBlocks = (
  editor: HTMLElement,
  insertedText: string,
  sentenceRange: Range | null,
): HTMLElement[] => {
  const blocks = Array.from(editor.children) as HTMLElement[];
  const lines = toPlainLines(insertedText);
  const sentenceIndex = blocks.findIndex(
    (block) => sentenceRange && block.contains(sentenceRange.endContainer),
  );
  const start = blocks.findIndex(
    (_, index) =>
      index > sentenceIndex &&
      lines.every(
        (line, i) => blocks[index + i] && getText(blocks[index + i]) === line,
      ),
  );

  return start < 0 ? [] : blocks.slice(start, start + lines.length);
};
