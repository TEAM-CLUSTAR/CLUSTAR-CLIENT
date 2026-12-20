export interface TagListTypes {
  tagId: number;
  name: string;
  color: string;
  type: 'NORMAL' | 'AI';
}

export interface StructureMemoTypes {
  memoId: number;
  title: string;
  content: string;
  tagList: TagListTypes[];
}
