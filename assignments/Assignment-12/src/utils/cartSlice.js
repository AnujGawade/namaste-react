import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addCartItems: (state, action) => {
      state.items.push(action.payload);
    },
  },
});

export const { addCartItems } = cartSlice.actions;
export default cartSlice.reducer;
