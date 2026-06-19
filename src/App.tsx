import { Routes, Route } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import OnboardingPage from './features/onboarding/OnboardingPage';
import DiscoverPage from './features/swipe/DiscoverPage';
import MatchesPage from './features/matches/MatchesPage';
import ChatPage from './features/chat/ChatPage';
import ProfilePage from './features/profile/ProfilePage';
import SettingsPage from './features/settings/SettingsPage';

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<DiscoverPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/matches" element={<MatchesPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/chat/:matchId" element={<ChatPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </AppShell>
  );
}

export default App;
