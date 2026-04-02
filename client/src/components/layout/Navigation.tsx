import { Link } from 'react-router-dom';
import { LayoutDashboard, Users, LogOut, Settings } from 'lucide-react';
import styles from './Navigation.module.css';

export default function Navigation() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <div className={styles.logo}></div>
        <span className={styles.brandName}>CollabBoard</span>
      </div>
      
      <div className={styles.navLinks}>
        <Link to="/dashboard" className={styles.link}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>
        <Link to="/dashboard/teams" className={styles.link}>
          <Users size={20} />
          <span>Teams</span>
        </Link>
      </div>

      <div className={styles.footer}>
        <button className={styles.iconBtn}>
          <Settings size={20} />
        </button>
        <button className={styles.iconBtn}>
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
}
