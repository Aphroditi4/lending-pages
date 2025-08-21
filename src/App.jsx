import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import ReturnsPolicy from './pages/ReturnsPolicy';
import Loader from './components/Loader';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

function App() {
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    // Only show loader on first site visit
    const hasVisited = sessionStorage.getItem('hasVisited');
    
    if (hasVisited) {
      setIsInitialLoad(false);
    } else {
      const timer = setTimeout(() => {
        setIsInitialLoad(false);
        sessionStorage.setItem('hasVisited', 'true');
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  if (isInitialLoad) {
    return <Loader />;
  }

  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/returns-policy" element={<ReturnsPolicy />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;