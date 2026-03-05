import { createSlice } from '@reduxjs/toolkit';

const initialState: {
  user: null;
  count: number;
} = {
  user: null,
  count: 0,
};

export const userSlice = createSlice({
  name: 'userSlice',
  initialState,
  reducers: {
    updateCount: (state) => {
      state.count = state.count + 1;
    },
  },
  extraReducers: () => {},
});

export const { updateCount } = userSlice.actions;

export default userSlice.reducer;
