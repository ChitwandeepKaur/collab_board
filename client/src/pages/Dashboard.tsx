import React from 'react';
import Navigation from '../components/layout/Navigation';
import styles from './Dashboard.module.css';
import { Plus, Search, Clock, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  const handleCreateWorkspace = () => {
    // In a real app, this would trigger an optimistic mutation first.
    const mockId = Math.random().toString(36).substring(7);
    navigate(`/workspace/${mockId}`);
  };

  return (
    <div className={styles.container}>
      <Navigation />
      
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Welcome back, Alex</h1>
            <p className={styles.subtitle}>Here is what's happening in your workspaces.</p>
          </div>
          
          <div className={styles.headerActions}>
            <div className={styles.searchBar}>
              <Search size={18} className={styles.searchIcon} />
              <input type="text" placeholder="Search boards..." className={styles.searchInput} />
            </div>
            <button className={styles.primaryBtn} onClick={handleCreateWorkspace}>
              <Plus size={20} />
              New Board
            </button>
          </div>
        </header>

        <section className={styles.recentSection}>
          <h2 className={styles.sectionTitle}>
            <Clock size={18} /> Recently Viewed
          </h2>
          
          <div className={styles.grid}>
            {/* Mock Workspace Cards */}
            {[1, 2, 3].map((i) => (
              <div key={i} className={styles.card} onClick={() => navigate(`/workspace/w_${i}`)}>
                <div className={styles.cardPreview}>
                  {/* Fake preview visuals */}
                  <div className={styles.fakeNode} style={{ top: '20%', left: '10%' }}></div>
                  <div className={styles.fakeNode} style={{ top: '50%', left: '40%', width: '30px' }}></div>
                </div>
                <div className={styles.cardInfo}>
                  <h3 className={styles.cardTitle}>Product Roadmap 2026</h3>
                  <div className={styles.cardMeta}>
                    <span className={styles.metaUsers}>
                      <Users size={14} /> 3 Active
                    </span>
                    <span className={styles.metaTime}>Edited 2h ago</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
