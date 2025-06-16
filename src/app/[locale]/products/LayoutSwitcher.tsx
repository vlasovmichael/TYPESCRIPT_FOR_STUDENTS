import React from 'react';
import { useTranslations } from 'next-intl';
import GridIcon from '@/components/icons/GridIcon';
import ListIcon from '@/components/icons/ListIcon';
import styles from './styles/LayoutSwitcher.module.scss';

type Layout = 'grid' | 'list';

interface Props {
  layout: Layout;
  setLayout: (layout: Layout) => void;
}

const LayoutSwitcher: React.FC<Props> = ({ layout, setLayout }) => {
  const t = useTranslations();

  return (
    <div className={styles.LayoutSwitcher}>
      <span className={styles.LayoutSwitcher__text}>
        {t('LayoutSwitcherView')}
      </span>
      <button
        className={`${styles.btn} ${layout === 'grid' ? styles.active : ''}`}
        onClick={() => setLayout('grid')}
        aria-label="Switch to horizontal layout"
      >
        <GridIcon />
      </button>
      <button
        className={`${styles.btn} ${layout === 'list' ? styles.active : ''}`}
        onClick={() => setLayout('list')}
        aria-label="Switch to vertical layout"
      >
        <ListIcon />
      </button>
    </div>
  );
};

export default LayoutSwitcher;
