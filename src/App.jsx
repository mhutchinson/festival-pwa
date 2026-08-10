import React, { useState, useEffect } from 'react';
import { GUIDEBOOK_PAGES, GUIDEBOOK_METADATA } from './data/guidebookData';
import { BookPage } from './components/BookPage';
import { BookNavigation } from './components/BookNavigation';
import { Sparkles, Printer, Wifi, WifiOff, Sun, Moon } from 'lucide-react';

export default function App() {
  const [theme, setTheme] = useState('light'); // default light theme for readable guidebook feel
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [currentPageId, setCurrentPageId] = useState('cover');
  const [isPrintAllMode, setIsPrintAllMode] = useState(false);

  // Read URL Hash for Deep Links (e.g. #map-field or #poi-firepit)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && GUIDEBOOK_PAGES.some(p => p.id === hash)) {
        setCurrentPageId(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Keyboard Arrow Key Page Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        handleNextPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        handlePrevPage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPageId]);

  // Monitor Network Status
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Apply Theme Dataset
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Current page object and index
  const currentPageIndex = GUIDEBOOK_PAGES.findIndex(p => p.id === currentPageId);
  const currentPage = GUIDEBOOK_PAGES[currentPageIndex] || GUIDEBOOK_PAGES[0];

  const handleNavigatePage = (pageId) => {
    setCurrentPageId(pageId);
    window.location.hash = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextPage = () => {
    if (currentPageIndex < GUIDEBOOK_PAGES.length - 1) {
      const nextId = GUIDEBOOK_PAGES[currentPageIndex + 1].id;
      handleNavigatePage(nextId);
    }
  };

  const handlePrevPage = () => {
    if (currentPageIndex > 0) {
      const prevId = GUIDEBOOK_PAGES[currentPageIndex - 1].id;
      handleNavigatePage(prevId);
    }
  };

  const handlePrintBooklet = () => {
    setIsPrintAllMode(true);
    setTimeout(() => {
      window.print();
      setIsPrintAllMode(false);
    }, 300);
  };

  const handlePrintSinglePage = () => {
    window.print();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {/* Top Header */}
      <header className="app-header no-print">
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          
          <div
            onClick={() => handleNavigatePage('cover')}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
          >
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'var(--accent-gold)',
              color: '#000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800
            }}>
              📖
            </div>
            <div>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 800 }}>
                {GUIDEBOOK_METADATA.title}
              </h1>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                Digital & Printable Guidebook
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              fontSize: '0.68rem',
              fontWeight: 700,
              padding: '3px 8px',
              borderRadius: '99px',
              background: isOffline ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)',
              color: isOffline ? 'var(--accent-red)' : 'var(--accent-green)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              {isOffline ? <WifiOff size={11} /> : <Wifi size={11} />}
              {isOffline ? 'Offline' : 'PWA Ready'}
            </span>

            <button
              onClick={handlePrintBooklet}
              className="glass-pill"
              style={{
                padding: '6px 12px',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <Printer size={14} />
              Print Booklet
            </button>
          </div>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="app-main">
        {isPrintAllMode ? (
          /* Render all pages sequentially for A4 booklet printing */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {GUIDEBOOK_PAGES.map((page) => (
              <BookPage
                key={page.id}
                page={page}
                onNavigatePage={handleNavigatePage}
                onPrintSinglePage={handlePrintSinglePage}
              />
            ))}
          </div>
        ) : (
          /* Single Page View (Digital Book Mode) */
          <BookPage
            page={currentPage}
            onNavigatePage={handleNavigatePage}
            onPrintSinglePage={handlePrintSinglePage}
          />
        )}
      </main>

      {/* Bottom Floating Navigation Toolbar */}
      {!isPrintAllMode && (
        <BookNavigation
          currentPageNumber={currentPage.pageNumber}
          totalPages={GUIDEBOOK_PAGES.length}
          onPrevPage={handlePrevPage}
          onNextPage={handleNextPage}
          onGoToTOC={() => handleNavigatePage('contents')}
          onPrintBooklet={handlePrintBooklet}
          theme={theme}
          setTheme={setTheme}
        />
      )}

    </div>
  );
}
