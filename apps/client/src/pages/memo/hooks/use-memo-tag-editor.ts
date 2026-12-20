import { useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { toast } from '@cds/ui';

import { MemoTag, MemoType } from '@pages/memo/types/memo-type';

import { useFlatTags, useGetTag, usePostTag } from '@shared/apis/tag/queries';
import { TAG_KEY } from '@shared/apis/tag/query-key';
import { TagNode } from '@shared/apis/tag/type';
import { TreeNode } from '@shared/utils/build-tree';

interface UseMemoTagEditorParams {
  tagList: MemoType['tagList'];
  editMemo: (changes: Partial<MemoType>) => void;
}

const splitTagPath = (input: string) =>
  input.split('/').map((segment) => segment.trim());

const toPathKey = (path: string[]) => path.join('/').toLowerCase();

const MAX_TAG_DEPTH = 3;
const MAX_TAG_NAME_LENGTH = 20;

const TAG_PATH_RULES = [
  {
    isInvalid: (path: string[]) => path.length > MAX_TAG_DEPTH,
    message: `태그는 ${MAX_TAG_DEPTH}단계까지 만들 수 있어요`,
  },
  {
    isInvalid: (path: string[]) => path.some((name) => name === ''),
    message: '‘/’ 앞뒤에 태그 이름을 써 주세요',
  },
  {
    isInvalid: (path: string[]) =>
      path.some((name) => name.length > MAX_TAG_NAME_LENGTH),
    message: `태그는 ${MAX_TAG_NAME_LENGTH}자까지 쓸 수 있어요`,
  },
];

const getTagPathError = (path: string[]) =>
  TAG_PATH_RULES.find((rule) => rule.isInvalid(path))?.message;

const findTagByName = (
  tags: TagNode[],
  name: string,
  parentId: number | null,
) =>
  tags.find(
    (tag) =>
      tag.name.toLowerCase() === name.toLowerCase() &&
      tag.parentId === parentId,
  );

const findTagByPath = (tags: TagNode[], path: string[]) => {
  if (path.length === 1) {
    const [name] = path;
    return (
      findTagByName(tags, name, null) ??
      tags.find((tag) => tag.name.toLowerCase() === name.toLowerCase())
    );
  }

  let found: TagNode | undefined;
  for (const name of path) {
    found = findTagByName(tags, name, found?.tagId ?? null);
    if (!found) {
      return undefined;
    }
  }

  return found;
};

const TAG_PATH_LABEL_SEPARATOR = ' › ';

export interface SelectedTag {
  tagId: number;
  label: string;
  color: string;
}

const toSelectedTag = (tag: MemoTag): SelectedTag => ({
  tagId: tag.tagId,
  label: [...tag.parentTags.map(({ name }) => name), tag.name].join(
    TAG_PATH_LABEL_SEPARATOR,
  ),
  color: tag.color,
});

const getAncestorTags = (tags: TagNode[], tag: TagNode): TagNode[] => {
  const parent = tags.find(({ tagId }) => tagId === tag.parentId);
  if (!parent) {
    return [];
  }

  return [...getAncestorTags(tags, parent), parent];
};

const toMemoTag = (tag: TagNode, ancestors: TagNode[]): MemoTag => ({
  tagId: tag.tagId,
  name: tag.name,
  color: tag.color,
  type: tag.type,
  parentTags: ancestors.map(({ tagId, name }) => ({ tagId, name })),
});

const getSearchKeyword = (path: string[]) => {
  const names = path.filter((name) => name !== '');
  return names.length === 0 ? '' : names[names.length - 1].toLowerCase();
};

const filterTagTree = (
  tags: TreeNode<TagNode>[],
  keyword: string,
): TreeNode<TagNode>[] =>
  tags
    .filter((tag) => tag.type === 'NORMAL')
    .flatMap((tag) => {
      if (tag.name.toLowerCase().includes(keyword)) {
        return [{ ...tag, children: filterTagTree(tag.children, '') }];
      }

      const children = filterTagTree(tag.children, keyword);
      if (children.length === 0) {
        return [];
      }

      return [{ ...tag, children }];
    });

export const useMemoTagEditor = ({
  tagList,
  editMemo,
}: UseMemoTagEditorParams) => {
  const queryClient = useQueryClient();

  const { data: flatTags = [] } = useFlatTags();
  const { data: tagTree = [] } = useGetTag();
  const [tagInputValue, setTagInputValue] = useState('');

  const pendingPathKeysRef = useRef(new Set<string>());
  const tagListRef = useRef(tagList);
  tagListRef.current = tagList;
  const editMemoRef = useRef(editMemo);
  editMemoRef.current = editMemo;

  const { mutateAsync: createTag } = useMutation(usePostTag());

  const isTagInputEmpty = tagInputValue.trim() === '';
  const tagInputPath = splitTagPath(tagInputValue);

  const visibleTagTree = filterTagTree(tagTree, getSearchKeyword(tagInputPath));
  const selectedTagIds: ReadonlySet<number> = new Set(
    tagList.map(({ tagId }) => tagId),
  );
  const selectedTags = tagList.map(toSelectedTag);
  const tagInputError = isTagInputEmpty
    ? undefined
    : getTagPathError(tagInputPath);
  const canCreateTag =
    !isTagInputEmpty &&
    !tagInputError &&
    !findTagByPath(flatTags, tagInputPath);

  const addTagToMemo = (tag: TagNode) => {
    if (selectedTagIds.has(tag.tagId)) {
      return;
    }

    editMemo({
      tagList: [...tagList, toMemoTag(tag, getAncestorTags(flatTags, tag))],
    });
  };

  const deselectTag = (tagId: number) => {
    editMemo({ tagList: tagList.filter((tag) => tag.tagId !== tagId) });
  };

  const handleToggleTag = (tagId: number) => {
    if (selectedTagIds.has(tagId)) {
      deselectTag(tagId);
      return;
    }

    const tagToAdd = flatTags.find((tag) => tag.tagId === tagId);
    if (tagToAdd) {
      addTagToMemo(tagToAdd);
    }
  };

  const clearTags = () => {
    editMemo({ tagList: [] });
  };

  const handleTagInputChange = (value: string) => {
    setTagInputValue(value);
  };

  const createTagOrThrow = async (
    name: string,
    parentId: number | null,
  ): Promise<TagNode> => {
    const { data } = await createTag({
      name,
      parentTagId: parentId ?? undefined,
    });
    if (data === undefined) {
      throw new Error('태그 생성 응답에 data가 없어요.');
    }

    return data;
  };

  const createTagAlongPath = async (path: string[]) => {
    const ancestors: TagNode[] = [];
    let parentId: number | null = null;

    for (const name of path.slice(0, -1)) {
      const ancestor: TagNode =
        findTagByName(flatTags, name, parentId) ??
        (await createTagOrThrow(name, parentId));
      ancestors.push(ancestor);
      parentId = ancestor.tagId;
    }

    const createdChild = await createTagOrThrow(
      path[path.length - 1],
      parentId,
    );

    queryClient.invalidateQueries({ queryKey: TAG_KEY.ALL });
    editMemoRef.current({
      tagList: [...tagListRef.current, toMemoTag(createdChild, ancestors)],
    });
  };

  const handleCreateTag = () => {
    const path = tagInputPath;
    if (isTagInputEmpty || tagInputError) {
      return;
    }

    setTagInputValue('');

    const existingTag = findTagByPath(flatTags, path);
    if (existingTag) {
      addTagToMemo(existingTag);
      return;
    }

    const pathKey = toPathKey(path);
    if (pendingPathKeysRef.current.has(pathKey)) {
      return;
    }

    pendingPathKeysRef.current.add(pathKey);
    createTagAlongPath(path)
      .catch(() => {
        toast.error('태그를 만들지 못했어요.');
      })
      .finally(() => {
        pendingPathKeysRef.current.delete(pathKey);
      });
  };

  return {
    visibleTagTree,
    tagInputError,
    canCreateTag,
    selectedTagIds,
    selectedTags,
    tagInputValue,
    handleTagInputChange,
    handleCreateTag,
    handleToggleTag,
    deselectTag,
    clearTags,
  };
};
