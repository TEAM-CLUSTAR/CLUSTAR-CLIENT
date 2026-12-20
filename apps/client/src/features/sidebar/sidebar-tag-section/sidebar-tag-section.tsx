import { Tooltip } from '@cds/ui';

import { useGetTag } from '@shared/apis/tag/queries';
import MenuItem from '@shared/components/menu-item/menu-item';
import TagTree, {
  TagTreeItemState,
} from '@shared/components/tag-tree/tag-tree';
import { useTreeExpansion } from '@shared/hooks/use-tree-expansion';

import { SidebarSelection } from '../type';

import * as styles from '../sidebar.css';

const getMenuExpanded = ({ hasChildren, isExpanded }: TagTreeItemState) => {
  if (!hasChildren) {
    return undefined;
  }

  return isExpanded;
};

interface SidebarTagSectionProps {
  isExpanded: boolean;
  selection: SidebarSelection;
  onSelectTag: (tagId: number) => void;
  onExpand: () => void;
}

const SidebarTagSection = ({
  isExpanded,
  selection,
  onSelectTag,
  onExpand,
}: SidebarTagSectionProps) => {
  const { data: tagList = [] } = useGetTag();
  const { expandedIds, toggle } = useTreeExpansion();

  const selectedTagId = selection.type === 'tag' ? selection.tagId : null;

  return (
    <>
      {isExpanded ? (
        <div className={styles.tagSectionContainer}>
          <TagTree
            tags={tagList}
            expandedIds={expandedIds}
            renderItem={(tag, itemState) => (
              <MenuItem
                iconName="ic_tag"
                content={tag.name}
                isSelected={selectedTagId === tag.tagId}
                isExpanded={getMenuExpanded(itemState)}
                onClick={() => {
                  onSelectTag(tag.tagId);
                  if (itemState.hasChildren) {
                    toggle(tag.tagId);
                  }
                }}
              />
            )}
          />
        </div>
      ) : (
        <ul className={styles.pannelList}>
          <li className={styles.pannelItem}>
            <MenuItem
              iconName="ic_tag"
              isSelected={selection.type === 'tag'}
              onClick={onExpand}
            />
            <div className={styles.tooltip}>
              <Tooltip title="태그" />
            </div>
          </li>
        </ul>
      )}
    </>
  );
};

export default SidebarTagSection;
