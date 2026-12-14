import { configureStore } from '@reduxjs/toolkit';
import { healthApi } from '../features/health/healthApi.js';

export const store = configureStore({
  reducer: { [healthApi.reducerPath]: healthApi.reducer },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(healthApi.middleware),
});
