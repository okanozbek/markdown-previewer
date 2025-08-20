import { configureStore } from '@reduxjs/toolkit';
import markdownPreviewSlice from '../redux/markdownPreviewSlice';

export const store = configureStore({
  reducer: {
    markdownPreview: markdownPreviewSlice,
  },
});