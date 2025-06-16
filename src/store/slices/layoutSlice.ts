import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Layout = 'grid' | 'list';

interface LayoutState {
  layout: Layout;
}

const initialState: LayoutState = {
  layout: 'grid',
};

const layoutSlice = createSlice({
  name: 'layout',
  initialState,
  reducers: {
    setLayout(state, action: PayloadAction<Layout>) {
      state.layout = action.payload;
    },
  },
});

export const { setLayout } = layoutSlice.actions;
export default layoutSlice.reducer;
