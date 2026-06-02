import { useState } from 'react';
import './styles/App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MenuGrid from './components/MenuGrid';
import { menuItems } from './data/constants';

import BakedScallops from './pages/BakedScallops';
import BakedSushi from './pages/BakedSushi';
import ChickBites from './pages/ChickBites';
import ChickenWingsDetail from './pages/ChickenWingsDetail';
import ChickenPastil from './pages/ChickenPastil';
import SisigBagnet from './pages/SisigBagnet';
import Takoyaki from './pages/Takoyaki';
import PartyBox from './pages/PartyBox';
import Siomai from './pages/Siomai';
import ShawarmaRice from './pages/ShawarmaRice';
import Others from './pages/Others';

function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [activeTab, setActiveTab] = useState('solo');
  const [navHistory, setNavHistory] = useState([]);

  const handleShowDetail = (id) => {
    if (selectedId) {
      setNavHistory([...navHistory, selectedId]);
    } else {
      setNavHistory([]);
    }
    setSelectedId(id);
    if (id === 'takoyaki') setActiveTab('4pcs');
    else setActiveTab('solo');
  };

  const handleHideDetail = () => {
    setSelectedId(null);
    setNavHistory([]);
  };

  const handleGoBack = () => {
    if (navHistory.length > 0) {
      const prevId = navHistory[navHistory.length - 1];
      const newHistory = navHistory.slice(0, -1);
      setSelectedId(prevId);
      setNavHistory(newHistory);
    } else {
      handleHideDetail();
    }
  };

  const renderPage = () => {
    switch (selectedId) {
      case 'baked-scallops':
        return <BakedScallops onBack={handleGoBack} />;
      case 'baked-sushi':
        return <BakedSushi activeTab={activeTab} onTabChange={setActiveTab} onBack={handleGoBack} />;
      case 'chick-bites':
        return <ChickBites onShowDetail={handleShowDetail} onBack={handleGoBack} />;
      case 'chicken-wings-detail':
        return <ChickenWingsDetail onBack={handleGoBack} />;
      case 'chicken-pastil':
        return <ChickenPastil onBack={handleGoBack} />;
      case 'sisig-bagnet':
        return <SisigBagnet onBack={handleGoBack} />;
      case 'takoyaki':
        return <Takoyaki activeTab={activeTab} onTabChange={setActiveTab} onBack={handleGoBack} />;
      case 'party-box':
        return <PartyBox onBack={handleGoBack} />;
      case 'siomai':
        return <Siomai onBack={handleGoBack} />;
      case 'shawarma-rice':
        return <ShawarmaRice onBack={handleGoBack} />;
      case 'others':
        return <Others onBack={handleGoBack} />;
      default:
        return null;
    }
  };

  return (
    <>
      <Sidebar 
        menuItems={menuItems} 
        selectedId={selectedId} 
        onShowDetail={handleShowDetail} 
        onHideDetail={handleHideDetail} 
      />

      <div className="main-content">
        {!selectedId ? (
          <>
            <Header />
            <MenuGrid 
              menuItems={menuItems} 
              onShowDetail={handleShowDetail} 
            />
          </>
        ) : (
          renderPage()
        )}
      </div>
    </>
  );
}

export default App;
