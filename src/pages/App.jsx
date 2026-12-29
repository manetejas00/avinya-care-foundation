import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import AboutPage from './AboutPage';
import AssistancePage from './AssistancePage';
import ComingSoonPage from './ComingSoonPage';
import EventsPage from './EventsPage';
import GalleryPage from './GalleryPage';
import GetInvolvedPage from './GetInvolvedPage';
import PrivacyPage from './PrivacyPage';
import TermsPage from './TermsPage';
import TransparencyPage from './TransparencyPage';
import DoctorsPage from './DoctorsPage';
import CrowdfundingPage from './CrowdfundingPage';
import AdminPage from './AdminPage';
import './utils/styles.css'; // Import design tokens

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/assistance" element={<AssistancePage />} />
        <Route path="/coming-soon" element={<ComingSoonPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/get-involved" element={<GetInvolvedPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/transparency" element={<TransparencyPage />} />
        <Route path="/diagnostic-tests" element={<DoctorsPage />} />
        <Route path="/crowdfunding" element={<CrowdfundingPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<HomePage />} /> {/* Fallback to home */}
      </Routes>
    </Router>
  );
};

export default App;