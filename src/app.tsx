import React from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { store } from './store';
import { AppShell } from './components/layout/AppShell';
import { NavigationEventEmitter } from './components/ui/NavigationEventEmitter';
import { Overview } from './pages/Overview';
import { Analytics } from './pages/Analytics';
import { Notifications } from './pages/Notifications';
import { Settings } from './pages/Settings';

interface AppProps {
  hostElement: HTMLElement | null;
}

const App: React.FC<AppProps> = ({ hostElement }) => {
  return (
    <Provider store={store}>
      <MemoryRouter initialEntries={['/']}>
        <NavigationEventEmitter hostElement={hostElement}>
          <Routes>
            <Route path="/" element={<AppShell hostElement={hostElement} />}>
              <Route index element={<Overview hostElement={hostElement} />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="notifications" element={<Notifications />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </NavigationEventEmitter>
      </MemoryRouter>
    </Provider>
  );
};

export default App;
