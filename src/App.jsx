import React, { useState, useEffect } from 'react';
import { POINTS_OF_INTEREST } from './data/poiData';
import { Header } from './components/Header';
import { InteractiveMap } from './components/InteractiveMap';
import { AreaTabs } from './components/AreaTabs';
import { POIList } from './components/POIList';
import { POIDetailModal } from './components/POIDetailModal';
import { WalkingTourModal } from './components/WalkingTourModal';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { QuickFindBar } from './components/QuickFindBar';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  
  const [selectedArea, setSelectedArea] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPOI, setSelectedPOI] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [isTourModalOpen, setIsTourModalOpen] = useState(false);

  // Monitor network status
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

  // Listen for PWA Install Prompt
  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  // Apply theme dataset to body
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Handle PWA Install Trigger
  const handleTriggerInstall = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted PWA install prompt');
        }
        setDeferredPrompt(null);
        setIsInstallModalOpen(false);
      });
    }
  };

  // Quick Find Trigger from Bottom Bar
  const handleQuickFind = ({ poiId, category }) => {
    if (poiId) {
      const found = POINTS_OF_INTEREST.find(p => p.id === poiId);
      if (found) {
        setSelectedPOI(found);
        setSelectedArea(found.areaId);
      }
    } else if (category) {
      setSelectedCategory(category);
      setSelectedArea('all');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {/* Top Header Shell */}
      <Header
        isOffline={isOffline}
        theme={theme}
        setTheme={setTheme}
        onOpenInstallModal={() => setIsInstallModalOpen(true)}
        onStartTour={() => setIsTourModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="app-main">
        
        {/* Area Selection Tabs */}
        <div>
          <h2 style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)', marginBottom: '8px' }}>
            Filter by Zone
          </h2>
          <AreaTabs
            selectedArea={selectedArea}
            onSelectArea={(areaId) => {
              setSelectedArea(areaId);
              if (selectedPOI && selectedPOI.areaId !== areaId && areaId !== 'all') {
                setSelectedPOI(null);
              }
            }}
          />
        </div>

        {/* Interactive Map Visualizer */}
        <div>
          <InteractiveMap
            selectedArea={selectedArea}
            onSelectArea={setSelectedArea}
            selectedPOI={selectedPOI}
            onSelectPOI={setSelectedPOI}
            userLocation={userLocation}
            setUserLocation={setUserLocation}
          />
        </div>

        {/* POI Directory List */}
        <div>
          <POIList
            selectedArea={selectedArea}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onSelectPOI={setSelectedPOI}
            selectedPOI={selectedPOI}
            onStartTour={() => setIsTourModalOpen(true)}
          />
        </div>

      </main>

      {/* Floating Bottom Quick Find Bar */}
      <QuickFindBar
        onQuickFind={handleQuickFind}
        onStartTour={() => setIsTourModalOpen(true)}
      />

      {/* POI Detail Modal */}
      <POIDetailModal
        poi={selectedPOI}
        onClose={() => setSelectedPOI(null)}
        onSetAsLocation={(coords) => setUserLocation(coords)}
        onStartTour={() => setIsTourModalOpen(true)}
      />

      {/* Field Walking Tour Modal */}
      <WalkingTourModal
        isOpen={isTourModalOpen}
        onClose={() => setIsTourModalOpen(false)}
        onSelectPOI={(poi) => {
          setSelectedPOI(poi);
          setSelectedArea(poi.areaId);
        }}
      />

      {/* PWA Installation Instructions Modal */}
      <PWAInstallBanner
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
        deferredPrompt={deferredPrompt}
        onTriggerInstall={handleTriggerInstall}
      />

    </div>
  );
}
