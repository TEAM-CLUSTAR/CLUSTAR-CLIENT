import * as styles from './tree-line.css';

export type TreeBranchType = 'line' | 'branch' | 'last' | 'none';

interface TreeLineProps {
  branches: TreeBranchType[];
}

const TreeLine = ({ branches }: TreeLineProps) => {
  return (
    <span aria-hidden className={styles.indent}>
      {branches.map((type, depth) => (
        <span key={depth} className={styles.branch({ type })} />
      ))}
    </span>
  );
};

export default TreeLine;
