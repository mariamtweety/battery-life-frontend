import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FilterState {
  maxHours: number;
  search: string;
}

const initialState: FilterState = {
  maxHours: 24,
  search: '',
};

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setMaxHours: (state, action: PayloadAction<number>) => {
      state.maxHours = action.payload;
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
    resetFilter: (state) => {
      state.maxHours = 24;
      state.search = '';
    },
  },
});

export const { setMaxHours, setSearch, resetFilter } = filterSlice.actions;
export default filterSlice.reducer;
