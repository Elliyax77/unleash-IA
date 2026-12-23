import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import MasterclassInfo from './pages/MasterclassInfo';
import CookieBanner from './components/CookieBanner';
import LegalModals from './components/LegalModals';
import './App.css';

function App() {
  const [activeLegalDoc, setActiveLegalDoc] = useState(null);
  const [forceCookieSettings, setForceCookieSettings] = useState(false);

  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/masterclass-2" element={<MasterclassInfo />} />
          </Routes>
        </main>
        <Footer
          onOpenLegal={setActiveLegalDoc}
          onOpenCookieSettings={() => setForceCookieSettings(true)}
        />

        <LegalModals
          activeLegalDoc={activeLegalDoc}
          onClose={() => setActiveLegalDoc(null)}
          onSwitchDoc={setActiveLegalDoc}
        />

        <CookieBanner
          onOpenLegal={setActiveLegalDoc}
          forceOpenSettings={forceCookieSettings}
          onCloseSettings={() => setForceCookieSettings(false)}
        />
      </div>
    </Router>
  );
}

export default App;
