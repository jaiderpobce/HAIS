import { useEffect, useState } from 'react';

const WINDOW_CATALOG = [
  { id: 'rooms', title: 'Rooms' },
  { id: 'reservations', title: 'Reservations' },
  { id: 'uploads', title: 'Uploads' }
];

const DEFAULT_LAYOUTS = {
  rooms: { top: 96, left: 280 },
  reservations: { top: 120, left: 460 },
  uploads: { top: 220, left: 140 }
};

const WINDOW_THEMES = {
  rooms: { background: '#e8f0fe', border: '#1a73e8' },
  reservations: { background: '#e6f4ea', border: '#188038' },
  uploads: { background: '#fce8e6', border: '#d93025' }
};

const WINDOW_ICONS = {
  rooms: '🛏️',
  reservations: '📅',
  uploads: '📁'
};

function App() {
  const [rooms, setRooms] = useState([]);
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [openWindows, setOpenWindows] = useState([]);
  const [layouts, setLayouts] = useState(DEFAULT_LAYOUTS);
  const [drag, setDrag] = useState(null);

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => response.json())
      .then((data) => {
        setRooms(data);
        setLoadingRooms(false);
      })
      .catch(() => setLoadingRooms(false));
  }, []);

  useEffect(() => {
    if (!drag) return undefined;

    const handleMouseMove = (event) => {
      const deltaX = event.clientX - drag.startX;
      const deltaY = event.clientY - drag.startY;
      setLayouts((current) => ({
        ...current,
        [drag.id]: {
          top: Math.max(32, drag.startTop + deltaY),
          left: Math.max(16, drag.startLeft + deltaX)
        }
      }));
    };

    const handleMouseUp = () => setDrag(null);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [drag]);

  const openWindow = (id) => {
    setOpenWindows((current) => {
      const next = current.filter((windowId) => windowId !== id).concat(id);
      return current.includes(id) ? next : [...current, id];
    });
  };

  const closeWindow = (id) => {
    setOpenWindows((current) => current.filter((windowId) => windowId !== id));
  };

  const focusWindow = (id) => {
    setOpenWindows((current) => current.filter((windowId) => windowId !== id).concat(id));
  };

  const startDrag = (id, event) => {
    event.preventDefault();
    setDrag({
      id,
      startX: event.clientX,
      startY: event.clientY,
      startTop: layouts[id]?.top ?? 120,
      startLeft: layouts[id]?.left ?? 120
    });
  };

  const getWindowContent = (id) => {
    if (id === 'rooms') {
      return (
        <div>
          <p style={{ margin: '0 0 0.75rem' }}>
            Hotel rooms loaded from the backend API.
          </p>
          {loadingRooms ? (
            <div style={styles.loader}>Loading rooms...</div>
          ) : rooms.length === 0 ? (
            <div style={styles.emptyState}>No rooms available.</div>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Number</th>
                  <th>Type</th>
                  <th>Available</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr key={room.id}>
                    <td>{room.number}</td>
                    <td>{room.type}</td>
                    <td>{room.available ? 'Yes' : 'No'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      );
    }

    if (id === 'reservations') {
      return (
        <div>
          <p style={{ margin: '0 0 1rem' }}>
            Reserve rooms, track booking status, and keep the dashboard organized.
          </p>
          <ul style={styles.selectionList}>
            <li><strong>Single room booking</strong> request form</li>
            <li><strong>Check-in / check-out</strong> status</li>
            <li><strong>Guest list</strong> preview</li>
          </ul>
        </div>
      );
    }

    return (
      <div>
        <p style={{ margin: '0 0 1rem' }}>
          Usa esta ventana para cargar archivos, ver informes y mantener datos locales.
        </p>
        <div style={styles.emptyState}>Funcionalidad de subida en desarrollo.</div>
      </div>
    );
  };

  return (
    <div style={styles.appShell}>
      <header style={styles.header}>
        <div>
          <div style={styles.brand}>HAIS Dashboard</div>
          <div style={styles.subTitle}>Desktop-style control center</div>
        </div>
        <div style={styles.headerActions}>
          {WINDOW_CATALOG.map((item) => {
            const isActiveHeader = openWindows[openWindows.length - 1] === item.id;
            const theme = WINDOW_THEMES[item.id] ?? { border: '#5f6368' };

            return (
              <button
                key={item.id}
                style={{
                  ...styles.headerButton,
                  ...(isActiveHeader ? styles.headerButtonActive : {})
                }}
                onClick={() => openWindow(item.id)}
              >
                <span
                  style={{
                    ...styles.menuIcon,
                    color: isActiveHeader ? theme.border : '#ffffff'
                  }}
                >
                  {WINDOW_ICONS[item.id]}
                </span>
                {`Open ${item.title}`}
              </button>
            );
          })}
        </div>
      </header>

      <div style={styles.body}>
        <aside style={styles.sidebar}>
          <div style={styles.sideTitle}>Quick launch</div>
          {WINDOW_CATALOG.map((item) => (
            <button
              key={item.id}
              style={styles.sideButton}
              onClick={() => openWindow(item.id)}
            >
              <span style={styles.menuIcon}>{WINDOW_ICONS[item.id]}</span>
              {item.title}
            </button>
          ))}
          <div style={styles.sidebarFooter}>
            <p style={{ margin: 0, fontSize: '0.9rem', color: '#d0d7de' }}>
              Drag each window by its title bar.
            </p>
          </div>
        </aside>

        <main style={styles.desktopArea}>
          <div style={styles.desktopBackdrop}>
            <div style={styles.desktopWelcome}>
              <h2 style={{ margin: 0 }}>Desktop Workspace</h2>
              <p style={{ margin: '0.5rem 0 0', color: '#c9d1d9' }}>
                Abre varias ventanas dentro de este entorno principal como si fuera una aplicación de escritorio.
              </p>
            </div>

            {openWindows.length === 0 && (
              <div style={styles.placeholderBox}>
                <p style={{ margin: 0, color: '#8b949e' }}>
                  Abre uua ventana desde la barra lateral o los botones superiores para empezar.
                </p>
              </div>
            )}

            {openWindows.map((windowId, index) => {
              const definition = WINDOW_CATALOG.find((item) => item.id === windowId);
              const position = layouts[windowId] ?? DEFAULT_LAYOUTS[windowId];
              const zIndex = 100 + index;
              const theme = WINDOW_THEMES[windowId] ?? { background: '#f8fafc', border: '#8b949e' };
              const isActive = windowId === openWindows[openWindows.length - 1];

              return (
                <div
                  key={windowId}
                  style={{
                    ...styles.window,
                    top: position.top,
                    left: position.left,
                    zIndex,
                    background: theme.background,
                    border: isActive ? `2px solid ${theme.border}` : '1px solid rgba(76, 78, 80, 0.12)'
                  }}
                  onMouseDown={() => focusWindow(windowId)}
                >
                  <div
                    style={styles.windowTitleBar}
                    onMouseDown={(event) => startDrag(windowId, event)}
                  >
                    <div style={styles.titleRow}>
                      <span
                        style={{
                          ...styles.titleIcon,
                          color: isActive ? theme.border : '#5f6368'
                        }}
                      >
                        {WINDOW_ICONS[windowId]}
                      </span>
                      <span>{definition?.title ?? 'Window'}</span>
                    </div>
                    <button
                      type="button"
                      style={styles.closeButton}
                      onClick={(event) => {
                        event.stopPropagation();
                        closeWindow(windowId);
                      }}
                    >
                      ×
                    </button>
                  </div>
                  <div style={styles.windowContent}>{getWindowContent(windowId)}</div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}

const styles = {
  appShell: {
    minHeight: '100vh',
    background: '#ffffff',
    color: '#0f172a',
    fontFamily: 'Inter, system-ui, sans-serif',
    display: 'flex',
    flexDirection: 'column'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 1.5rem',
    borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
    background: '#f8fafc'
  },
  brand: {
    fontSize: '1.4rem',
    fontWeight: 700,
    letterSpacing: '0.02em'
  },
  subTitle: {
    marginTop: '0.25rem',
    color: '#8b949e',
    fontSize: '0.95rem'
  },
  headerActions: {
    display: 'flex',
    gap: '0.75rem',
    flexWrap: 'wrap'
  },
  headerButton: {
    border: 'none',
    borderRadius: '999px',
    background: '#1a73e8',
    color: '#ffffff',
    padding: '0.65rem 1rem',
    cursor: 'pointer',
    boxShadow: '0 1px 2px rgba(26, 115, 232, 0.3)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  headerButtonActive: {
    background: '#ffffff',
    color: '#111827',
    border: '1px solid rgba(148, 163, 184, 0.24)'
  },
  body: {
    display: 'flex',
    flex: 1,
    position: 'relative'
  },
  sidebar: {
    width: 220,
    flexShrink: 0,
    padding: '1.25rem',
    borderRight: '1px solid rgba(148, 163, 184, 0.12)',
    background: '#f1f5f9',
    display: 'flex',
    flexDirection: 'column'
  },
  sideTitle: {
    marginBottom: '1rem',
    color: '#8b949e',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    fontSize: '0.82rem'
  },
  sideButton: {
    border: '1px solid rgba(60, 64, 67, 0.16)',
    borderRadius: '0.75rem',
    padding: '0.9rem 1rem',
    marginBottom: '0.75rem',
    textAlign: 'left',
    background: '#ffffff',
    color: '#202124',
    cursor: 'pointer',
    boxShadow: '0 1px 1px rgba(60, 64, 67, 0.08)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem'
  },
  sidebarFooter: {
    marginTop: 'auto',
    paddingTop: '1rem',
    borderTop: '1px solid rgba(148, 163, 184, 0.12)',
    color: '#5f6368'
  },
  desktopArea: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden'
  },
  desktopBackdrop: {
    position: 'absolute',
    inset: 0,
    background: '#ffffff'
  },
  desktopWelcome: {
    margin: '2rem 2rem 1rem',
    padding: '1.5rem',
    borderRadius: '1.25rem',
    background: '#f8fafc',
    border: '1px solid rgba(148, 163, 184, 0.14)'
  },
  placeholderBox: {
    margin: '1rem 2rem',
    padding: '1rem 1.25rem',
    borderRadius: '1rem',
    background: 'rgba(148, 163, 184, 0.08)',
    color: '#8b949e',
    maxWidth: 420
  },
  window: {
    position: 'absolute',
    width: 420,
    minHeight: 220,
    borderRadius: '1rem',
    boxShadow: '0 20px 60px rgba(15, 23, 42, 0.12)',
    overflow: 'hidden',
    userSelect: 'none'
  },
  windowTitleBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.85rem 1rem',
    background: '#ffffff',
    borderBottom: '1px solid rgba(60, 64, 67, 0.12)',
    cursor: 'grab'
  },
  titleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  titleIcon: {
    fontSize: '1rem'
  },
  menuIcon: {
    fontSize: '1.05rem'
  },
  closeButton: {
    border: 'none',
    background: 'transparent',
    color: '#f87171',
    fontSize: '1.1rem',
    lineHeight: 1,
    cursor: 'pointer'
  },
  windowContent: {
    padding: '1rem',
    overflow: 'auto',
    color: '#202124'
  },
  loader: {
    color: '#8b949e'
  },
  emptyState: {
    color: '#8b949e',
    fontStyle: 'italic'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    color: '#c9d1d9'
  },
  selectionList: {
    paddingLeft: '1.25rem',
    margin: 0
  }
};

export default App;
