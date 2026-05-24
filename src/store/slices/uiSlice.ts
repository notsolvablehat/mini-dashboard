import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  sidebarCollapsed: boolean;
  currentRoute: string;
}

const initialState: UIState = {
  sidebarCollapsed: false,
  currentRoute: '/',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setCurrentRoute(state, action: PayloadAction<string>) {
      state.currentRoute = action.payload;
    },
  },
});

export const { toggleSidebar, setCurrentRoute } = uiSlice.actions;
export default uiSlice.reducer;
