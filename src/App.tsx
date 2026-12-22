import { Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { DeleteAccountPage } from './pages/DeleteAccountPage';
import { PrivacyPage as PrivacyPageEs } from './pages/es/PrivacyPage';
import { TermsPage as TermsPageEs } from './pages/es/TermsPage';
import { DeleteAccountPage as DeleteAccountPageEs } from './pages/es/DeleteAccountPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/delete-account" element={<DeleteAccountPage />} />
      <Route path="/es" element={<HomePage />} />
      <Route path="/es/privacy" element={<PrivacyPageEs />} />
      <Route path="/es/terms" element={<TermsPageEs />} />
      <Route path="/es/delete-account" element={<DeleteAccountPageEs />} />
    </Routes>
  );
}

export default App;


