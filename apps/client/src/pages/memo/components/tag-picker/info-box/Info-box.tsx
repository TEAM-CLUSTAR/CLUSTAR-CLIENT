import { ReactNode } from 'react';

import * as styles from './Info-box.css';

type InfoType = 'create' | 'error';

interface InfoBoxProps {
  type: InfoType;
  icon: ReactNode;
  message: string;
  onClick?: () => void;
}

const InfoBox = ({ type, icon, message, onClick }: InfoBoxProps) => {
  return (
    <div className={styles.container({ type })} onClick={onClick}>
      {icon}
      <p className={styles.message({ type })}>{message}</p>
    </div>
  );
};

export default InfoBox;
