import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './slices/themeSlice';
import uiReducer from './slices/uiSlice';
import userReducer from './slices/userSlice';
import metricsReducer from './slices/metricsSlice';
import notificationsReducer from './slices/notificationsSlice';

// Module-level singleton — shared if multiple <mini-dashboard> elements
// are present on the same host page.
export const store = configureStore({
  reducer: {
    theme: themeReducer,
    ui: uiReducer,
    user: userReducer,
    metrics: metricsReducer,
    notifications: notificationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
