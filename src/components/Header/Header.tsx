import NavBar from './NavBar';
import TopBar from './TopBar';

import styles from './Header.module.scss';

const Header = () => {
  return (
    <header className={styles.Header}>
      <TopBar />
      <NavBar />
    </header>
  );
};

export default Header;
