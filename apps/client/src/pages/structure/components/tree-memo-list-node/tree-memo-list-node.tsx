import { memo } from 'react';
import type { Node, NodeProps } from '@xyflow/react';
import { Handle, Position } from '@xyflow/react';

import { StructureMemoTypes } from '@shared/types/memo-info-type';

import TreeMemo from './components/tree-memo/tree-memo';

import * as styles from './tree-memo-list-node.css';

type TreeMemoListNodeDataTypes = Node<
  {
    tagName: string;
    tagColor: string;
    memos: StructureMemoTypes[];
  },
  'memo'
>;

const TreeMemoListNode = ({
  data,
  isConnectable,
}: NodeProps<TreeMemoListNodeDataTypes>) => {
  const { tagName, memos } = data;

  return (
    <div>
      <Handle
        id="treeMemoHandle"
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        className={styles.handle}
      />
      <div className={styles.container}>
        <span className={styles.title}>{tagName}</span>
        <div className={styles.memosContainer}>
          {memos.map((memo) => (
            <TreeMemo key={memo.memoId} memo={memo} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default memo(TreeMemoListNode);
