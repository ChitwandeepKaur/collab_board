import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Home, Share2, Users as UsersIcon, MessageSquare } from 'lucide-react';
import { useUIStore } from '../store/uiStore';
import styles from './Workspace.module.css';

export default function Workspace() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { activePanel, setActivePanel } = useUIStore();

  useEffect(() => {
    // In Phase 3, this is where we will initialize Yjs and Socket.io bindings.
    console.log(`Initialized Workspace ${id}`);
    
    return () => {
      console.log(`Cleaning up Workspace ${id}`);
    };
  }, [id]);

  return (
    <div className={styles.workspaceContainer}>
      {/* Top Toolbar */}
      <header className={`${styles.toolbar} glass`}>
        <div className={styles.toolbarLeft}>
          <button className={styles.iconBtn} onClick={() => navigate('/dashboard')}>
            <Home size={18} />
          </button>
          <div className={styles.divider} />
          <h2 className={styles.workspaceName}>Product Roadmap 2026</h2>
        </div>

        <div className={styles.toolbarRight}>
          {/* Avatar Stack for Live Presence (Mocked for now) */}
          <div className={styles.avatarStack}>
            <div className={styles.avatar} style={{ backgroundColor: '#ef4444' }}>A</div>
            <div className={styles.avatar} style={{ backgroundColor: '#10b981' }}>B</div>
          </div>
          
          <button className={styles.secondaryBtn}>
            <Share2 size={16} /> Share
          </button>
          
          <button 
            className={`${styles.iconBtn} ${activePanel === 'chat' ? styles.active : ''}`}
            onClick={() => setActivePanel(activePanel === 'chat' ? null : 'chat')}
          >
            <MessageSquare size={18} />
          </button>
        </div>
      </header>

      {/* Main Canvas Area */}
      <main className={styles.canvasArea}>
        {/* Placeholder for the infinite canvas we'll build in Phase 4 */}
        <div className={styles.canvasPlaceholder}>
          <div className={styles.gridOverlay} />
          <p className={styles.placeholderText}>Infinite Canvas (Phase 4)</p>
        </div>
      </main>

      {/* Floating UI State - Chat Side Panel */}
      {activePanel === 'chat' && (
        <aside className={`${styles.sidePanel} glass`}>
          <div className={styles.panelHeader}>
            <h3>Comments & Activity</h3>
            <button className={styles.iconBtn} onClick={() => setActivePanel(null)}>×</button>
          </div>
          <div className={styles.panelBody}>
            <p className={styles.emptyState}>No activity yet.</p>
          </div>
        </aside>
      )}
    </div>
  );
}
