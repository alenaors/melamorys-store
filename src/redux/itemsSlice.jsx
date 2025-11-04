import { createSlice } from '@reduxjs/toolkit';

export const itemsSlice = createSlice({
    name: 'cozyItems',
    initialState: {
        selectedCategory: 'All'
    },
    reducers: {
        filterCategory:(state,actions)=> {
            state.selectedCategory= actions.payload;
        },
        resetCategory: (state) => {
            state.selectedCategory = 'All';
          }
    }
})

export const getSelectedCategory= state => state.cozyItems.selectedCategory;
export const { filterCategory, resetCategory } = itemsSlice.actions;
export default itemsSlice.reducer;