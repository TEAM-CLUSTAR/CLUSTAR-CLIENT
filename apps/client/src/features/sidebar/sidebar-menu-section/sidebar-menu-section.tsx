import MemoSearchModal from '@features/memo-search-modal/memo-search-modal';
import { PATH } from '@router/path';
import { useNavigation } from 'react-router';

import { IconName } from '@cds/icon';
import { Tooltip } from '@cds/ui';

import MenuItem from '@shared/components/menu-item/menu-item';

import { SidebarSelection } from '../type';

import * as styles from '../sidebar.css';

interface SidebarMenuSectionProps {
  isExpanded: boolean;
  selection: SidebarSelection;
  onSelectMenu: (path: string) => void;
  onClickSearch: () => void;
  onExpand: () => void;
  isSearchMoalOpen: boolean;
  setIsSearchModalOpen: (value: boolean) => void;
}

interface MenuEntry {
  id: string;
  iconName: IconName;
  text: string;
  path: string;
}

const MENU_ITEMS: MenuEntry[] = [
  {
    id: 'new-memo',
    iconName: 'ic_newmemo',
    text: '새 메모',
    path: PATH.MEMO_NEW,
  },
  {
    id: 'all-memo',
    iconName: 'ic_allmemo',
    text: '전체 메모',
    path: PATH.ROOT,
  },
];

const SidebarMenuSection = ({
  isExpanded,
  selection,
  onSelectMenu,
  onClickSearch,
  isSearchMoalOpen,
  setIsSearchModalOpen,
}: SidebarMenuSectionProps) => {
  const navigation = useNavigation();
  const selectedMenuPath = selection.type === 'menu' ? selection.path : null;
  const isCreatingMemo =
    navigation.state !== 'idle' &&
    navigation.location?.pathname === PATH.MEMO_NEW;

  return (
    <ul className={styles.pannelList}>
      <li key="search" className={styles.pannelItem}>
        <Tooltip text="검색" position="right" disabled={isExpanded}>
          <MenuItem
            iconName="ic_search"
            content="검색"
            onClick={onClickSearch}
          />
        </Tooltip>
      </li>
      <MemoSearchModal
        open={isSearchMoalOpen}
        onOpenChange={setIsSearchModalOpen}
      />
      {MENU_ITEMS.map(({ id, iconName, text, path }) => (
        <li key={id} className={styles.pannelItem}>
          <Tooltip text={text} position="right" disabled={isExpanded}>
            <MenuItem
              iconName={iconName}
              content={text}
              isSelected={selectedMenuPath === path}
              disabled={path === PATH.MEMO_NEW && isCreatingMemo}
              onClick={() => onSelectMenu(path)}
            />
          </Tooltip>
        </li>
      ))}
    </ul>
  );
};

export default SidebarMenuSection;
