// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import { geminiApi } from './api';
import chatReducer from './chatSlice';

export const store = configureStore({
  reducer: {
    [geminiApi.reducerPath]: geminiApi.reducer,
    chat: chatReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(geminiApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;